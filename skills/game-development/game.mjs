#!/usr/bin/env node
/**
 * game-development — close the edit → build → run → LOOK AT IT → fix loop for
 * games, without leaving the editor.
 *
 * The problem this exists to solve is not "the agent cannot write Lua". It is
 * that the agent cannot SEE the game: it edits, and then a human has to build,
 * launch, play to the right screen, read the console and paraphrase what broke.
 * Every hop through that human is where a session stalls. browser-automation
 * closed the same loop for web apps; this is the same idea pointed at a process
 * that renders to a window instead of a DOM.
 *
 * Engine-agnostic by construction. What differs between Fabric, FiveM, Balatro,
 * Stride and a Godot project is not the CAPABILITY — build, install, launch,
 * tail, look, poke — it is the COORDINATES: which command builds, where the
 * artifact has to be copied, where the log lands, what "ready" looks like. Those
 * live in a per-project manifest (.codegpt-game.json), so supporting a new
 * target is a data change, not a code change. Presets seed the common ones.
 *
 * Zero dependencies on purpose: this has to run from a seeded skill directory
 * on a user's machine, where `npm install` is not a thing that happened.
 */
import { spawn, spawnSync } from 'node:child_process'
import {
  existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync,
  appendFileSync, openSync, closeSync, statSync, readSync, copyFileSync, rmSync,
} from 'node:fs'
import { homedir, platform } from 'node:os'
import { basename, dirname, join, relative, resolve, sep } from 'node:path'
import net from 'node:net'
import dgram from 'node:dgram'
import {
  DesktopError, chooseWindow, listWindows, parseChord, pickBackend, runProgram, which as whichBin, winSelfTest,
} from './desktop.mjs'
import { contactSheet, crop, diff, isUniform, readPng, scaleTo, writePng } from './png.mjs'

// Durations and deadlines use the monotonic clock. Date.now() follows the wall
// clock, which NTP and WSL2 step (every ~30 s on one box): a 2.4 s `play`
// reported 1.0 s and a timer once read -1964 ms.
const mono = () => performance.now()

// ─────────────────────────────────────────────────────────────────────────────
// args
// ─────────────────────────────────────────────────────────────────────────────

const argv = process.argv.slice(2)
const cmd = argv.find((a) => !a.startsWith('--')) ?? 'help'
const VALUE_FLAGS = new Set([
  '--session', '--manifest', '--preset', '--out', '--grep', '--lines',
  '--timeout', '--dir', '--to', '--window', '--wait', '--backend', '--frames',
  '--interval', '--max-width', '--region', '--button', '--file', '--build-timeout',
])
const flag = (name, fallback) => {
  const i = argv.indexOf(name)
  if (i === -1) return fallback
  return VALUE_FLAGS.has(name) ? argv[i + 1] ?? fallback : true
}
const has = (name) => argv.includes(name)
/** Positional args after the subcommand, minus flag values. */
const positionals = (() => {
  const out = []
  let seenCmd = false
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith('--')) { if (VALUE_FLAGS.has(a)) i++; continue }
    if (!seenCmd) { seenCmd = true; continue }
    out.push(a)
  }
  return out
})()

const WORKSPACE = resolve(flag('--dir', process.cwd()))
const SESSION = flag('--session', 'default')

const die = (msg, code = 1) => { console.error(msg); process.exit(code) }
const isWSL = () =>
  platform() === 'linux' &&
  (() => { try { return /microsoft/i.test(readFileSync('/proc/version', 'utf8')) } catch { return false } })()
/** Every child process gets a deadline: a hung tool must not hang the agent. */
const runQuick = (bin, args, opts = {}) => spawnSync(bin, args, { encoding: 'utf8', timeout: 15000, ...opts })

// ─────────────────────────────────────────────────────────────────────────────
// presets — the per-engine coordinates, as DATA
//
// Each preset is a partial manifest. Detection is a file that could only exist
// in that kind of project; when two match, the more specific one wins by being
// earlier in the list. Nothing here is authoritative — it is a starting point
// the user is expected to edit, which is why `init` writes it to disk rather
// than keeping it internal.
// ─────────────────────────────────────────────────────────────────────────────

const gradleText = (d) =>
  ['build.gradle', 'build.gradle.kts', 'settings.gradle', 'settings.gradle.kts', 'gradle.properties']
    .map((f) => safeRead(join(d, f))).join('\n')
const minecraft = (engine) => ({
  engine,
  build: { cmd: isWin() ? 'gradlew.bat build' : './gradlew build' },
  launch: { cmd: isWin() ? 'gradlew.bat runClient' : './gradlew runClient' },
  // The post-mortem of a hard crash goes to crash-reports/, not latest.log.
  log: { paths: ['run/logs/latest.log', 'run/crash-reports/crash-*.txt'] },
  ready: 'Sound engine started|Done \\(\\d',
  window: 'Minecraft',
  sourceRoots: ['src/main/java', 'src/main/kotlin', 'src/main/resources', 'src/client/java'],
})
/** Up to one directory down: templates put the real project in a subfolder. */
const findDown = (d, test) => {
  for (const f of readdirSyncSafe(d)) if (test(f, d)) return f
  for (const sub of readdirSyncSafe(d)) {
    if (sub.startsWith('.') || ['node_modules', 'bin', 'obj', 'Library', 'Temp'].includes(sub)) continue
    const full = join(d, sub)
    try { if (!statSync(full).isDirectory()) continue } catch { continue }
    for (const f of readdirSyncSafe(full)) if (test(f, full)) return join(sub, f)
  }
  return null
}

const PRESETS = {
  fabric: {
    detect: (d) => existsSync(join(d, 'src/main/resources/fabric.mod.json')) ||
      /fabric-loom|net\.fabricmc|fabric_version|fabric_api_version/i.test(gradleText(d)),
    manifest: minecraft('fabric'),
  },
  neoforge: {
    detect: (d) => /net\.neoforged|neoforge|neo_version/i.test(gradleText(d)),
    manifest: minecraft('neoforge'),
  },
  forge: {
    detect: (d) => /net\.minecraftforge|minecraftforge|forge_version/i.test(gradleText(d)),
    manifest: minecraft('forge'),
  },
  fivem: {
    detect: (d) => existsSync(join(d, 'fxmanifest.lua')) || existsSync(join(d, '__resource.lua')),
    manifest: {
      engine: 'fivem',
      // A resource is not "built"; it is dropped into the server's resources dir
      // and the server is told to (re)start it. FIVEM_ARTIFACTS is the folder
      // with FXServer.exe / run.sh; FIVEM_DATA is server-data (server.cfg and
      // resources/). The server is started FROM server-data, per the FiveM docs.
      install: [{ from: '.', to: '${FIVEM_DATA}/resources/${NAME}' }],
      launch: isWin()
        ? { cmd: '${FIVEM_ARTIFACTS}/FXServer.exe', args: ['+exec', 'server.cfg'], cwd: '${FIVEM_DATA}' }
        : { cmd: '${FIVEM_ARTIFACTS}/run.sh', args: ['+exec', 'server.cfg'], cwd: '${FIVEM_DATA}' },
      log: { stdout: true },
      ready: 'Server started|Started resource',
      // FXServer rcon is UDP on the game endpoint (docs: "FXServer RCon uses
      // UDP"), enabled by `rcon_password` in server.cfg. Not Source RCON.
      rcon: { protocol: 'udp', host: '127.0.0.1', port: 30120, password: '${RCON_PASSWORD}' },
      reload: 'ensure ${NAME}',
      sourceRoots: ['.'],
    },
  },
  balatro: {
    detect: (d) => {
      const files = readdirSyncSafe(d)
      if (files.includes('lovely.toml') || files.some((f) => f.endsWith('.lovely.toml'))) return true
      if (readdirSyncSafe(join(d, 'lovely')).some((f) => f.endsWith('.toml'))) return true
      if (/STEAMODDED HEADER/.test(safeRead(join(d, 'main.lua')))) return true
      // Steamodded's JSON metadata (<id>.json or manifest.json) names main_file.
      return files.filter((f) => f.endsWith('.json'))
        .some((f) => /steamodded|smods|"main_file"/i.test(safeRead(join(d, f))))
    },
    manifest: {
      engine: 'balatro',
      install: [{ from: '.', to: '${BALATRO_MODS}/${NAME}' }],
      // Steam cannot launch a modded Balatro on macOS; Lovely's README says to
      // run its script from the game directory instead.
      launch: platform() === 'darwin'
        ? { cmd: 'sh', args: ['run_lovely_macos.sh'], cwd: '${BALATRO_DIR}' }
        : { cmd: '${BALATRO_EXE}' },
      // Lovely writes <mods>/lovely/log/lovely-YYYY.MM.DD-HH.MM.SS.log, a new
      // file per start (lovely-core/src/log.rs).
      log: { stdout: true, paths: ['${BALATRO_MODS}/lovely/log/lovely-*.log'] },
      ready: 'SMODS.*loaded|LOVELY.*injected',
      window: 'Balatro',
      sourceRoots: ['.'],
    },
  },
  love2d: {
    // conf.lua is optional in LÖVE; a main.lua that defines love callbacks is
    // the real signature.
    detect: (d) => existsSync(join(d, 'main.lua')) &&
      (existsSync(join(d, 'conf.lua')) || /\blove\.(load|update|draw|keypressed)\b/.test(safeRead(join(d, 'main.lua')))),
    manifest: {
      engine: 'love2d',
      // Windows: point LOVE_EXE at lovec.exe, the console build, or there is no stdout to read.
      launch: { cmd: isWin() ? '${LOVE_EXE}' : 'love', args: ['.'] },
      log: { stdout: true },
      sourceRoots: ['.'],
    },
  },
  godot: {
    detect: (d) => !!findDown(d, (f) => f === 'project.godot'),
    manifest: {
      engine: 'godot',
      // --headless is the agent's friend for tests; the default run wants a window
      // because the whole point is to look at it.
      launch: { cmd: isWin() ? '${GODOT_EXE}' : platform() === 'darwin' ? '/Applications/Godot.app/Contents/MacOS/Godot' : 'godot', args: ['--path', '.'] },
      log: { stdout: true },
      // The version banner, printed before the project is even opened: proof the
      // engine started, not the scene. `run` says so instead of "ready".
      ready: 'Godot Engine v',
      readyIsBanner: true,
      sourceRoots: ['.'],
    },
    refine(m, d) {
      const rel = findDown(d, (f) => f === 'project.godot')
      const dir = rel ? dirname(rel) : '.'
      m.launch.args = ['--path', dir]
      if (dir !== '.') m.sourceRoots = [dir]
      const name = (safeRead(join(d, rel ?? 'project.godot')).match(/^config\/name="([^"]+)"/m) ?? [])[1]
      if (name) m.window = name
    },
  },
  unity: {
    detect: (d) => existsSync(join(d, 'ProjectSettings', 'ProjectVersion.txt')),
    manifest: {
      engine: 'unity',
      // Unity's own Editor.log is the real signal; stdout from the editor is noise.
      launch: { cmd: '${UNITY_EXE}', args: ['-projectPath', '.'] },
      log: {
        paths: [unityLogDefault()],
      },
      // The editor main window title always contains "Unity" (e.g. "My project (2)
      // - PuzzlePlatformer - Web - Unity 6.5 <DX11>"); the largest visible match
      // picks the editor over Unity Hub. This is what lets `shot` see Play Mode
      // instead of the IDE (s04 audit, 2026-09-08: without it, full-screen capture
      // returned the IDE 4 times out of 4).
      window: 'Unity',
      // Play Mode tests from the command line (Unity Test Framework docs,
      // "Running tests from the command line"). Results are NUnit XML.
      test: {
        cmd: '${UNITY_EXE}',
        args: ['-runTests', '-batchmode', '-projectPath', '.', '-testPlatform', 'PlayMode',
          '-testResults', 'Logs/codegpt-tests.xml', '-logFile', 'Logs/codegpt-tests.log'],
        results: 'Logs/codegpt-tests.xml',
        log: 'Logs/codegpt-tests.log',
      },
      sourceRoots: ['Assets'],
    },
  },
  unreal: {
    detect: (d) => readdirSyncSafe(d).some((f) => f.endsWith('.uproject')),
    manifest: {
      engine: 'unreal',
      // -game runs the project as the game, not the editor UI: the thing to
      // playtest. ${PROJECT} is the .uproject's own name, which is also what
      // Unreal names the log and the game window.
      launch: { cmd: '${UE_EDITOR}', args: ['${PROJECT}.uproject', '-game', '-windowed', '-ResX=1280', '-ResY=720'] },
      log: { paths: ['Saved/Logs/${PROJECT}.log'] },
      window: '${PROJECT}',
      sourceRoots: ['Source', 'Config'],
    },
  },
  stride: {
    detect: (d) => !!findDown(d, (f) => f.endsWith('.sdpkg')) ||
      !!findDown(d, (f, dir) => f.endsWith('.csproj') && /Stride\./.test(safeRead(join(dir, f)))),
    manifest: {
      engine: 'stride',
      build: { cmd: 'dotnet', args: ['build'] },
      launch: { cmd: 'dotnet', args: ['run'] },
      log: { stdout: true },
      sourceRoots: ['.'],
    },
    refine(m, d) {
      // The Stride template is a library (MyGame/) plus a launcher per platform
      // (MyGame.Windows/). `dotnet run` has to point at the launcher.
      const exe = findDown(d, (f, dir) => f.endsWith('.csproj') &&
        (/\.Windows\.csproj$/.test(f) || /<OutputType>\s*(Win)?Exe\s*</i.test(safeRead(join(dir, f)))))
      if (exe) {
        const rel = exe.split(sep).join('/')
        m.build.args = ['build', rel]
        m.launch.args = ['run', '--project', rel]
      }
    },
  },
  renpy: {
    detect: (d) => existsSync(join(d, 'game')) && readdirSyncSafe(join(d, 'game')).some((f) => f.endsWith('.rpy')),
    manifest: {
      engine: 'renpy',
      launch: { cmd: isWin() ? '${RENPY_SDK}/renpy.exe' : '${RENPY_SDK}/renpy.sh', args: ['.'] },
      // Ren'Py writes traceback.txt (uncaught exception) and errors.txt (script
      // parse errors) into the game's base directory, overwriting each time.
      log: { stdout: true, paths: ['log.txt', 'traceback.txt', 'errors.txt'] },
      sourceRoots: ['game'],
    },
    refine(m, d) {
      const name = (safeRead(join(d, 'game', 'options.rpy')).match(/define\s+config\.name\s*=\s*_?\(?\s*["']([^"']+)/) ?? [])[1]
      if (name) m.window = name
    },
  },
  cargo: {
    // Any Rust project: Hub-OS-style custom engines, bevy, macroquad, ggez. The
    // panic line carries `path:line:col`, so sourceRoots maps it straight back.
    detect: (dir) => existsSync(join(dir, 'Cargo.toml')),
    manifest: {
      engine: 'cargo',
      build: { cmd: 'cargo', args: ['build'] },
      launch: { cmd: 'cargo', args: ['run'] },
      log: { stdout: true },
      sourceRoots: ['src', '.'],
    },
  },
  generic: {
    detect: () => false,
    manifest: {
      engine: 'generic',
      launch: { cmd: '', args: [] },
      log: { stdout: true },
      sourceRoots: ['.'],
    },
  },
}

function isWin() { return platform() === 'win32' }
function safeRead(p) { try { return readFileSync(p, 'utf8') } catch { return '' } }
function readdirSyncSafe(p) { try { return readdirSync(p) } catch { return [] } }
function unityLogDefault() {
  if (platform() === 'darwin') return '~/Library/Logs/Unity/Editor.log'
  // On WSL the editor is a Windows program, so its log is on the Windows side;
  // ${LOCALAPPDATA} is resolved through the host (see hostVar).
  if (isWin() || isWSL()) return '${LOCALAPPDATA}/Unity/Editor/Editor.log'
  return '~/.config/unity3d/Editor.log'
}

// ─────────────────────────────────────────────────────────────────────────────
// manifest
// ─────────────────────────────────────────────────────────────────────────────

const MANIFEST_NAME = '.codegpt-game.json'
const manifestPath = () => resolve(flag('--manifest', join(WORKSPACE, MANIFEST_NAME)))

function detectEngine(dir) {
  for (const [key, p] of Object.entries(PRESETS)) {
    if (key === 'generic') continue
    try { if (p.detect(dir)) return key } catch { /* a bad probe must not stop detection */ }
  }
  return null
}

function loadManifest({ required = true } = {}) {
  const p = manifestPath()
  if (!existsSync(p)) {
    if (!required) return null
    const guess = detectEngine(WORKSPACE)
    die(
      `No ${MANIFEST_NAME} in ${WORKSPACE}.\n` +
      (guess
        ? `This looks like a "${guess}" project — run:\n  node ${selfPath()} init --preset ${guess}`
        : `Could not detect the engine. Run:\n  node ${selfPath()} init --preset generic\nand fill in build/launch/log. See engines.md beside this script.`),
    )
  }
  let m
  try { m = JSON.parse(readFileSync(p, 'utf8')) } catch (e) { die(`${p} is not valid JSON: ${e.message}`) }
  return expandManifest(m)
}

/**
 * Substitute ${VARS} from the manifest's own `vars` block, then the environment.
 *
 * Paths like a Balatro mods folder or a FiveM server root differ per machine and
 * MUST NOT be committed into a shared manifest. Keeping them as variables means
 * the manifest is checkable into the repo and the machine-specific half lives in
 * `vars` (gitignored) or the environment.
 */
function expandManifest(m) {
  const vars = {
    NAME: m.name ?? basename(WORKSPACE),
    PROJECT: defaultProject(),
    SESSION_DIR: sessionDir(),
    ...(m.vars ?? {}),
  }
  const missing = new Set()
  const sub = (v) => {
    if (typeof v === 'string') {
      return v.replace(/\$\{(\w+)\}/g, (_, k) => {
        const val = vars[k] ?? process.env[k] ?? hostVar(k)
        if (val === undefined) { missing.add(k); return `\${${k}}` }
        return val
      }).replace(/^~(?=\/|$)/, homedir())
    }
    if (Array.isArray(v)) return v.map(sub)
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sub(x)]))
    return v
  }
  const out = sub(m)
  out.name = vars.NAME
  out._missingVars = [...missing]
  return out
}

/**
 * ${PROJECT}: the .uproject's own name when there is one. Unreal names the log
 * (Saved/Logs/<Project>.log) and the game window after it, and a checkout
 * folder called `ue` must not launch `ue.uproject`.
 */
function defaultProject() {
  const up = readdirSyncSafe(WORKSPACE).find((f) => f.endsWith('.uproject'))
  return up ? up.slice(0, -'.uproject'.length) : basename(WORKSPACE)
}

/**
 * Windows folders a WSL shell does not have in its environment. Asked of the
 * host only when a manifest actually uses one (the Unity log lives under
 * %LOCALAPPDATA%), and cached for the rest of this run.
 */
const HOST_VARS = new Set(['LOCALAPPDATA', 'APPDATA', 'USERPROFILE'])
const hostVarCache = new Map()
function hostVar(k) {
  if (!HOST_VARS.has(k) || !isWSL()) return undefined
  if (hostVarCache.has(k)) return hostVarCache.get(k)
  let val
  const r = runQuick('cmd.exe', ['/d', '/c', `echo %${k}%`], { cwd: '/mnt/c', timeout: 8000 })
  const win = (r.stdout || '').trim()
  if (win && !win.includes('%')) val = (runQuick('wslpath', ['-u', win]).stdout || '').trim() || undefined
  hostVarCache.set(k, val)
  return val
}

// ─────────────────────────────────────────────────────────────────────────────
// session state
//
// Every invocation is a separate node process — the agent calls this script
// once per thought — so anything that must survive between calls lives on disk.
// That includes the log read offsets, which is what makes `logs` return only
// what is NEW instead of re-dumping a 40k-line file into the context window.
// ─────────────────────────────────────────────────────────────────────────────

const sessionRoot = () =>
  join(process.env.CODEGPT_HOME || join(homedir(), '.codegpt'), 'game-sessions')
const sessionDir = () => join(sessionRoot(), sanitize(SESSION))
const sanitize = (s) => String(s).replace(/[^a-zA-Z0-9._-]/g, '_')
const statePath = () => join(sessionDir(), 'state.json')
const stdoutLog = () => join(sessionDir(), 'stdout.log')

function readState() {
  try { return JSON.parse(readFileSync(statePath(), 'utf8')) } catch { return null }
}
function writeState(s) {
  mkdirSync(sessionDir(), { recursive: true })
  writeFileSync(statePath(), JSON.stringify(s, null, 2) + '\n')
}
function alive(pid) {
  if (!pid) return false
  try { process.kill(pid, 0); return true } catch { return false }
}

// ─────────────────────────────────────────────────────────────────────────────
// log parsing
//
// The single highest-value thing in this script. A game console is the primary
// feedback channel and today it reaches the agent as an undifferentiated wall of
// text that a human paraphrases. What the agent actually needs is: what is NEW,
// which of it is an error, and WHICH FILE IN THIS WORKSPACE it points at.
// ─────────────────────────────────────────────────────────────────────────────

// One grammar for every engine. Errors are recognised by SHAPE, not by
// language: a severity word, a `...Exception`/`...Error` name, a compiler's
// `error:` prefix, a panic, a traceback header, or a message that opens with a
// `path:line:` locator. Indented lines continue the event above them. Nothing
// in here knows what Java or Lua is, and that is deliberate — the value is in
// new-bytes-only reads and workspace path mapping, not in a parser per engine.
const ERROR_START = [
  /\b(FATAL|ERROR|SEVERE|PANIC)\b/,
  /^\s*(Unhandled )?[A-Za-z_.]*(Exception|Error)\b/,
  /^\s*Unhandled exception\b/i,                       // .NET 5+: "Unhandled exception. System.X: …"
  // Browser / Electron / Node: "Uncaught TypeError: …", "Uncaught (in promise)
  // Error: …", Electron's main-process "Uncaught Exception:". Not anchored:
  // games relay renderer console lines with their own prefix ("[renderer:3] …"),
  // and that prefix hid a renderer that never loaded behind "0 error(s)".
  /\bUncaught (\(in promise\) )?[\w.$]*(Error|Exception)\b/,
  /^\s*error(\[\w+\])?:/,                             // rustc, gcc, clang, tsc, cargo
  /\(\d+(,\d+)?\)\s*:\s*(fatal )?error\b/,            // MSBuild/C#/MSVC: Foo.cs(12,34): error CS0103
  /^\s*(\[[^\]]*\])*\s*Log\w+:\s*(Error|Fatal):/,     // Unreal: [ts][frame]LogScript: Error: …
  /panicked at/,
  /^\s*Traceback\b/,
  /^\s*Caused by:/,
  /^\s*Assertion failed/i,
  /^I'm sorry, but an uncaught exception occurred/,   // Ren'Py traceback.txt
  /^\s*File "[^"]+", line \d+:\s*\S/,                 // Ren'Py errors.txt / Python parse errors
  /^\S+\.\w{1,5}:\d+:\s*\S/,                          // "main.lua:12: attempt to index nil"
]
const CONTINUATION = [
  /^\s+\S/,                  // anything indented: frames, `--> file:line`, "  at …"
  /^\s*\.\.\./,
  /^\s*Caused by:/,
  /\btraceback\b/i,          // "stack traceback:" follows the error it belongs to
  /\(at [^)]*:\d+\)\s*$/,    // Unity frames are NOT indented: "Player.Update () (at Assets/Player.cs:42)"
  /^UnityEngine\.[\w.]+:/,   // Unity: "UnityEngine.Debug:LogError (object)"
  /^\(Filename: .* Line: -?\d+\)/,  // Unity Editor.log closes every message with this
  /^While running game code:/,      // Ren'Py, between the header and the frames
]
const WARN = /\b(WARN|WARNING)\b|Log\w+:\s*Warning:|\(\d+(,\d+)?\)\s*:\s*warning\b|^\s*warning(\[\w+\])?:/

// Colour codes are invisible in a terminal and fatal to a regex: a tracing
// subscriber prints `\e[31mERROR\e[0m`, and \bERROR\b never matched it.
const ANSI = /\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b\][^\x07\x1b]*(\x07|\x1b\\)/g
const clean = (line) => line.replace(ANSI, '').replace(/^﻿/, '').replace(/\r$/, '')

/**
 * `path:line` in any spelling a compiler or runtime prints. Order matters:
 * the specific shapes run first and blank out what they matched, so the
 * generic `name.ext:N` cannot re-read `res://a/b.gd:4` as `//a/b.gd:4`.
 */
const SOURCE_REFS = [
  /in\s+(\S+?):line\s+(\d+)/g,                         // .NET "in Foo.cs:line 42"
  /File "([^"]+)", line (\d+)/g,                       // python / Ren'Py
  /\[File:([^\]]+)\]\s*\[Line:\s*(\d+)\]/g,            // Unreal check()/ensure()
  /Filename: (\S+) Line: (\d+)/g,                      // Unity Editor.log footer
  /((?:[A-Za-z]:)?[\w./\\-]+\.\w{1,5})\((\d+)(?:,\d+)?\)/g,  // MSBuild/MSVC file(line,col)
  /(res:\/\/[^\s:()]+\.\w{1,5}):(\d+)/g,               // Godot res://scripts/x.gd:42
  /(@[\w-]+\/[^\s:()]+\.\w{1,5}):(\d+)/g,              // FiveM @resource/server/main.lua:12
  /([\w./\\-]+\.\w{1,5}):(\d+)/g,                      // Foo.java:42, src/x.rs:42:13, a/b.lua:7
]

function classify(line) {
  if (ERROR_START.some((re) => re.test(line))) return 'error'
  if (WARN.test(line)) return 'warn'
  return 'info'
}

const EXCEPTION_LINE = /^\s*[A-Za-z_$][\w.$]*(Exception|Error)\b(:|$)/
const OPENS_TRACE = /^\s*Traceback\b|^I'm sorry, but an uncaught exception/

/** Group raw lines into events, so a 30-frame stack trace is ONE finding. */
function groupEvents(rawLines, { maxFrames = 12 } = {}) {
  const events = []
  let cur = null
  const push = (line) => {
    if (cur.lines.length < maxFrames) cur.lines.push(line)
    else if (cur.lines.length === maxFrames) cur.lines.push('    … (frames truncated)')
  }
  for (const raw of rawLines) {
    const line = clean(raw)
    if (!line.trim()) continue
    const kind = classify(line)
    // A Python/Ren'Py traceback ENDS with the exception: frames first, then
    // `NameError: …`. That line closes the trace above; it is not a new error.
    if (cur && kind === 'error' && OPENS_TRACE.test(cur.lines[0]) && EXCEPTION_LINE.test(line)) { cur.lines.push(line); cur = null; continue }
    // "[Render thread/ERROR]: Reported exception thrown!" then the exception
    // itself: one finding, not two.
    if (cur && cur.kind === 'error' && cur.lines.length === 1 && EXCEPTION_LINE.test(line) && !EXCEPTION_LINE.test(cur.lines[0])) { cur.lines.push(line); continue }
    if (kind === 'error' || kind === 'warn') {
      // "Caused by:" continues the exception above it rather than starting a new one.
      if (cur && /^\s*Caused by:/.test(line)) { push(line); continue }
      cur = { kind, lines: [line] }
      events.push(cur)
      continue
    }
    // A rust panic's message is the UNINDENTED line after "panicked at …:L:C:".
    if (cur && cur.lines.length === 1 && /panicked at .*:\d+:\d+:\s*$/.test(cur.lines[0])) { cur.lines.push(line); continue }
    if (cur && CONTINUATION.some((re) => re.test(line))) { push(line); continue }
    cur = null
  }
  return events
}

/**
 * The same failure printed twice (stdout AND latest.log, or Ren'Py's short
 * traceback followed by its full one) is one finding. Folded, with a count.
 */
function dedupeEvents(events) {
  const out = []
  const byKey = new Map()
  for (const e of events) {
    const last = e.lines[e.lines.length - 1]
    const key = e.lines.join('\n')
    const twin = byKey.get(key) ??
      (OPENS_TRACE.test(e.lines[0]) && EXCEPTION_LINE.test(last) ? out.find((o) => o.lines[o.lines.length - 1] === last) : null)
    if (twin) { twin.count = (twin.count ?? 1) + 1; continue }
    byKey.set(key, e)
    out.push(e)
  }
  return out
}

/**
 * Index the workspace by basename so a bare `Foo.java:123` can be turned into
 * `src/main/java/com/x/Foo.java:123`, a path the agent can actually open.
 *
 * Ambiguity is reported rather than guessed at: two files named Config.lua means
 * the agent should look, not that we should pick one. The one exception is
 * when the log printed more of the path than the basename and exactly one
 * candidate ends with that longer suffix.
 */
function indexWorkspace(roots) {
  const index = new Map()
  const SKIP = new Set(['node_modules', '.git', 'build', 'bin', 'obj', '.gradle', 'target', '.idea', '.vs', 'Library', 'Temp'])
  const walk = (dir, depth) => {
    if (depth > 12) return
    for (const e of readdirSyncSafe(dir)) {
      if (SKIP.has(e) || e.startsWith('.')) continue
      const full = join(dir, e)
      let st
      try { st = statSync(full) } catch { continue }
      if (st.isDirectory()) walk(full, depth + 1)
      else {
        // Overlapping roots (`["client/src", "."]`) reach the same file twice;
        // that must not read as "ambiguous".
        const rel = relative(WORKSPACE, full).split(sep).join('/')
        const list = index.get(e) ?? []
        if (!list.includes(rel)) list.push(rel)
        index.set(e, list)
      }
    }
  }
  for (const r of roots?.length ? roots : ['.']) {
    const abs = resolve(WORKSPACE, r)
    if (existsSync(abs)) walk(abs, 0)
  }
  return index
}

let godotRootCache
function godotRoot() {
  if (godotRootCache === undefined) {
    const rel = findDown(WORKSPACE, (f) => f === 'project.godot')
    godotRootCache = rel ? dirname(rel) : '.'
  }
  return godotRootCache
}

function bySuffix(raw, hits) {
  const want = raw.toLowerCase().split('/').filter(Boolean)
  let best = null, bestScore = 1, tie = false
  for (const h of hits) {
    const have = h.toLowerCase().split('/')
    let n = 0
    while (n < want.length && n < have.length && want[want.length - 1 - n] === have[have.length - 1 - n]) n++
    if (n > bestScore) { best = h; bestScore = n; tie = false } else if (n === bestScore && best) tie = true
  }
  return best && !tie ? best : null
}

function resolveRef(raw, index) {
  let rel = raw.replace(/\\/g, '/')
  if (rel.startsWith('res://')) {
    // Godot paths are relative to the folder holding project.godot.
    const root = godotRoot()
    rel = (root === '.' ? '' : root.split(sep).join('/') + '/') + rel.slice('res://'.length)
  } else if (/^@[\w-]+\//.test(rel)) {
    // FiveM prints @<resource>/<path inside the resource>.
    rel = rel.replace(/^@[\w-]+\//, '')
  }
  const abs = resolve(WORKSPACE, rel)
  try {
    // rustc, cargo and most build tools already print workspace-relative
    // paths; an exact hit beats a basename guess and never reads ambiguous.
    if (statSync(abs).isFile()) {
      const r = relative(WORKSPACE, abs).split(sep).join('/')
      if (!r.startsWith('..')) return { path: r }
    }
  } catch { /* not a file here; fall back to the index */ }
  const base = rel.split('/').pop()
  const hits = index.get(base) ?? []
  if (hits.length === 1) return { path: hits[0] }
  if (hits.length > 1) {
    const one = bySuffix(rel, hits)
    return one ? { path: one } : { ambiguous: base, n: hits.length }
  }
  return null
}

function mapRefs(text, index) {
  const refs = []
  let rest = text
  for (const re of SOURCE_REFS) {
    re.lastIndex = 0
    const found = [...rest.matchAll(re)]
    for (const m of found) {
      rest = rest.slice(0, m.index) + ' '.repeat(m[0].length) + rest.slice(m.index + m[0].length)
      const r = resolveRef(m[1], index)
      if (r?.path) refs.push(`${r.path}:${m[2]}`)
      else if (r?.ambiguous) refs.push(`${r.ambiguous}:${m[2]} (ambiguous: ${r.n} matches)`)
    }
  }
  return [...new Set(refs)]
}

/**
 * Read only the bytes we have not read before; remember where we stopped.
 *
 * The remembered position carries the file's identity and the bytes just
 * before it, because logs are not all append-only: Minecraft and Unity move
 * the old log aside and start a new file (new inode), and Ren'Py reopens
 * traceback.txt with "w" on every crash, which can leave it LONGER than
 * before. Size alone would then resume mid-file and print half a traceback.
 */
const TAIL = 64
function tailOf(path, pos) {
  if (pos <= 0) return ''
  const fd = openSync(path, 'r')
  try {
    const len = Math.min(TAIL, pos)
    const buf = Buffer.alloc(len)
    readSync(fd, buf, 0, len, pos - len)
    return buf.toString('base64')
  } finally { closeSync(fd) }
}
const offsetOf = (o) => (typeof o === 'number' ? { pos: o } : o ?? { pos: 0 })
function markAt(path, st, pos) {
  try { return { pos, ino: st.ino, tail: tailOf(path, pos) } } catch { return { pos } }
}

/** Per log file, whichever of two cursors is further along. */
function laterOffsets(a = {}, b = {}) {
  const out = {}
  for (const p of new Set([...Object.keys(a), ...Object.keys(b)])) {
    out[p] = offsetOf(a[p]).pos >= offsetOf(b[p]).pos ? (a[p] ?? b[p]) : b[p]
  }
  return out
}

function readNew(path, offsets) {
  let st
  try { st = statSync(path) } catch { return { text: '', size: 0 } }
  const prev = offsetOf(offsets[path])
  let from = prev.pos
  if (st.size < from) from = 0                                          // truncated / rotated
  else if (prev.ino && st.ino && prev.ino !== st.ino) from = 0          // replaced
  else if (from > 0 && prev.tail) {
    try { if (tailOf(path, from) !== prev.tail) from = 0 } catch {}     // rewritten in place
  }
  if (st.size === from) { offsets[path] = markAt(path, st, st.size); return { text: '', size: st.size } }
  const fd = openSync(path, 'r')
  try {
    const len = st.size - from
    const buf = Buffer.allocUnsafe(len)
    readSync(fd, buf, 0, len, from)
    offsets[path] = markAt(path, st, st.size)
    return { text: buf.toString('utf8'), size: st.size }
  } finally { closeSync(fd) }
}

/**
 * Where every log stands right now. Taken at launch, so the first `logs` shows
 * what THIS run wrote, not yesterday's crash still sitting in latest.log.
 */
function snapshotOffsets(state) {
  const offsets = {}
  for (const p of logSources(state)) {
    try { offsets[p] = markAt(p, statSync(p), statSync(p).size) } catch {}
  }
  return offsets
}

// ─────────────────────────────────────────────────────────────────────────────
// commands
// ─────────────────────────────────────────────────────────────────────────────

function selfPath() {
  try { return new URL(import.meta.url).pathname } catch { return 'game.mjs' }
}

function cmdDetect() {
  const guess = detectEngine(WORKSPACE)
  const evidence = []
  for (const f of ['gradle.properties', 'build.gradle', 'build.gradle.kts', 'fxmanifest.lua', 'manifest.json',
    'project.godot', 'main.lua', 'conf.lua', 'lovely.toml', 'lovely', 'Cargo.toml', 'ProjectSettings/ProjectVersion.txt']) {
    if (existsSync(join(WORKSPACE, f))) evidence.push(f)
  }
  const extras = readdirSyncSafe(WORKSPACE).filter((f) => /\.(uproject|sdpkg|csproj|sln|lovely\.toml)$/.test(f))
  console.log(`workspace: ${WORKSPACE}`)
  console.log(`engine:    ${guess ?? 'unknown'}`)
  console.log(`evidence:  ${[...evidence, ...extras].join(', ') || '(none)'}`)
  if (existsSync(manifestPath())) console.log(`manifest:  ${manifestPath()} (already exists)`)
  else console.log(`next:      node ${selfPath()} init${guess ? ` --preset ${guess}` : ''}`)
}

function cmdInit() {
  const preset = flag('--preset', detectEngine(WORKSPACE) ?? 'generic')
  const p = PRESETS[preset]
  if (!p) die(`Unknown preset "${preset}". Known: ${Object.keys(PRESETS).join(', ')}`)
  const target = manifestPath()
  if (existsSync(target) && !has('--force')) die(`${target} exists. Pass --force to overwrite.`)
  const m = {
    name: basename(WORKSPACE),
    ...structuredClone(p.manifest),
    vars: {},
  }
  try { p.refine?.(m, WORKSPACE) } catch { /* a refinement is a nicety, never a blocker */ }
  writeFileSync(target, JSON.stringify(m, null, 2) + '\n')
  console.log(`wrote ${target} (preset: ${preset})`)
  const needs = JSON.stringify(m).match(/\$\{(\w+)\}/g)
  if (needs) {
    console.log(`\nFill these in under "vars" (or set as env vars) before \`run\`:`)
    for (const v of [...new Set(needs)]) console.log(`  ${v}`)
  }
}

function resolveInstalls(m) {
  const out = []
  for (const rule of m.install ?? []) {
    const from = resolve(WORKSPACE, rule.from)
    const to = resolve(WORKSPACE, rule.to)
    out.push({ from, to, glob: rule.from.includes('*') })
  }
  return out
}

function doInstall(m, log = console.log) {
  const rules = m.install ?? []
  if (!rules.length) return { copied: [] }
  const copied = []
  for (const rule of rules) {
    const to = resolve(WORKSPACE, rule.to)
    if (rule.from.includes('*')) {
      // Only the simple `dir/*.ext` shape — enough for "the jar gradle just built"
      // without dragging in a glob dependency.
      const dir = resolve(WORKSPACE, dirname(rule.from))
      const pat = basename(rule.from).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')
      const re = new RegExp(`^${pat}$`)
      const hits = readdirSyncSafe(dir).filter((f) => re.test(f))
      if (!hits.length) { log(`install: no match for ${rule.from}`); continue }
      mkdirSync(to, { recursive: true })
      for (const h of hits) { copyFileSync(join(dir, h), join(to, h)); copied.push(join(to, h)) }
    } else {
      const from = resolve(WORKSPACE, rule.from)
      if (!existsSync(from)) { log(`install: missing ${from}`); continue }
      if (statSync(from).isDirectory()) { copyTree(from, to, rule.exclude); copied.push(to + sep) }
      else { mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); copied.push(to) }
    }
  }
  return { copied }
}

function copyTree(from, to, exclude = []) {
  const SKIP = new Set(['.git', 'node_modules', '.gradle', 'build', ...exclude])
  mkdirSync(to, { recursive: true })
  for (const e of readdirSyncSafe(from)) {
    if (SKIP.has(e) || e === MANIFEST_NAME) continue
    const src = join(from, e)
    const dst = join(to, e)
    let st
    try { st = statSync(src) } catch { continue }
    if (st.isDirectory()) copyTree(src, dst, exclude)
    else copyFileSync(src, dst)
  }
}

/** Quote for the platform shell, for the cases that must go through one. */
function commandLine(cmd, args = []) {
  const q = isWin()
    ? (a) => (/[\s"&|<>^]/.test(a) ? `"${String(a).replace(/"/g, '""')}"` : a)
    : (a) => (/^[\w@%+=:,./-]+$/.test(a) ? a : `'${String(a).replace(/'/g, "'\\''")}'`)
  return [cmd, ...args].map(q).join(' ')
}

/**
 * How to start `cmd args`. A bare string with no args is a whole command line
 * and goes through the shell ("gradlew.bat runClient"). Anything else is
 * started directly: an exe under "C:\Program Files (x86)\…" handed to a shell
 * unquoted was a syntax error, which is how every Balatro launch on Windows
 * failed. Windows will not start a .bat/.cmd without cmd.exe, so those are
 * quoted into one.
 */
function launchSpec(cmd, args, cwd) {
  const looksLikePath = cmd.includes('/') || cmd.includes('\\')
  const asPath = resolve(cwd, cmd)
  const isFile = looksLikePath && existsSync(asPath)
  if (!args.length && !isFile) return { file: cmd, args: [], shell: true }
  const file = isFile ? asPath : cmd
  if (isWin() && /\.(bat|cmd)$/i.test(file)) return { file: commandLine(file, args), args: [], shell: true }
  return { file, args, shell: false }
}

function runSync(cmd, args, cwd, label, timeoutMs) {
  const spec = launchSpec(cmd, args ?? [], cwd)
  const r = spawnSync(spec.file, spec.args, {
    cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, shell: spec.shell, timeout: timeoutMs,
  })
  let out = `${r.stdout ?? ''}${r.stderr ?? ''}`
  if (r.error?.code === 'ETIMEDOUT') out += `\n(${label} killed after ${Math.round(timeoutMs / 1000)} s; raise ${label === 'test' ? '--timeout' : '--build-timeout'} if it is just slow)`
  else if (r.error) out += `\n${r.error.code === 'ENOENT' ? `command not found: ${cmd}` : r.error.message}`
  return { ok: r.status === 0, code: r.status, out, label }
}

/** Exit codes that mean the shell could not find the program at all. */
const notFoundHint = (code, cmd) =>
  (!isWin() && code === 127) || (isWin() && code === 9009) ? ` (the shell could not find "${cmd.split(' ')[0]}")` : ''

async function cmdRun() {
  const m = loadManifest()
  if (m._missingVars.length) {
    die(`Manifest has unset variables: ${m._missingVars.join(', ')}\n` +
        `Set them under "vars" in ${manifestPath()} or in the environment.`)
  }

  const prev = readState()
  if (prev && alive(prev.pid) && !has('--restart')) {
    die(`Session "${SESSION}" is already running (pid ${prev.pid}).\n` +
        `Use --restart to relaunch, \`logs\` to read it, or \`stop\` to end it.`)
  }
  if (prev && alive(prev.pid)) killTree(prev.pid)

  // 1. build ────────────────────────────────────────────────────────────────
  if (m.build?.cmd && !has('--no-build')) {
    const r = runSync(m.build.cmd, m.build.args ?? [], resolve(WORKSPACE, m.build.cwd ?? '.'), 'build',
      Number(flag('--build-timeout', 1800)) * 1000)
    const shown = commandLine(m.build.cmd, m.build.args ?? [])
    if (!r.ok) {
      // A failed build is the answer — do not launch a stale binary and then
      // report confusing runtime behaviour.
      console.log(`BUILD FAILED (exit ${r.code})${notFoundHint(r.code, m.build.cmd)}: ${shown}\n`)
      const errs = groupEvents(r.out.split('\n')).filter((e) => e.kind === 'error')
      if (errs.length) printErrors(dedupeEvents(errs), m.sourceRoots ?? ['.'])
      console.log(tailText(r.out.split('\n').map(clean).join('\n'), Number(flag('--lines', 60))))
      process.exit(1)
    }
    console.log(`build ok: ${shown}`)
  }

  // 2. install ──────────────────────────────────────────────────────────────
  const inst = doInstall(m)
  if (inst.copied.length) console.log(`installed: ${inst.copied.join(', ')}`)

  // 3. launch ───────────────────────────────────────────────────────────────
  if (!m.launch?.cmd) die(`manifest has no launch.cmd: set it in ${manifestPath()}`)
  mkdirSync(sessionDir(), { recursive: true })
  try { rmSync(stdoutLog()) } catch {}
  const cwd = resolve(WORKSPACE, m.launch.cwd ?? '.')
  const state = {
    session: SESSION,
    pid: null,
    startedAt: new Date().toISOString(),
    workspace: WORKSPACE,
    manifest: manifestPath(),
    engine: m.engine,
    logPaths: (m.log?.paths ?? []).map((p) => resolve(WORKSPACE, p)),
    stdout: m.log?.stdout !== false ? stdoutLog() : null,
    window: m.window ?? null,
    rcon: m.rcon ?? null,
    sourceRoots: m.sourceRoots ?? ['.'],
    offsets: {},
  }
  // Before the game starts writing: whatever is in its logs NOW is history.
  state.offsets = snapshotOffsets(state)
  state.launchOffsets = structuredClone(state.offsets)

  const outFd = openSync(stdoutLog(), 'a')
  const spec = launchSpec(m.launch.cmd, m.launch.args ?? [], cwd)
  let exitInfo = null
  let child
  try {
    child = spawn(spec.file, spec.args, {
      cwd,
      env: { ...process.env, ...(m.launch.env ?? {}) },
      // detached so the game survives THIS process exiting — the agent's next call
      // is a brand new node process and must find the game still running.
      detached: true,
      stdio: ['pipe', outFd, outFd],
      shell: spec.shell,
    })
  } catch (e) {
    closeSync(outFd)
    die(`LAUNCH FAILED: ${e.message}`)
  }
  // ENOENT/EACCES arrive as an 'error' event, not an exception; without a
  // handler node crashes with a stack trace instead of saying what was wrong.
  child.on('error', (e) => {
    exitInfo = { error: e.code === 'ENOENT' ? `not found: ${spec.file}` : e.code === 'EACCES' ? `not executable: ${spec.file}` : e.message }
  })
  // A detached child we spawned is still OUR child until reaped, so a crashed
  // game lingers as a zombie and process.kill(pid, 0) happily reports it alive.
  // The exit event is the only truthful signal while this process is running.
  child.on('exit', (code, signal) => { exitInfo ??= { code, signal } })
  child.unref()
  closeSync(outFd)
  await sleepAsync(50)
  if (!child.pid || exitInfo?.error) {
    die(`LAUNCH FAILED: ${exitInfo?.error ?? 'no process'}\n  launch.cmd: ${m.launch.cmd}\n  cwd: ${cwd}`)
  }
  state.pid = child.pid
  writeState(state)
  console.log(`launched: ${commandLine(m.launch.cmd, m.launch.args ?? [])} (pid ${child.pid}, session "${SESSION}")`)

  // 4. wait for ready, then report what happened ────────────────────────────
  const timeout = Number(flag('--timeout', 90)) * 1000
  const readyRe = m.ready ? new RegExp(m.ready, 'i') : null
  const started = mono()
  let sawReady = false
  let readyAt = 0
  while (mono() - started < timeout) {
    await sleepAsync(700)
    if (exitInfo) break
    const { text } = peekAll(state)
    if (readyRe && readyRe.test(text.replace(ANSI, ''))) { sawReady = true; readyAt = mono(); break }
    if (!readyRe && mono() - started > 5000) break
  }
  // A banner match proves the engine started, nothing more. Godot prints its
  // version line before it opens the project, so "ready … 0 error(s)" 0.7 s in
  // read as a clean run while the scene had not loaded (2026-12-10 sessions,
  // Windows Godot, three times in one). Give the project a few seconds to load,
  // which is when parse errors and a missing main scene print and when a broken
  // project quits, then report what that showed. Waiting for the WINDOW stays
  // out of `run` (the window-targeting commands do it): a Minecraft server never
  // opens one.
  const banner = sawReady && readyIsBanner(m)
  if (banner) {
    const settle = Number(flag('--settle', BANNER_SETTLE_S)) * 1000
    const t0 = mono()
    // exitInfo, not alive(): until this process reaps it, a crashed child is a
    // zombie and process.kill(pid, 0) still says it is alive.
    while (!exitInfo && mono() - t0 < settle) await sleepAsync(200)
  }
  // Ready and crashed are not exclusive: a server can print its ready banner and
  // then die on the next line. Exit status wins.
  const crashed = !!exitInfo || !alive(child.pid)
  const how = exitInfo?.error ?? (exitInfo ? `code ${exitInfo.code}${exitInfo.signal ? ` signal ${exitInfo.signal}` : ''}${notFoundHint(exitInfo.code, m.launch.cmd)}` : 'gone')
  const secs = (t) => ((t - started) / 1000).toFixed(1)
  console.log(
    crashed ? `PROCESS EXITED (${how}) after ${secs(mono())}s${
      banner ? ' — after the engine banner, so the engine started and the project or its scene failed to load'
      : sawReady ? ' — it DID reach ready first, so the failure is after startup' : ''}`
      : banner ? `engine started (matched the engine banner /${m.ready}/ after ${secs(readyAt)}s), still running at ${secs(mono())}s; the scene is NOT confirmed — \`shot\` to see it`
      : sawReady ? `ready (matched /${m.ready}/) after ${secs(readyAt)}s`
      : m.ready ? `still running; ready pattern /${m.ready}/ not seen within ${timeout / 1000}s`
      : `running`,
  )
  console.log('')
  const { events } = reportLogs(state, { onlyErrors: !has('--all'), lines: Number(flag('--lines', 40)) })
  if (banner && !crashed && !events.some((e) => e.kind === 'error')) {
    console.log('\n0 errors so far is not proof the scene runs: `shot` before calling it working.')
  }
  writeState(state)
  if (crashed) process.exit(1)
}

// `ready` patterns that only prove the ENGINE started. A manifest says so with
// "readyIsBanner": true; manifests `init` wrote before that field existed still
// carry the bare Godot banner, so it counts on its own.
const BANNER_READY = new Set(['Godot Engine v'])
const BANNER_SETTLE_S = 3
const readyIsBanner = (m) => m.readyIsBanner ?? BANNER_READY.has(m.ready)

/** Non-destructive read of every log source (does not advance offsets). */
function peekAll(state) {
  const tmp = { ...state.offsets }
  let text = ''
  for (const p of logSources(state)) text += readNew(p, tmp).text
  return { text }
}

/**
 * Expand a `dir/*.txt` pattern to the NEWEST match.
 *
 * Minecraft writes the useful post-mortem to crash-reports/crash-<timestamp>.txt
 * — not to latest.log — and Unity/Unreal rotate. A fixed path misses all of it,
 * and the file does not exist until the crash, so this has to re-resolve on
 * every read rather than once at launch.
 */
function expandGlob(pattern) {
  if (!pattern.includes('*')) return existsSync(pattern) ? [pattern] : []
  const dir = dirname(pattern)
  const pat = basename(pattern).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')
  const re = new RegExp(`^${pat}$`)
  const hits = readdirSyncSafe(dir)
    .filter((f) => re.test(f))
    .map((f) => join(dir, f))
    .filter((f) => { try { return statSync(f).isFile() } catch { return false } })
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)
  return hits.slice(0, 3)   // newest few; a crash dir accumulates forever
}

function logSources(state) {
  const out = []
  if (state.stdout && existsSync(state.stdout)) out.push(state.stdout)
  for (const p of state.logPaths ?? []) out.push(...expandGlob(p))
  return [...new Set(out)]
}

function tailText(text, n) {
  const lines = text.split('\n')
  return lines.slice(Math.max(0, lines.length - n)).join('\n')
}

/** Print error events with the workspace files they point at. Returns the first ref. */
function printErrors(errors, sourceRoots, { open = false } = {}) {
  const index = indexWorkspace(sourceRoots)
  let firstRef = null
  console.log('\nERRORS')
  for (const e of errors.slice(0, 10)) {
    console.log('  ' + e.lines.join('\n  ') + (e.count > 1 ? `\n  (×${e.count})` : ''))
    const refs = mapRefs(e.lines.join('\n'), index)
    if (refs.length) {
      console.log(`  → workspace: ${refs.join(', ')}`)
      firstRef ??= refs.find((r) => !/ambiguous/.test(r)) ?? null
    }
    console.log('')
  }
  if (errors.length > 10) console.log(`  … ${errors.length - 10} more error(s)\n`)
  // Put the human on the failing line. Cheap, and it means the user is looking
  // at the same place you are before you start explaining.
  if (open && firstRef) {
    const r = runQuick(process.execPath, [join(dirname(selfPath()), 'ide.mjs'), 'open', firstRef], { cwd: WORKSPACE })
    process.stdout.write(r.stdout ?? '')
  }
  return firstRef
}

function reportLogs(state, { onlyErrors, lines, grep, quiet = false }) {
  // Grouped per source: interleaving two files' lines would splice one
  // file's stack frames onto the other's error.
  const chunks = []
  for (const p of logSources(state)) {
    const { text } = readNew(p, state.offsets)
    if (text) chunks.push(text.split('\n'))
  }
  const all = chunks.flat().map(clean).filter((l) => l.length)
  if (!all.length) { console.log(quiet ? 'log: nothing new' : '(no new log output)'); return { events: [] } }

  const filtered = grep ? all.filter((l) => new RegExp(grep, 'i').test(l)) : all
  const events = dedupeEvents(chunks.flatMap((c) => groupEvents(c)))
  const errors = events.filter((e) => e.kind === 'error')
  const warns = events.filter((e) => e.kind === 'warn')

  console.log(`${quiet ? 'log: ' : ''}${all.length} new line(s), ${errors.length} error(s), ${warns.length} warning(s)`)
  if (errors.length) printErrors(errors, state.sourceRoots, { open: has('--open') })
  if (quiet) return { events }

  if (!onlyErrors) {
    console.log('\nTAIL')
    console.log(tailText(filtered.join('\n'), lines))
  } else if (!errors.length) {
    console.log('\nTAIL (no errors; showing last lines)')
    console.log(tailText(filtered.join('\n'), Math.min(lines, 20)))
  }
  return { events }
}

async function cmdLogs() {
  const state = readState()
  if (!state) die(`No session "${SESSION}". Run \`run\` first, or pass --session <id>.`)
  // Back to the launch, not to byte 0: byte 0 of a reused log is the last run.
  if (has('--reset')) state.offsets = structuredClone(state.launchOffsets ?? {})

  // `reload` then sleep-and-hope is the usual shape and it is unreliable —
  // sometimes the resource has not restarted yet, sometimes it restarted and
  // already failed. Waiting on the line that PROVES it works removes the guess.
  const waitFor = flag('--wait')
  if (waitFor) {
    const re = new RegExp(waitFor, 'i')
    const limit = Number(flag('--timeout', 30)) * 1000
    const started = mono()
    let seen = ''
    while (mono() - started < limit) {
      for (const p of logSources(state)) seen += readNew(p, state.offsets).text
      const hit = seen.split('\n').map(clean).find((l) => re.test(l))
      if (hit) {
        writeState(state)
        console.log(`matched /${waitFor}/ after ${((mono() - started) / 1000).toFixed(1)}s:`)
        console.log(`  ${hit.trim()}`)
        const errs = dedupeEvents(groupEvents(seen.split('\n')).filter((e) => e.kind === 'error'))
        if (errs.length) printErrors(errs, state.sourceRoots)
        return
      }
      if (!alive(state.pid)) break
      await sleepAsync(500)
    }
    writeState(state)
    console.log(`did NOT see /${waitFor}/ within ${limit / 1000}s${alive(state.pid) ? '' : ' (process exited)'}`)
    const errs = dedupeEvents(groupEvents(seen.split('\n')).filter((e) => e.kind === 'error'))
    if (errs.length) printErrors(errs, state.sourceRoots)
    else console.log(seen.trim() ? `\nlast lines while waiting:\n${tailText(seen.split('\n').map(clean).join('\n'), 20)}` : '(nothing new in the log while waiting)')
    process.exit(1)
  }
  reportLogs(state, {
    onlyErrors: has('--errors'),
    lines: Number(flag('--lines', 60)),
    grep: flag('--grep'),
  })
  writeState(state)
  if (!alive(state.pid)) console.log(`\n(process ${state.pid} is no longer running)`)
}

/** Errors and refs in any log file, without a session: an old crash report, a CI log. */
function cmdScan() {
  const file = positionals[0]
  if (!file) die('game.mjs scan <log-file>')
  const text = safeRead(resolve(process.cwd(), file))
  if (!text) die(`cannot read ${file}`)
  const m = existsSync(manifestPath()) ? loadManifest({ required: false }) : null
  const events = dedupeEvents(groupEvents(text.split('\n')))
  const errors = events.filter((e) => e.kind === 'error')
  const warns = events.filter((e) => e.kind === 'warn')
  console.log(`${file}: ${errors.length} error(s), ${warns.length} warning(s)`)
  if (errors.length) printErrors(errors, m?.sourceRoots ?? ['.'], { open: has('--open') })
}

function cmdStatus() {
  mkdirSync(sessionRoot(), { recursive: true })
  const ids = readdirSyncSafe(sessionRoot())
  if (!ids.length) { console.log('no game sessions'); return }
  for (const id of ids) {
    let s
    try { s = JSON.parse(readFileSync(join(sessionRoot(), id, 'state.json'), 'utf8')) } catch { continue }
    const up = alive(s.pid)
    console.log(`${up ? '●' : '○'} ${id}  engine=${s.engine}  pid=${s.pid}${up ? '' : ' (dead)'}  started=${s.startedAt}`)
    console.log(`   workspace: ${s.workspace}`)
    for (const p of logSources(s)) console.log(`   log: ${p}`)
  }
}

function killTree(pid) {
  if (!pid) return
  try {
    if (isWin()) runQuick('taskkill', ['/pid', String(pid), '/T', '/F'])
    else process.kill(-pid, 'SIGTERM')   // detached ⇒ own process group
  } catch {
    try { process.kill(pid, 'SIGTERM') } catch {}
  }
}

function cmdStop() {
  const state = readState()
  if (!state) die(`No session "${SESSION}".`)
  killTree(state.pid)
  sleep(400)
  console.log(alive(state.pid) ? `pid ${state.pid} still alive after SIGTERM` : `stopped session "${SESSION}" (pid ${state.pid})`)
}

// ─────────────────────────────────────────────────────────────────────────────
// looking at it — frames
//
// Deliberately best-effort with an honest failure. A screenshot that silently
// captures the wrong window is worse than none: the agent will confidently
// describe a desktop it was never asked about. So every frame says WHICH
// window it shows and how it was taken.
//
// Frames are scaled to --max-width (default 1280) before the model sees them.
// Providers shrink large images on their side without saying so, and then
// every coordinate read off the picture is off by that factor. Scaling here,
// and remembering the factor, is what lets `click 640 360` mean "the pixel at
// 640,360 in the picture you just looked at".
// ─────────────────────────────────────────────────────────────────────────────

const DESKTOP_OPT_IN = 'CODEGPT_GAME_DESKTOP'
const desktopAllowed = () => process.env[DESKTOP_OPT_IN] === '1'
const DESKTOP_REFUSAL =
  'Input to the whole desktop (no target window) is off.\n' +
  `Ask the user first: it hands over their mouse and keyboard. If they agree, start this one command with\n` +
  `${DESKTOP_OPT_IN}=1 (never export it). Otherwise pass --window "<part of the game window title>".`

const deskPath = () => join(sessionDir(), 'desk.json')
const readDesk = () => { try { return JSON.parse(readFileSync(deskPath(), 'utf8')) } catch { return {} } }
const writeDesk = (d) => { mkdirSync(sessionDir(), { recursive: true }); writeFileSync(deskPath(), JSON.stringify(d, null, 2) + '\n') }

function backendOrDie() {
  try { return pickBackend(flag('--backend')) } catch (e) { die(e.message) }
}

function manifestWindow() {
  if (!existsSync(manifestPath())) return null
  try { return loadManifest({ required: false })?.window ?? null } catch { return null }
}

/** Where input goes: --window, else the running session's or manifest's window. */
function targetOrDie({ forInput }) {
  if (has('--desktop')) {
    if (forInput && !desktopAllowed()) die(DESKTOP_REFUSAL)
    return { desktop: true, title: null }
  }
  const title = flag('--window', null) ?? readState()?.window ?? manifestWindow()
  if (!title || /\$\{/.test(title)) {
    if (!forInput) return { desktop: true, title: null }   // a shot with no window: the whole screen, as always
    die('No target window. Pass --window "<part of its title>" (`windows` lists them), or set "window" in the manifest.\n' +
        `Input only ever goes to one window; the whole desktop needs the user's agreement and ${DESKTOP_OPT_IN}=1 (see SKILL.md).`)
  }
  return { desktop: false, title }
}

const sameTarget = (last, t) => last && !!last.desktop === !!t.desktop && (t.desktop || last.needle === t.title)

/**
 * Picture coordinates → the target's input units. "The picture" is the last
 * frame taken of this target (its size and offset are in desk.json), so the
 * model can click exactly where it looked. --norm takes 0-1000 instead.
 */
function toUnits(fx, fy, target, notes) {
  const last = readDesk().last
  const ok = sameTarget(last, target)
  if (has('--norm')) {
    if (!ok) die('--norm needs a frame of this window first: run `shot`')
    return { x: last.rect.x + (fx / 1000) * last.rect.w, y: last.rect.y + (fy / 1000) * last.rect.h }
  }
  if (!ok) {
    notes.add('no frame of this window yet, so coordinates were taken as window pixels. Take a `shot` and use its coordinates.')
    return { x: fx, y: fy }
  }
  return { x: last.rect.x + (fx * last.rect.w) / last.img.w, y: last.rect.y + (fy * last.rect.h) / last.img.h }
}

/**
 * Turn the backend's raw frames into what the model reads: each scaled (and
 * cropped for --region), a contact sheet when there are several, and how much
 * changed between consecutive frames.
 */
function processFrames(shots, { outBase, maxWidth, region, target, result }) {
  const frames = []
  const notes = []
  for (const [i, s] of shots.entries()) {
    let img
    try { img = readPng(s.path) } catch (e) { notes.push(`frame ${i + 1}: ${e.message}`); continue }
    // Capture pixels per input unit: 1 on Windows (DPI-aware) and X11, 2 on a
    // Retina Mac where windows are measured in points.
    const ppu = img.width / Math.max(1, s.rect.w)
    let rect = { ...s.rect }
    if (region) {
      const px = { x: (region.x - rect.x) * ppu, y: (region.y - rect.y) * ppu, w: region.w * ppu, h: region.h * ppu }
      img = crop(img, px)
      rect = { x: region.x, y: region.y, w: img.width / ppu, h: img.height / ppu }
    }
    const scaled = scaleTo(img, maxWidth)
    const path = shots.length === 1 ? `${outBase}.png` : `${outBase}-${i + 1}.png`
    writePng(path, scaled)
    if (path !== s.path) rmSync(s.path, { force: true })
    if (isUniform(scaled)) notes.push(`frame ${i + 1} is one flat colour: the capture may have failed (some GPU surfaces), or the game is showing a blank screen`)
    frames.push({ path, img: scaled, rect, method: s.method })
  }
  if (!frames.length) return { frames, notes }
  const last = frames[frames.length - 1]
  writeDesk({ ...readDesk(), last: { needle: target.title, desktop: target.desktop, window: result.target?.title, rect: last.rect, img: { w: last.img.width, h: last.img.height }, path: last.path, at: new Date().toISOString() } })
  let sheet = null
  if (frames.length > 1) {
    sheet = `${outBase}-sheet.png`
    writePng(sheet, contactSheet(frames.map((f) => f.img), { maxWidth: 1280 }))
  }
  const diffs = []
  for (let i = 1; i < frames.length; i++) {
    const d = diff(frames[i - 1].img, frames[i].img)
    diffs.push(d.comparable
      ? `  ${i}→${i + 1}: ${d.changedPct}% changed${d.box ? ` in (${d.box.x},${d.box.y})-(${d.box.x + d.box.w},${d.box.y + d.box.h})` : ''}`
      : `  ${i}→${i + 1}: ${d.reason}`)
  }
  return { frames, sheet, diffs, notes }
}

function printFrames(pf, { interval } = {}) {
  const { frames, sheet, diffs, notes } = pf
  if (!frames.length) return
  const f = frames[frames.length - 1]
  if (sheet) {
    console.log(`frames: ${frames.length}${interval ? `, ${interval} ms apart` : ''} → contact sheet ${sheet}`)
    for (const fr of frames) console.log(`  ${fr.path}`)
    console.log('change between frames:')
    for (const d of diffs) console.log(d)
    console.log(`coordinates refer to a single frame (${f.img.width}x${f.img.height}), not to the sheet.`)
  } else {
    console.log(`wrote ${f.path} (${f.img.width}x${f.img.height}, via ${f.method})`)
    console.log(`coordinates: pixels in this picture, so \`click ${Math.round(f.img.width / 2)} ${Math.round(f.img.height / 2)}\` hits its centre.`)
  }
  for (const n of notes) console.log(`  warning: ${n}`)
  console.log('Read the PNG to look at it. If the read returns "[binary file: png …]" instead of the picture,')
  console.log('this host has no image path: ask the user what they see. Do not guess at what is on screen.')
  if (has('--show')) {
    const r = runQuick(process.execPath, [join(dirname(selfPath()), 'ide.mjs'), 'show', sheet ?? f.path])
    process.stdout.write(r.stdout ?? '')
  }
}

function parseRegion(spec, target) {
  const n = String(spec).split(/[ ,x]+/).map(Number)
  if (n.length !== 4 || n.some((v) => !Number.isFinite(v))) die('--region x,y,w,h (in the last frame\'s pixels)')
  const notes = new Set()
  const a = toUnits(n[0], n[1], target, notes)
  const b = toUnits(n[0] + n[2], n[1] + n[3], target, notes)
  return { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y }
}

function cmdShot() {
  const backend = backendOrDie()
  const target = targetOrDie({ forInput: false })
  const count = Math.max(1, Math.min(12, Number(flag('--frames', 1))))
  const interval = Math.max(0, Number(flag('--interval', 250)))
  const region = flag('--region') ? parseRegion(flag('--region'), target) : null
  const stamp = Date.now()
  const outBase = flag('--out') ? resolve(flag('--out')).replace(/\.png$/i, '') : join(sessionDir(), `frame-${stamp}`)
  const raw = join(sessionDir(), `raw-${stamp}`)
  const steps = []
  for (let i = 0; i < count; i++) {
    if (i) steps.push({ op: 'wait', ms: interval })
    steps.push({ op: 'shot', name: `f${i + 1}` })
  }
  const r = execOrDie(backend, { window: target.title, desktop: target.desktop, steps, outDir: raw })
  if (!r.ok) {
    console.log(`could not capture a frame: ${r.error}`)
    console.log('Do not guess at what is on screen: fix the window title (`windows` lists them) or ask the user.')
    process.exit(1)
  }
  console.log(`window: [${r.target?.title}] ${r.target?.w}x${r.target?.h} (${backend})`)
  const pf = processFrames(r.shots, { outBase, maxWidth: Number(flag('--max-width', 1280)), region, target, result: r })
  rmSync(raw, { recursive: true, force: true })
  for (const w of r.warnings ?? []) console.log(`  warning: ${w}`)
  printFrames(pf, { interval: count > 1 ? interval : 0 })
  if (!pf.frames.length) process.exit(1)
}

function execOrDie(backend, opts) {
  if (!opts.desktop && opts.window) awaitGameWindow(backend, opts.window)
  try { return runProgram(backend, { deadlineMs: Number(flag('--timeout', 60)) * 1000, ...opts }) } catch (e) {
    if (e instanceof DesktopError) die(e.message)
    throw e
  }
}

const WINDOW_WAIT_MS = 30000

/**
 * Engines print their ready line before the window exists or carries the
 * game's title (Godot first shows a blank window titled "Godot"), so input
 * sent right after `run` used to fail with "no visible window". While this
 * session's game is running, wait for ITS window (the manifest's `window`).
 * Any other title, or no running game, fails at once as before. `run` itself
 * does not wait: a server launch has no window at all.
 */
function awaitGameWindow(backend, title) {
  const state = readState()
  if (!state?.pid || !alive(state.pid) || state.window !== title) return
  const t0 = mono()
  for (;;) {
    let list
    try { list = listWindows(backend) } catch { return }   // runProgram reports it
    if (chooseWindow(list, title).best) break
    if (!alive(state.pid) || mono() - t0 > WINDOW_WAIT_MS) return
    sleep(300)
  }
  const waited = (mono() - t0) / 1000
  if (waited >= 0.5) console.log(`(waited ${waited.toFixed(1)}s for window [${title}])`)
}

function cmdWindows() {
  const backend = backendOrDie()
  let list
  try { list = listWindows(backend) } catch (e) { die(e.message) }
  const want = positionals.join(' ') || flag('--window', null)
  const { best } = chooseWindow(list, want ?? '')
  console.log(`${list.length} visible window(s) (${backend})${want ? `; [${want}] picks the starred one` : ''}`)
  for (const w of list.sort((a, b) => b.w * b.h - a.w * a.h)) {
    console.log(`${best && w === best ? '*' : ' '}${w.focused ? ' focused' : '        '} ${String(w.w).padStart(5)}x${String(w.h).padEnd(5)} ${w.title}`)
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// playing it — keys and mouse, as one program per call
// ─────────────────────────────────────────────────────────────────────────────

// A key tap held for one frame or less is missed by games that poll key
// state once per frame; 60 ms is about four frames at 60 fps.
const TAP_MS = 60

const tapSteps = (chord, ms = TAP_MS) => {
  const keys = parseChord(chord)
  return [...keys.map((key) => ({ op: 'down', key })), { op: 'wait', ms }, ...[...keys].reverse().map((key) => ({ op: 'up', key }))]
}
const BUTTONS = { left: 1, middle: 2, right: 3 }

/**
 * The play language: one step per line, or `;`-separated on one line.
 *   key esc down down return     tap keys in turn (chords: ctrl+s)
 *   hold w 800 | hold w+d 500    hold keys together for N ms
 *   down shift / up shift        press and release around other steps
 *   type hello world | paste …   text (paste goes through the clipboard)
 *   wait 300
 *   click 640 360 [right|middle] [double] | move x y | drag x1 y1 x2 y2
 *   scroll 3 [x y]               positive scrolls down
 *   look 200 -40                 relative mouse motion (camera)
 *   shot [N] [every MS]          take frames now
 */
function parsePlay(text, target, notes) {
  const lines = text.includes('\n') ? text.split('\n') : text.split(';')
  const steps = []
  let shots = 0
  const num = (v, what) => { const n = Number(v); if (!Number.isFinite(n)) throw new DesktopError(`${what}: "${v}" is not a number`); return n }
  const pt = (x, y) => toUnits(num(x, 'x'), num(y, 'y'), target, notes)
  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const [verb, ...a] = line.split(/\s+/)
    const rest = line.slice(verb.length).trim()
    switch (verb.toLowerCase()) {
      case 'key': case 'keys': case 'press':
        a.forEach((c, i) => { if (i) steps.push({ op: 'wait', ms: 40 }); steps.push(...tapSteps(c)) })
        break
      case 'hold': steps.push(...tapSteps(a[0], num(a[1] ?? TAP_MS, 'hold ms'))); break
      case 'down': parseChord(a[0]).forEach((key) => steps.push({ op: 'down', key })); break
      case 'up': [...parseChord(a[0])].reverse().forEach((key) => steps.push({ op: 'up', key })); break
      case 'type': steps.push({ op: 'type', text: rest }); break
      case 'paste':
        steps.push({ op: 'clip', text: rest }, ...tapSteps(platform() === 'darwin' ? 'meta+v' : 'ctrl+v'))
        break
      case 'wait': case 'sleep': steps.push({ op: 'wait', ms: num(a[0], 'wait ms') }); break
      case 'move': { const p = pt(a[0], a[1]); steps.push({ op: 'move', ...p }); break }
      case 'click': case 'rclick': case 'dclick': {
        const p = pt(a[0], a[1])
        const button = verb === 'rclick' ? 3 : BUTTONS[a.find((w) => BUTTONS[w])] ?? 1
        const times = verb === 'dclick' || a.includes('double') ? 2 : 1
        steps.push({ op: 'move', ...p }, { op: 'wait', ms: 30 })
        for (let i = 0; i < times; i++) {
          if (i) steps.push({ op: 'wait', ms: 80 })
          steps.push({ op: 'bdown', button }, { op: 'wait', ms: 50 }, { op: 'bup', button })
        }
        break
      }
      case 'drag': {
        const p = pt(a[0], a[1]), q = pt(a[2], a[3])
        steps.push({ op: 'move', ...p }, { op: 'wait', ms: 30 }, { op: 'bdown', button: 1 })
        for (let i = 1; i <= 12; i++) steps.push({ op: 'wait', ms: 16 }, { op: 'move', x: p.x + ((q.x - p.x) * i) / 12, y: p.y + ((q.y - p.y) * i) / 12 })
        steps.push({ op: 'wait', ms: 30 }, { op: 'bup', button: 1 })
        break
      }
      case 'scroll': {
        if (a.length >= 3) steps.push({ op: 'move', ...pt(a[1], a[2]) })
        steps.push({ op: 'wheel', n: num(a[0], 'scroll') })
        break
      }
      case 'look': {
        // Raw mouse counts, sent in small pieces: one huge relative jump is
        // clamped or dropped by many games' mouse-look code.
        let dx = num(a[0], 'look dx'), dy = num(a[1] ?? 0, 'look dy')
        const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 40))
        for (let i = 0; i < n; i++) steps.push({ op: 'rel', dx: dx / n, dy: dy / n }, { op: 'wait', ms: 8 })
        break
      }
      case 'shot': case 'shots': case 'frame': {
        const n = Math.max(1, Math.min(12, Number(a[0] ?? 1) || 1))
        const every = a[1] === 'every' ? num(a[2], 'shot every') : 200
        for (let i = 0; i < n; i++) {
          if (i) steps.push({ op: 'wait', ms: every })
          steps.push({ op: 'shot', name: `p${++shots}` })
        }
        break
      }
      case 'focus': steps.push({ op: 'focus' }); break
      default: throw new DesktopError(`unknown play step "${verb}". Steps: key, hold, down, up, type, paste, wait, click, move, drag, scroll, look, shot`)
    }
  }
  return steps
}

/** Every input verb is a one-line play program; `play` is the general form. */
function cmdInput() {
  const verb = cmd
  let script
  if (verb === 'play') {
    script = flag('--file') ? safeRead(resolve(flag('--file'))) : positionals.join(' ')
    if (!script.trim()) die('game.mjs play "hold w 800; shot; key space; shot 3 every 150"   (or --file steps.txt)')
  } else if (verb === 'key') {
    if (!positionals.length) die('game.mjs key <key> [<key>…]   e.g. key escape | key ctrl+r | key down down return')
    script = `key ${positionals.join(' ')}`
  } else if (verb === 'type' || verb === 'paste') {
    if (!positionals.length) die(`game.mjs ${verb} "<text>"`)
    script = `${verb} ${positionals.join(' ')}`
  } else if (verb === 'click') {
    script = `click ${positionals.slice(0, 2).join(' ')} ${flag('--button', 'left')}${has('--double') ? ' double' : ''}`
  } else {
    script = `${verb} ${positionals.join(' ')}`
  }

  const backend = backendOrDie()
  const target = targetOrDie({ forInput: true })
  const notes = new Set()
  let steps
  try {
    // Text is taken whole: a ';' in it is text, not a step separator.
    const text = positionals.join(' ')
    steps = verb === 'type' ? [{ op: 'type', text }]
      : verb === 'paste' ? [{ op: 'clip', text }, ...tapSteps(platform() === 'darwin' ? 'meta+v' : 'ctrl+v')]
      : parsePlay(script, target, notes)
  } catch (e) { die(e.message) }
  if (has('--shot')) steps.push({ op: 'wait', ms: 150 }, { op: 'shot', name: 'after' })

  const stamp = Date.now()
  const raw = join(sessionDir(), `raw-${stamp}`)
  const started = mono()
  const r = execOrDie(backend, { window: target.title, desktop: target.desktop, steps, outDir: raw })
  const secs = ((mono() - started) / 1000).toFixed(1)
  if (r.ok) console.log(`${verb}: ${r.stepsDone} step(s) in ${secs}s → [${r.target?.title}] (${backend})`)
  else console.log(`STOPPED after ${r.stepsDone} of ${steps.length} step(s): ${r.error}\n(every key and button it pressed has been released)`)
  for (const n of notes) console.log(`  note: ${n}`)
  for (const w of r.warnings ?? []) console.log(`  warning: ${w}`)
  if (r.shots?.length) {
    const pf = processFrames(r.shots, { outBase: join(sessionDir(), `play-${stamp}`), maxWidth: Number(flag('--max-width', 1280)), region: null, target, result: r })
    printFrames(pf)
  }
  rmSync(raw, { recursive: true, force: true })
  // Close the loop: whatever the game logged in response to the input. Input
  // verbs keep their own cursor, so this one-line summary does not spend the
  // `logs` cursor: a later `logs` still returns everything the action printed.
  const state = readState()
  if (state && alive(state.pid)) {
    const view = { ...state, offsets: laterOffsets(state.inputOffsets, state.offsets) }
    reportLogs(view, { onlyErrors: true, lines: 10, quiet: true })
    state.inputOffsets = view.offsets
    writeState(state)
  }
  if (!r.ok) process.exit(1)
}

// ─────────────────────────────────────────────────────────────────────────────
// poking it — RCON
// ─────────────────────────────────────────────────────────────────────────────

function cmdSend() {
  const state = readState()
  if (!state) die(`No session "${SESSION}".`)
  const text = positionals.join(' ')
  if (!text) die('nothing to send: game.mjs send "<text>"')
  // stdin of a detached child is not reachable from a new process, so this is
  // only meaningful for servers that read a FIFO or for `rcon`. Say so plainly
  // rather than pretending it worked.
  die('send: stdin of a detached process cannot be reached from a new invocation.\n' +
      'Use `rcon` (configure manifest.rcon) for servers, or `key`/`type` for a windowed game.')
}

/** Source RCON over TCP: Minecraft dedicated servers (enable-rcon in server.properties). */
function rconSource(host, port, password, command) {
  return new Promise((res, rej) => {
    const sock = net.connect({ host, port })
    let buf = Buffer.alloc(0)
    let authed = false
    const pack = (id, type, body) => {
      const payload = Buffer.from(body, 'utf8')
      const b = Buffer.alloc(14 + payload.length)
      b.writeInt32LE(10 + payload.length, 0)
      b.writeInt32LE(id, 4)
      b.writeInt32LE(type, 8)
      payload.copy(b, 12)
      return b
    }
    const timer = setTimeout(() => { sock.destroy(); rej(new Error('rcon timeout')) }, 8000)
    sock.on('error', (e) => { clearTimeout(timer); rej(e) })
    sock.on('connect', () => sock.write(pack(1, 3, password)))   // 3 = auth
    sock.on('data', (d) => {
      buf = Buffer.concat([buf, d])
      while (buf.length >= 12) {
        const size = buf.readInt32LE(0)
        if (buf.length < size + 4) break
        const id = buf.readInt32LE(4)
        const body = buf.subarray(12, size + 2).toString('utf8')
        buf = buf.subarray(size + 4)
        if (!authed) {
          if (id === -1) { clearTimeout(timer); sock.destroy(); return rej(new Error('rcon auth failed')) }
          authed = true
          sock.write(pack(2, 2, command))                        // 2 = exec
        } else {
          clearTimeout(timer)
          sock.destroy()
          return res(body)
        }
      }
    })
  })
}

/**
 * FiveM/FXServer rcon: one UDP datagram on the game endpoint,
 * 0xFFFFFFFF "rcon <password> <command>", answered by one datagram
 * "print <output>" (citizen-server-impl RconOutOfBand.h). A wrong password is
 * answered with "print Invalid password."; an unset rcon_password with a
 * message saying so; anything malformed is silently dropped.
 */
function rconUdp(host, port, password, command, timeoutMs = 5000) {
  return new Promise((res, rej) => {
    const sock = dgram.createSocket(net.isIPv6(host) ? 'udp6' : 'udp4')
    const timer = setTimeout(() => {
      sock.close()
      rej(new Error(`no reply from ${host}:${port} within ${timeoutMs / 1000} s. Is the server up, is rcon_password set in server.cfg, and is this the game endpoint port?`))
    }, timeoutMs)
    sock.on('error', (e) => { clearTimeout(timer); sock.close(); rej(e) })
    sock.on('message', (msg) => {
      clearTimeout(timer)
      sock.close()
      let i = 0
      while (i < msg.length && msg[i] === 0xff) i++
      const text = msg.subarray(i).toString('utf8').replace(/^print ?/, '')
      if (/^Invalid password\.?\s*$/.test(text)) return rej(new Error('rcon: invalid password'))
      res(text)
    })
    sock.send(Buffer.concat([Buffer.from([0xff, 0xff, 0xff, 0xff]), Buffer.from(`rcon ${password} ${command}`, 'utf8')]), Number(port), host)
  })
}

async function cmdRcon(explicit) {
  const state = readState()
  const m = existsSync(manifestPath()) ? loadManifest({ required: false }) : null
  const cfg = m?.rcon ?? state?.rcon
  if (!cfg?.password || /\$\{/.test(cfg.password)) die('No rcon password. Add {"rcon":{"host","port","password"}} to the manifest (password via vars or the environment).')
  const command = explicit ?? positionals.join(' ')
  if (!command) die('game.mjs rcon "<command>"')
  try {
    const host = cfg.host ?? '127.0.0.1'
    const out = cfg.protocol === 'udp'
      ? await rconUdp(host, Number(cfg.port ?? 30120), cfg.password, command)
      : await rconSource(host, Number(cfg.port), cfg.password, command)
    console.log(out.trim() || '(empty response)')
  } catch (e) {
    die(`rcon failed: ${e.message}`)
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// testing it — the engine's own test runner, summarised
// ─────────────────────────────────────────────────────────────────────────────

const xmlAttr = (tag, name) => (tag.match(new RegExp(`\\b${name}="([^"]*)"`)) ?? [])[1]
const xmlText = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').trim()

/** NUnit 3 (Unity) or JUnit (Godot GUT/gdUnit, most others) → counts and failures. */
function summarizeTestXml(xml) {
  const failures = []
  const run = xml.match(/<test-run\b[^>]*>/)
  if (run) {
    for (const m of xml.matchAll(/<test-case\b([^>]*)>([\s\S]*?)<\/test-case>/g)) {
      if (xmlAttr(m[1], 'result') !== 'Failed') continue
      const msg = (m[2].match(/<message>([\s\S]*?)<\/message>/) ?? [])[1] ?? ''
      const stack = (m[2].match(/<stack-trace>([\s\S]*?)<\/stack-trace>/) ?? [])[1] ?? ''
      failures.push({ name: xmlAttr(m[1], 'fullname') ?? xmlAttr(m[1], 'name'), message: xmlText(msg), stack: xmlText(stack) })
    }
    const n = (k) => Number(xmlAttr(run[0], k) ?? 0)
    return { format: 'nunit', total: n('total'), passed: n('passed'), failed: n('failed'), skipped: n('skipped'), failures }
  }
  let total = 0, failed = 0, skipped = 0
  for (const m of xml.matchAll(/<testcase\b([^>]*?)(\/>|>([\s\S]*?)<\/testcase>)/g)) {
    total++
    const body = m[3] ?? ''
    if (/<skipped\b/.test(body)) { skipped++; continue }
    const f = body.match(/<(failure|error)\b([^>]*)>?([\s\S]*?)(<\/(failure|error)>|$)/)
    if (f) {
      failed++
      failures.push({ name: [xmlAttr(m[1], 'classname'), xmlAttr(m[1], 'name')].filter(Boolean).join('.'), message: xmlText(xmlAttr(f[2], 'message') ?? ''), stack: xmlText(f[3] ?? '') })
    }
  }
  if (!total) return null
  return { format: 'junit', total, passed: total - failed - skipped, failed, skipped, failures }
}

async function cmdTest() {
  const m = loadManifest()
  if (!m.test?.cmd) die(`manifest has no "test" block. Add {"test":{"cmd","args","results"}} (see engines.md; the unity preset has one).`)
  if (m._missingVars.length) die(`Manifest has unset variables: ${m._missingVars.join(', ')}`)
  const cwd = resolve(WORKSPACE, m.test.cwd ?? '.')
  const results = m.test.results ? resolve(WORKSPACE, m.test.results) : null
  if (results) rmSync(results, { force: true })
  const started = mono()
  const r = runSync(m.test.cmd, m.test.args ?? [], cwd, 'test', Number(flag('--timeout', 1800)) * 1000)
  console.log(`test run: exit ${r.code} after ${((mono() - started) / 1000).toFixed(0)}s: ${commandLine(m.test.cmd, m.test.args ?? [])}`)
  const xml = results ? safeRead(results) : ''
  const sum = xml ? summarizeTestXml(xml) : null
  const index = indexWorkspace(m.sourceRoots)
  if (sum) {
    console.log(`${sum.failed ? 'FAILED' : 'passed'}: ${sum.passed}/${sum.total} passed, ${sum.failed} failed, ${sum.skipped} skipped (${sum.format}, ${relative(WORKSPACE, results)})`)
    for (const f of sum.failures.slice(0, 15)) {
      console.log(`\n  ✗ ${f.name}\n    ${f.message.split('\n').join('\n    ')}`)
      const refs = mapRefs(f.stack, index)
      if (refs.length) console.log(`    → workspace: ${refs.join(', ')}`)
    }
    if (sum.failures.length > 15) console.log(`\n  … ${sum.failures.length - 15} more failure(s)`)
  } else {
    console.log(results ? `no results file at ${results}: the run did not get as far as testing` : 'no "results" path in the manifest, so only the log is summarised')
  }
  // Compile errors stop a test run before any test executes: they are in the log.
  const logText = (m.test.log ? safeRead(resolve(WORKSPACE, m.test.log)) : '') + '\n' + r.out
  const errs = dedupeEvents(groupEvents(logText.split('\n')).filter((e) => e.kind === 'error'))
  if (errs.length && (!sum || sum.failed || r.code !== 0)) printErrors(errs, m.sourceRoots ?? ['.'])
  if (!sum && !errs.length) console.log(tailText(r.out.split('\n').map(clean).join('\n'), 30))
  if (r.code !== 0 || !sum || sum.failed) process.exit(1)
}

const sleepAsync = (ms) => new Promise((r) => setTimeout(r, ms))

function sleep(ms) {
  // Synchronous by design: every command here is a short-lived CLI run and the
  // control flow reads far better without threading async through the launcher.
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
}

async function cmdDoctor() {
  const m = loadManifest()
  const ok = []
  const bad = []
  const note = (good, msg) => (good ? ok : bad).push(msg)

  if (m._missingVars.length) bad.push(`unset variables: ${m._missingVars.join(', ')} — set under "vars" or in the environment`)
  else ok.push('all ${VARS} resolve')

  if (m.build?.cmd) note(existsSync(resolve(WORKSPACE, m.build.cwd ?? '.')), `build.cwd ${m.build.cwd ?? '.'}`)

  if (m.launch?.cmd) {
    // A launch command is either a path to a binary or a name on PATH; both are
    // worth checking, because "command not found" arrives *after* a build.
    const c = m.launch.cmd
    const isPath = c.includes('/') || c.includes('\\')
    const found = isPath ? existsSync(resolve(WORKSPACE, m.launch.cwd ?? '.', c)) : !!whichBin(c.split(' ')[0])
    note(found, `launch.cmd ${c}${found ? '' : isPath ? ' — no such file' : ' — not on PATH'}`)
  } else bad.push('no launch.cmd')

  for (const rule of m.install ?? []) {
    const to = resolve(WORKSPACE, rule.to)
    const parent = dirname(to)
    note(existsSync(parent), `install target parent ${parent}${existsSync(parent) ? '' : ' — does not exist'}`)
    if (!rule.from.includes('*')) note(existsSync(resolve(WORKSPACE, rule.from)), `install source ${rule.from}`)
  }

  for (const p of m.log?.paths ?? []) {
    const abs = resolve(WORKSPACE, p)
    const hits = expandGlob(abs)
    // Absence is not failure: most of these are written by the game at runtime.
    if (hits.length) ok.push(`log ${p} → ${hits[0]}`)
    else note(existsSync(dirname(abs)), `log ${p} — not present yet${existsSync(dirname(abs)) ? ' (its directory exists, fine before first run)' : ', and its directory is missing'}`)
  }

  for (const r of m.sourceRoots ?? []) note(existsSync(resolve(WORKSPACE, r)), `sourceRoot ${r}`)

  if (m.rcon?.protocol === 'udp') {
    // UDP has no connection to probe, and FXServer silently drops a packet
    // with no command. Only a real command proves it.
    ok.push(`rcon udp ${m.rcon.host ?? '127.0.0.1'}:${m.rcon.port ?? 30120} — not probed (UDP); \`rcon status\` once the server is up proves it`)
  } else if (m.rcon?.port) {
    const reachable = await new Promise((res) => {
      const sock = net.connect({ host: m.rcon.host ?? '127.0.0.1', port: Number(m.rcon.port) })
      const done = (v) => { sock.destroy(); res(v) }
      sock.setTimeout(1500)
      sock.on('connect', () => done(true))
      sock.on('error', () => done(false))
      sock.on('timeout', () => done(false))
    })
    note(reachable, `rcon ${m.rcon.host ?? '127.0.0.1'}:${m.rcon.port}${reachable ? '' : ' — not listening (start the server first, or check the port)'}`)
  }

  // Looking and playing: which desktop backend this machine would use.
  try {
    const backend = pickBackend(flag('--backend'))
    const need = backend === 'x11' ? ['xdotool'] : backend === 'mac' ? ['osascript', 'screencapture'] : []
    for (const b of need) note(!!(process.env.CODEGPT_GAME_XDOTOOL && b === 'xdotool') || !!whichBin(b), `${backend}: ${b}${whichBin(b) ? '' : ' — not installed (needed for shot/key/play)'}`)
    if (backend === 'x11') note(!!(whichBin('import') || whichBin('ffmpeg')), `x11 capture: ${whichBin('import') ? 'import' : whichBin('ffmpeg') ? 'ffmpeg x11grab' : 'none — install imagemagick or ffmpeg'}`)
    if (backend === 'win' && has('--compile')) {
      const t = winSelfTest()
      note(t.ok, `win helper ${t.hash}: ${t.ok ? 'compiled and loaded' : t.detail}`)
    } else if (backend === 'win') ok.push('win: input/capture helper compiles on first use (`doctor --compile` to check now; sends no input)')
    if (m.window) ok.push(`window: [${m.window}]${/\$\{/.test(m.window) ? ' — unresolved variable' : ''}`)
    else ok.push('window: none set — shot captures the whole screen, and input needs --window')
  } catch (e) { bad.push(`desktop backend: ${e.message}`) }

  for (const line of ok) console.log(`  ok    ${line}`)
  for (const line of bad) console.log(`  FAIL  ${line}`)
  console.log(bad.length ? `\n${bad.length} problem(s) — fix these before \`run\`` : '\nmanifest looks runnable')
  if (bad.length) process.exit(1)
}

function cmdHelp() {
  console.log(`game-development — run a game, read its log, look at it, play it.

  detect                     what kind of project is this?
  init [--preset <name>]     write ${MANIFEST_NAME}
  doctor [--compile]         check the manifest and the desktop tools on this machine
  run [--restart] [--no-build] [--timeout s] [--settle s] [--all]
                             build → install → launch → wait for ready → report
                             (a banner-only ready, e.g. Godot's, waits --settle
                             seconds, default 3, and does not claim the scene)
  logs [--errors] [--all] [--grep re] [--lines n] [--reset]
                             NEW log output since last call, errors grouped and
                             mapped to workspace files (--reset: since launch)
  logs --wait "<regex>" [--timeout s]
                             block until that line appears (use after reload)
  scan <file>                errors + workspace refs in any log file
  test                       run the manifest's test block, summarise the results
  install | reload           the manifest's copy step | its rcon reload command
  rcon "<cmd>"               Source RCON (Minecraft) or UDP (FiveM: "protocol":"udp")
  status | stop              all sessions | end this one

Looking (then READ the png):
  windows                    visible windows; the starred one is what --window picks
  shot [--window t] [--region x,y,w,h] [--frames n --interval ms] [--max-width px]
                             one frame, a zoomed region, or a burst with a contact
                             sheet and how much changed between frames

Playing (one target window, focus-checked before every step, keys always released):
  key esc | key ctrl+s | key down down return
  hold w 800 | hold w+d 500  hold keys together for N ms
  type "<text>" | paste "<text>"
  click x y [--button right] [--double] | move x y | drag x1 y1 x2 y2
  scroll n [x y] | look dx dy
  play "hold w 800; shot 3 every 150; key space; shot"   (or --file steps.txt)
  Coordinates are pixels in the last frame of that window (--norm: 0-1000).
  Add --shot to take a frame right after.
  --desktop (no window, screen coordinates) is refused unless the command starts
  with CODEGPT_GAME_DESKTOP=1. Ask the user first; never export it.

Common flags: --session <id> (default "default"), --dir <workspace>, --manifest <path>,
  --window <title part>, --backend x11|win|mac
Presets: ${Object.keys(PRESETS).join(', ')}
Per-engine recipes: see engines.md beside this script.`)
}

const COMMANDS = {
  detect: cmdDetect, init: cmdInit, run: cmdRun, logs: cmdLogs, log: cmdLogs, doctor: cmdDoctor,
  status: cmdStatus, stop: cmdStop, shot: cmdShot, screenshot: cmdShot, windows: cmdWindows,
  scan: cmdScan, test: cmdTest, send: cmdSend, rcon: cmdRcon, help: cmdHelp,
  key: cmdInput, type: cmdInput, paste: cmdInput, hold: cmdInput, click: cmdInput, move: cmdInput,
  drag: cmdInput, scroll: cmdInput, look: cmdInput, play: cmdInput,
  focus: cmdFocus,
  install: () => { const m = loadManifest(); const r = doInstall(m); console.log(r.copied.length ? `installed: ${r.copied.join(', ')}` : 'nothing to install') },
  reload: async () => {
    const m = loadManifest()
    if (!m.reload) die('manifest has no "reload" command')
    await cmdRcon(m.reload)
  },
}

function cmdFocus() {
  const backend = backendOrDie()
  const target = targetOrDie({ forInput: true })
  const r = execOrDie(backend, { window: target.title, desktop: target.desktop, steps: [{ op: 'focus' }], outDir: join(sessionDir(), 'raw-focus') })
  rmSync(join(sessionDir(), 'raw-focus'), { recursive: true, force: true })
  console.log(r.ok ? `focused [${r.target?.title}]` : `could not focus: ${r.error}`)
  if (!r.ok) process.exit(1)
}

const handler = COMMANDS[cmd] ?? (() => die(`Unknown command "${cmd}". Try: ${Object.keys(COMMANDS).join(', ')}`))
await handler()
