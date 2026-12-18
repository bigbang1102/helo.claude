/**
 * desktop.mjs: find a window, look at it, and drive it with keys and the mouse.
 *
 * One interface, three backends:
 *   x11  xdotool for input and windows; ImageMagick `import` or ffmpeg x11grab for frames
 *   win  a small C# helper (compiled once, cached in %TEMP%), run by powershell.
 *        Used on Windows and from WSL, where the game normally runs on the host.
 *   mac  JXA (CoreGraphics events) plus `screencapture`. NOT verified on a real Mac.
 *
 * Every action is a PROGRAM: a list of steps run by one backend process. That
 * is what makes "hold W for 800 ms and take four frames while it is held"
 * possible. Separate processes per step would make the timing meaningless, and
 * a held key would outlive the process that pressed it.
 *
 * Safety rules, enforced here rather than left to the caller:
 *   - Input goes to ONE target window. Before every input step the backend
 *     checks that the target still has focus; if not, it stops and sends
 *     nothing more. Clicks must land inside the target, and on Windows the
 *     point must not be covered by another window.
 *   - Keys and mouse buttons pressed by a program are released when it ends,
 *     on every exit path. There is no "press and leave it down" verb.
 *   - Input with no target window (the whole desktop) is refused unless the
 *     user has turned it on with CODEGPT_GAME_DESKTOP=1 (see SKILL.md).
 *   - The backend is chosen explicitly when CODEGPT_GAME_BACKEND or --backend
 *     says so, and an explicit choice never falls back to another one. Tests
 *     use that to stay off the developer's real desktop.
 */
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { platform } from 'node:os'
import { join } from 'node:path'

export class DesktopError extends Error {}

export const isWSL = () =>
  platform() === 'linux' &&
  (() => { try { return /microsoft/i.test(readFileSync('/proc/version', 'utf8')) } catch { return false } })()

export function pickBackend(requested) {
  const want = String(requested || process.env.CODEGPT_GAME_BACKEND || '').toLowerCase()
  if (want) {
    if (!['x11', 'win', 'mac'].includes(want)) throw new DesktopError(`unknown backend "${want}" (use x11, win or mac)`)
    if (want === 'win' && platform() !== 'win32' && !isWSL()) throw new DesktopError('backend "win" needs Windows or WSL')
    if (want === 'mac' && platform() !== 'darwin') throw new DesktopError('backend "mac" needs macOS')
    return want
  }
  if (platform() === 'win32') return 'win'
  if (platform() === 'darwin') return 'mac'
  // WSL: games launched from here are usually Windows executables, and even a
  // WSLg window is a Windows window on the host. Pass --backend x11 to drive
  // an X server instead (WSLg's :0, or an Xvfb).
  if (isWSL()) return 'win'
  return 'x11'
}

/** spawnSync with a deadline, always. A hung helper must not hang the agent. */
function run(bin, args, { timeout = 8000, input } = {}) {
  if (process.env.CODEGPT_GAME_FORBID_HOST === '1' && /powershell|osascript|screencapture/i.test(bin)) {
    throw new DesktopError(`refusing to run ${bin}: CODEGPT_GAME_FORBID_HOST=1`)
  }
  const r = spawnSync(bin, args, { encoding: 'utf8', timeout, input, maxBuffer: 16 * 1024 * 1024 })
  if (r.error && r.error.code === 'ETIMEDOUT') return { status: null, stdout: r.stdout ?? '', stderr: `timed out after ${timeout} ms`, timedOut: true }
  if (r.error) return { status: null, stdout: '', stderr: r.error.message }
  return r
}

export function which(bin) {
  const r = spawnSync(platform() === 'win32' ? 'where' : 'which', [bin], { encoding: 'utf8', timeout: 5000 })
  return r.status === 0 ? (r.stdout || '').trim().split('\n')[0] : null
}

// ─────────────────────────────────────────────────────────────────────────────
// keys: one name table, three code spaces
// ─────────────────────────────────────────────────────────────────────────────

// name → [X11 keysym, Windows virtual-key, extended?, macOS key code]
const KEY_TABLE = {
  escape: ['Escape', 0x1b, 0, 53], return: ['Return', 0x0d, 0, 36], tab: ['Tab', 0x09, 0, 48],
  space: ['space', 0x20, 0, 49], backspace: ['BackSpace', 0x08, 0, 51], delete: ['Delete', 0x2e, 1, 117],
  insert: ['Insert', 0x2d, 1, 114], home: ['Home', 0x24, 1, 115], end: ['End', 0x23, 1, 119],
  pageup: ['Prior', 0x21, 1, 116], pagedown: ['Next', 0x22, 1, 121],
  up: ['Up', 0x26, 1, 126], down: ['Down', 0x28, 1, 125], left: ['Left', 0x25, 1, 123], right: ['Right', 0x27, 1, 124],
  shift: ['Shift_L', 0xa0, 0, 56], ctrl: ['Control_L', 0xa2, 0, 59], alt: ['Alt_L', 0xa4, 0, 58],
  meta: ['Super_L', 0x5b, 1, 55], capslock: ['Caps_Lock', 0x14, 0, 57],
  minus: ['minus', 0xbd, 0, 27], equal: ['equal', 0xbb, 0, 24], comma: ['comma', 0xbc, 0, 43],
  period: ['period', 0xbe, 0, 47], slash: ['slash', 0xbf, 0, 44], semicolon: ['semicolon', 0xba, 0, 41],
  quote: ['apostrophe', 0xde, 0, 39], bracketleft: ['bracketleft', 0xdb, 0, 33],
  bracketright: ['bracketright', 0xdd, 0, 30], backslash: ['backslash', 0xdc, 0, 42], grave: ['grave', 0xc0, 0, 50],
}
const MAC_LETTERS = { a: 0, s: 1, d: 2, f: 3, h: 4, g: 5, z: 6, x: 7, c: 8, v: 9, b: 11, q: 12, w: 13, e: 14, r: 15,
  y: 16, t: 17, o: 31, u: 32, i: 34, p: 35, l: 37, j: 38, k: 40, n: 45, m: 46 }
const MAC_DIGITS = { 1: 18, 2: 19, 3: 20, 4: 21, 6: 22, 5: 23, 9: 25, 7: 26, 8: 28, 0: 29 }
const MAC_F = [122, 120, 99, 118, 96, 97, 98, 100, 101, 109, 103, 111]
for (const ch of 'abcdefghijklmnopqrstuvwxyz') KEY_TABLE[ch] = [ch, ch.toUpperCase().charCodeAt(0), 0, MAC_LETTERS[ch]]
for (const d of '0123456789') KEY_TABLE[d] = [d, d.charCodeAt(0), 0, MAC_DIGITS[d]]
for (let i = 1; i <= 12; i++) KEY_TABLE[`f${i}`] = [`F${i}`, 0x6f + i, 0, MAC_F[i - 1]]

const KEY_ALIASES = {
  esc: 'escape', enter: 'return', ret: 'return', spacebar: 'space', ' ': 'space', bksp: 'backspace', del: 'delete',
  ins: 'insert', pgup: 'pageup', pgdn: 'pagedown', prior: 'pageup', next: 'pagedown',
  arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right',
  control: 'ctrl', ctl: 'ctrl', lctrl: 'ctrl', lshift: 'shift', option: 'alt', opt: 'alt', lalt: 'alt',
  cmd: 'meta', command: 'meta', super: 'meta', win: 'meta', windows: 'meta',
  '-': 'minus', '=': 'equal', ',': 'comma', '.': 'period', '/': 'slash', ';': 'semicolon', "'": 'quote',
  '[': 'bracketleft', ']': 'bracketright', '\\': 'backslash', '`': 'grave', apostrophe: 'quote',
}

/** "Ctrl+Shift+S" → ['ctrl','shift','s']. Throws on a name it does not know. */
export function parseChord(chord) {
  const parts = String(chord).split('+').map((p) => p.trim()).filter(Boolean)
  if (!parts.length) throw new DesktopError(`empty key "${chord}"`)
  return parts.map((p) => {
    const lower = p.length === 1 ? p.toLowerCase() : p.toLowerCase().replace(/[\s_-]/g, '')
    const name = KEY_ALIASES[lower] ?? lower
    if (!KEY_TABLE[name]) throw new DesktopError(`unknown key "${p}". Known: letters, digits, F1-F12, ${Object.keys(KEY_TABLE).filter((k) => k.length > 2 && !/^f\d/.test(k)).join(', ')}`)
    return name
  })
}
export const keyCodes = (name) => {
  const [x11, vk, ext, mac] = KEY_TABLE[name]
  return { x11, vk, ext: !!ext, mac }
}

// ─────────────────────────────────────────────────────────────────────────────
// the program a backend runs
//
// Steps (coordinates are in the TARGET's input units, relative to its top-left;
// for a desktop target, relative to the virtual screen):
//   {op:'down'|'up', key}        {op:'type', text}        {op:'wait', ms}
//   {op:'move', x, y}            {op:'rel', dx, dy}       {op:'wheel', n}
//   {op:'bdown'|'bup', button}   {op:'shot', name}        {op:'clip', text}
// ─────────────────────────────────────────────────────────────────────────────

const MAX_WAIT_MS = 15000

/**
 * Run a program against a target window (or the desktop).
 * @returns {{ok:boolean, target?:object, shots:object[], warnings:string[], error?:string, stepsDone:number}}
 */
export function runProgram(backend, { window: title, desktop = false, steps, outDir, deadlineMs = 60000, focus = true }) {
  if (!title && !desktop) throw new DesktopError('no target window')
  mkdirSync(outDir, { recursive: true })
  if (backend === 'x11') return runX11({ title, desktop, steps, outDir, deadlineMs, focus })
  if (backend === 'win') return runWin({ title, desktop, steps, outDir, deadlineMs, focus })
  if (backend === 'mac') return runMac({ title, desktop, steps, outDir, deadlineMs, focus })
  throw new DesktopError(`no backend ${backend}`)
}

export function listWindows(backend) {
  if (backend === 'x11') return x11Windows().map(({ id, title, x, y, w, h, focused }) => ({ id, title, x, y, w, h, focused }))
  if (backend === 'win') return winWindows()
  if (backend === 'mac') return macWindows()
  throw new DesktopError(`no backend ${backend}`)
}

/** Largest visible window whose title contains `needle`, case-insensitive. */
export function chooseWindow(list, needle) {
  const n = String(needle ?? '').trim().toLowerCase()
  const hits = list.filter((w) => n && w.title.toLowerCase().includes(n) && w.w > 0 && w.h > 0)
  hits.sort((a, b) => b.w * b.h - a.w * a.h)
  return { best: hits[0] ?? null, hits, others: list.filter((w) => !hits.includes(w)).map((w) => w.title).filter(Boolean) }
}

// ─────────────────────────────────────────────────────────────────────────────
// x11
// ─────────────────────────────────────────────────────────────────────────────

function xdo() {
  if (!process.env.DISPLAY) throw new DesktopError('backend x11: DISPLAY is not set')
  const bin = process.env.CODEGPT_GAME_XDOTOOL || which('xdotool')
  if (!bin) throw new DesktopError('backend x11 needs xdotool (apt install xdotool)')
  return (...args) => {
    const r = run(bin, args.map(String), { timeout: 5000 })
    return { ok: r.status === 0, out: (r.stdout || '').trim(), err: (r.stderr || '').trim() }
  }
}

function x11Windows() {
  const x = xdo()
  const ids = x('search', '--onlyvisible', '--name', '.').out.split('\n').filter(Boolean).slice(0, 300)
  const focusedId = x('getwindowfocus').out
  const out = []
  for (const id of ids) {
    const title = x('getwindowname', id).out
    if (!title) continue
    const g = Object.fromEntries(x('getwindowgeometry', '--shell', id).out.split('\n').map((l) => l.split('=')))
    out.push({ id, title, x: Number(g.X ?? 0), y: Number(g.Y ?? 0), w: Number(g.WIDTH ?? 0), h: Number(g.HEIGHT ?? 0), focused: id === focusedId })
  }
  return out
}

function x11Screen(x) {
  const [w, h] = x('getdisplaygeometry').out.split(/\s+/).map(Number)
  return { x: 0, y: 0, w: w || 0, h: h || 0 }
}

function x11Capture(rect, path, windowId) {
  rmSync(path, { force: true })
  const imp = which('import')
  if (imp && windowId) {
    const r = run(imp, ['-window', String(windowId), path], { timeout: 15000 })
    if (r.status === 0 && existsSync(path) && statSync(path).size > 0) return 'import'
  }
  const ff = which('ffmpeg')
  if (ff) {
    // x11grab wants even sizes for some pixel formats; PNG does not care, but
    // clamp to the screen so a window hanging off an edge still captures.
    const r = run(ff, ['-loglevel', 'error', '-f', 'x11grab', '-draw_mouse', '0', '-video_size', `${rect.w}x${rect.h}`,
      '-i', `${process.env.DISPLAY}+${rect.x},${rect.y}`, '-frames:v', '1', '-y', path], { timeout: 15000 })
    if (r.status === 0 && existsSync(path) && statSync(path).size > 0) return 'ffmpeg x11grab'
    throw new DesktopError(`ffmpeg x11grab failed: ${(r.stderr || '').trim().slice(0, 300)}`)
  }
  throw new DesktopError('no X11 capture tool: install imagemagick (import) or ffmpeg')
}

function runX11({ title, desktop, steps, outDir, deadlineMs, focus }) {
  const x = xdo()
  const started = performance.now()
  const warnings = []
  const shots = []
  let target
  if (desktop) target = { id: null, title: '(desktop)', ...x11Screen(x) }
  else {
    const list = x11Windows()
    const { best, others } = chooseWindow(list, title)
    if (!best) return { ok: false, error: `no visible window title containing [${title}]. Others: ${others.slice(0, 20).join(' | ')}`, shots, warnings, stepsDone: 0 }
    target = best
    target.others = list.filter((w) => w.id !== best.id)
  }
  const screen = x11Screen(x)
  const needsInput = steps.some((s) => !['shot', 'wait'].includes(s.op))
  const focused = () => desktop || x('getwindowfocus').out === target.id
  if (!desktop && needsInput && focus) {
    // windowactivate needs a window manager (_NET_ACTIVE_WINDOW); a bare X
    // server (Xvfb, some kiosks) only honours windowfocus. Try both.
    x('windowraise', target.id)
    if (!x('windowactivate', '--sync', target.id).ok) x('windowfocus', '--sync', target.id)
    if (!focused()) x('windowfocus', '--sync', target.id)
    if (!focused()) return { ok: false, error: `could not focus [${target.title}]; no input was sent`, target, shots, warnings, stepsDone: 0 }
  }

  const held = new Set()
  const buttons = new Set()
  const release = () => {
    for (const k of [...held].reverse()) x('keyup', keyCodes(k).x11)
    for (const b of buttons) x('mouseup', b)
    held.clear(); buttons.clear()
  }
  const onSignal = () => { release(); process.exit(130) }
  process.once('SIGINT', onSignal); process.once('SIGTERM', onSignal)
  let done = 0
  try {
    for (const s of steps) {
      if (performance.now() - started > deadlineMs) throw new DesktopError(`program deadline (${deadlineMs} ms) passed`)
      const isInput = !['shot', 'wait', 'clip'].includes(s.op)
      if (isInput && !focused()) {
        const now = x('getwindowfocus').out
        const who = x('getwindowname', now).out
        throw new DesktopError(`focus moved to [${who || now}] before step ${done + 1}; stopped without sending it`)
      }
      switch (s.op) {
        case 'focus': break   // the focus check above is the whole step
        case 'down': x('keydown', keyCodes(s.key).x11); held.add(s.key); break
        case 'up': x('keyup', keyCodes(s.key).x11); held.delete(s.key); break
        case 'type': x('type', '--delay', '12', '--', s.text); break
        case 'wait': sleep(Math.min(MAX_WAIT_MS, s.ms)); break
        case 'move': {
          const sx = target.x + Math.round(s.x), sy = target.y + Math.round(s.y)
          if (!desktop && (s.x < 0 || s.y < 0 || s.x >= target.w || s.y >= target.h)) {
            throw new DesktopError(`point (${Math.round(s.x)},${Math.round(s.y)}) is outside [${target.title}] (${target.w}x${target.h}); not moved`)
          }
          x('mousemove', sx, sy)
          if (!desktop) {
            // Moving the pointer is harmless; pressing a button on some other
            // window is not. Check what is under the pointer before any click.
            const under = (x('getmouselocation', '--shell').out.match(/WINDOW=(\d+)/) ?? [])[1]
            const other = (target.others ?? []).find((o) => o.id === under)
            if (other) throw new DesktopError(`point (${Math.round(s.x)},${Math.round(s.y)}) is covered by [${other.title}]; nothing was clicked`)
          }
          break
        }
        case 'rel': x('mousemove_relative', '--', Math.round(s.dx), Math.round(s.dy)); break
        case 'bdown': x('mousedown', s.button); buttons.add(s.button); break
        case 'bup': x('mouseup', s.button); buttons.delete(s.button); break
        case 'wheel': {
          const n = Math.round(s.n)
          if (n) x('click', '--repeat', Math.abs(n), '--delay', '30', n > 0 ? 5 : 4)
          break
        }
        case 'clip': {
          const xc = which('xclip'), xs = which('xsel')
          const r = xc ? run(xc, ['-selection', 'clipboard'], { input: s.text, timeout: 3000 })
            : xs ? run(xs, ['--clipboard', '--input'], { input: s.text, timeout: 3000 }) : null
          if (!r || r.status !== 0) throw new DesktopError('clipboard needs xclip or xsel')
          break
        }
        case 'shot': {
          // Re-read the geometry: the window may have moved or resized.
          let rect = target
          if (!desktop) {
            const g = Object.fromEntries(x('getwindowgeometry', '--shell', target.id).out.split('\n').map((l) => l.split('=')))
            rect = { x: Number(g.X ?? target.x), y: Number(g.Y ?? target.y), w: Number(g.WIDTH ?? target.w), h: Number(g.HEIGHT ?? target.h) }
          }
          const clip = clampRect(rect, screen)
          if (!clip) throw new DesktopError('window is entirely off screen')
          const path = join(outDir, `${s.name}.png`)
          const method = x11Capture(clip, path, desktop ? null : target.id)
          shots.push({ path, method, rect: { x: clip.x - target.x, y: clip.y - target.y, w: clip.w, h: clip.h } })
          break
        }
        default: throw new DesktopError(`unknown step ${s.op}`)
      }
      done++
    }
    return { ok: true, target: pub(target), shots, warnings, stepsDone: done }
  } catch (e) {
    return { ok: false, error: e.message, target: pub(target), shots, warnings, stepsDone: done }
  } finally {
    release()
    process.removeListener('SIGINT', onSignal); process.removeListener('SIGTERM', onSignal)
  }
}

const pub = (t) => t && { title: t.title, x: t.x, y: t.y, w: t.w, h: t.h }

function clampRect(r, s) {
  const x0 = Math.max(r.x, s.x), y0 = Math.max(r.y, s.y)
  const x1 = Math.min(r.x + r.w, s.x + s.w), y1 = Math.min(r.y + r.h, s.y + s.h)
  return x1 > x0 && y1 > y0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null
}

function sleep(ms) { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms)) }

// ─────────────────────────────────────────────────────────────────────────────
// windows (and WSL → host)
// ─────────────────────────────────────────────────────────────────────────────

// C# 5 (Windows PowerShell 5.1 compiles with the .NET Framework compiler): no
// string interpolation, no ?. , no out var. Input is SendInput with SCAN codes,
// because games reading raw input or DirectInput ignore virtual-key-only
// events (which is all SendKeys produces). The capture half is the field-proven
// GameShot logic: PrintWindow first (no focus steal), then focus + copy of the
// DWM frame rect; 24-bit bitmaps so the blank check is not fooled by alpha.
const WIN_CS = String.raw`
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;

public static class GameDesk
{
  public delegate bool EnumProc(IntPtr h, IntPtr lp);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
  [StructLayout(LayoutKind.Sequential)] public struct POINT { public int X; public int Y; }
  [StructLayout(LayoutKind.Sequential)] public struct MOUSEINPUT { public int dx; public int dy; public uint mouseData; public uint dwFlags; public uint time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Sequential)] public struct KEYBDINPUT { public ushort wVk; public ushort wScan; public uint dwFlags; public uint time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Explicit)] public struct INPUTUNION { [FieldOffset(0)] public MOUSEINPUT mi; [FieldOffset(0)] public KEYBDINPUT ki; }
  [StructLayout(LayoutKind.Sequential)] public struct INPUT { public uint type; public INPUTUNION u; }

  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc cb, IntPtr lp);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder sb, int max);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] static extern bool ShowWindow(IntPtr h, int cmd);
  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int cx, int cy, uint flags);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, IntPtr pid);
  [DllImport("user32.dll")] static extern bool AttachThreadInput(uint a, uint b, bool attach);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern bool PrintWindow(IntPtr h, IntPtr hdc, uint flags);
  [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] static extern uint GetDpiForWindow(IntPtr h);
  [DllImport("user32.dll")] static extern IntPtr MonitorFromWindow(IntPtr h, uint flags);
  [DllImport("shcore.dll")] static extern int GetDpiForMonitor(IntPtr mon, int type, out uint dpiX, out uint dpiY);
  [DllImport("user32.dll")] static extern uint SendInput(uint n, INPUT[] inputs, int size);
  [DllImport("user32.dll")] static extern uint MapVirtualKey(uint code, uint mapType);
  [DllImport("user32.dll")] static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] static extern IntPtr WindowFromPoint(POINT p);
  [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr h, uint flags);
  [DllImport("user32.dll")] static extern int GetSystemMetrics(int i);
  [DllImport("kernel32.dll")] static extern uint GetCurrentThreadId();
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr h, int attr, out RECT pv, int cb);

  static IntPtr target = IntPtr.Zero;
  static string targetTitle = "";
  static bool desktop = false;
  static List<ushort[]> heldKeys = new List<ushort[]>();
  static List<int> heldButtons = new List<int>();

  // One line per record, tab-separated. Each field is cleaned on its own: a tab
  // inside a title or message must not shift the fields after it.
  static string Clean(object v) { return (v == null ? "" : v.ToString()).Replace("\t", " ").Replace("\r", " ").Replace("\n", " "); }
  static void Out(string kind, params object[] fields) {
    StringBuilder sb = new StringBuilder(kind);
    foreach (object f in fields) { sb.Append('\t'); sb.Append(Clean(f)); }
    Console.Out.WriteLine(sb.ToString());
  }

  static string TitleOf(IntPtr h) { StringBuilder sb = new StringBuilder(512); GetWindowText(h, sb, 512); return sb.ToString(); }

  static RECT Frame(IntPtr h)
  {
    RECT r;
    if (DwmGetWindowAttribute(h, 9, out r, Marshal.SizeOf(typeof(RECT))) != 0) GetWindowRect(h, out r);
    return r;
  }

  static RECT VirtualScreen()
  {
    RECT r; r.Left = GetSystemMetrics(76); r.Top = GetSystemMetrics(77);
    r.Right = r.Left + GetSystemMetrics(78); r.Bottom = r.Top + GetSystemMetrics(79);
    return r;
  }

  static List<IntPtr> Visible()
  {
    List<IntPtr> list = new List<IntPtr>();
    EnumWindows(delegate(IntPtr h, IntPtr lp) { if (IsWindowVisible(h) && TitleOf(h).Length > 0) list.Add(h); return true; }, IntPtr.Zero);
    return list;
  }

  static void ListWindows()
  {
    IntPtr fg = GetAncestor(GetForegroundWindow(), 2);
    foreach (IntPtr h in Visible())
    {
      RECT r = Frame(h);
      if (r.Right - r.Left <= 0 || r.Bottom - r.Top <= 0) continue;
      Console.Out.WriteLine("w\t" + h.ToInt64() + "\t" + (h == fg ? "1" : "0") + "\t" + r.Left + "\t" + r.Top + "\t" + (r.Right - r.Left) + "\t" + (r.Bottom - r.Top) + "\t" + TitleOf(h).Replace("\t", " "));
    }
  }

  static string FindTarget(string needle)
  {
    string n = (needle ?? "").Trim().ToLower();
    long bestArea = -1;
    StringBuilder others = new StringBuilder();
    foreach (IntPtr h in Visible())
    {
      string t = TitleOf(h);
      RECT r = Frame(h);
      long area = ((long)(r.Right - r.Left)) * ((long)(r.Bottom - r.Top));
      if (n.Length > 0 && t.ToLower().Contains(n) && area > 0)
      {
        if (area > bestArea) { bestArea = area; target = h; targetTitle = t; }
      }
      else if (others.Length < 600) { others.Append(t); others.Append(" | "); }
    }
    if (target == IntPtr.Zero) return "no visible window title containing [" + needle + "]. Others: " + others.ToString();
    return null;
  }

  static bool Focused() { return desktop || GetAncestor(GetForegroundWindow(), 2) == target; }

  static bool Focus()
  {
    if (IsIconic(target)) { ShowWindow(target, 9); Thread.Sleep(300); }
    uint me = GetCurrentThreadId();
    IntPtr fg = GetForegroundWindow();
    uint fgThread = (fg != IntPtr.Zero) ? GetWindowThreadProcessId(fg, IntPtr.Zero) : 0;
    bool attached = (fgThread != 0 && fgThread != me) && AttachThreadInput(me, fgThread, true);
    try
    {
      SetWindowPos(target, IntPtr.Zero, 0, 0, 0, 0, 3);
      SetForegroundWindow(target);
    }
    finally { if (attached) AttachThreadInput(me, fgThread, false); }
    for (int i = 0; i < 10 && !Focused(); i++) Thread.Sleep(50);
    return Focused();
  }

  static void Key(ushort vk, bool ext, bool up)
  {
    INPUT[] a = new INPUT[1];
    a[0].type = 1;
    ushort sc = (ushort)MapVirtualKey(vk, 0);
    a[0].u.ki.wVk = sc == 0 ? vk : (ushort)0;
    a[0].u.ki.wScan = sc;
    a[0].u.ki.dwFlags = (sc == 0 ? 0u : 0x0008u) | (ext ? 0x0001u : 0u) | (up ? 0x0002u : 0u);
    SendInput(1, a, Marshal.SizeOf(typeof(INPUT)));
  }

  static void Text(string s)
  {
    foreach (char c in s)
    {
      if (c == '\n') { Key(0x0D, false, false); Key(0x0D, false, true); continue; }
      if (c == '\r') continue;
      INPUT[] a = new INPUT[2];
      a[0].type = 1; a[0].u.ki.wScan = c; a[0].u.ki.dwFlags = 0x0004;
      a[1].type = 1; a[1].u.ki.wScan = c; a[1].u.ki.dwFlags = 0x0004 | 0x0002;
      SendInput(2, a, Marshal.SizeOf(typeof(INPUT)));
      Thread.Sleep(8);
    }
  }

  static void Mouse(uint flags, int dx, int dy, uint data)
  {
    INPUT[] a = new INPUT[1];
    a[0].type = 0;
    a[0].u.mi.dx = dx; a[0].u.mi.dy = dy; a[0].u.mi.mouseData = data; a[0].u.mi.dwFlags = flags;
    SendInput(1, a, Marshal.SizeOf(typeof(INPUT)));
  }

  static uint ButtonFlag(int b, bool up)
  {
    if (b == 3) return up ? 0x0010u : 0x0008u;
    if (b == 2) return up ? 0x0040u : 0x0020u;
    return up ? 0x0004u : 0x0002u;
  }

  static RECT Origin() { return desktop ? VirtualScreen() : Frame(target); }

  static void ReleaseAll()
  {
    for (int i = heldKeys.Count - 1; i >= 0; i--) Key(heldKeys[i][0], heldKeys[i][1] == 1, true);
    foreach (int b in heldButtons) Mouse(ButtonFlag(b, true), 0, 0, 0);
    heldKeys.Clear(); heldButtons.Clear();
  }

  static bool IsBlank(Bitmap bmp)
  {
    int empty = 0, total = 0;
    int sx = Math.Max(1, bmp.Width / 24), sy = Math.Max(1, bmp.Height / 24);
    for (int x = 4; x < bmp.Width; x += sx)
      for (int y = 4; y < bmp.Height; y += sy)
      {
        Color c = bmp.GetPixel(x, y);
        total++;
        if (c.R == 0 && c.G == 0 && c.B == 0) empty++;
      }
    return total > 0 && empty == total;
  }

  // How much larger Windows shows the window than the window draws itself:
  // 1.5 for a DPI-unaware window (many games) on a 150% display. PrintWindow
  // returns what the window draws, so when this is not 1 only a copy of the
  // screen has the window's real geometry, and clicks are mapped against that.
  static double Stretch(IntPtr h)
  {
    try
    {
      uint own = GetDpiForWindow(h), mx, my;
      if (own == 0 || GetDpiForMonitor(MonitorFromWindow(h, 2), 0, out mx, out my) != 0 || mx == 0) return 1;
      return (double)mx / own;
    }
    catch (Exception) { return 1; }
  }

  static string Shot(string path, bool preferScreen)
  {
    RECT r = Origin();
    int w = r.Right - r.Left, h = r.Bottom - r.Top;
    if (w <= 0 || h <= 0) throw new Exception("window bounds empty");
    string how = "screen copy";
    if (!desktop)
    {
      double stretch = Stretch(target);
      bool scaled = Math.Abs(stretch - 1) > 0.01;
      if (scaled) how = "screen copy (Windows scales this window " + stretch.ToString("0.##") + "x)";
      if (!preferScreen && !scaled)
      {
        // PrintWindow draws from the outer window rectangle, which includes the
        // invisible resize borders; cut the visible frame out of it.
        RECT wr; GetWindowRect(target, out wr);
        int ww = wr.Right - wr.Left, wh = wr.Bottom - wr.Top;
        Rectangle src = Rectangle.Intersect(new Rectangle(r.Left - wr.Left, r.Top - wr.Top, w, h), new Rectangle(0, 0, ww, wh));
        if (ww > 0 && wh > 0 && src.Width > 0 && src.Height > 0)
        {
          Bitmap full = new Bitmap(ww, wh, PixelFormat.Format24bppRgb);
          Graphics pg = Graphics.FromImage(full);
          IntPtr hdc = pg.GetHdc();
          bool ok = PrintWindow(target, hdc, 2);
          pg.ReleaseHdc(hdc); pg.Dispose();
          if (ok && src.Width == w && src.Height == h)
          {
            Bitmap pb = full.Clone(src, PixelFormat.Format24bppRgb);
            full.Dispose();
            if (!IsBlank(pb)) { pb.Save(path, ImageFormat.Png); pb.Dispose(); return "PrintWindow"; }
            pb.Dispose();
          }
          else full.Dispose();
        }
      }
      if (!Focused() && !Focus()) Out("warn", "could not bring [" + targetTitle + "] to the front; the frame may show whatever covers it");
      r = Origin(); w = r.Right - r.Left; h = r.Bottom - r.Top;
    }
    Bitmap bmp = new Bitmap(w, h, PixelFormat.Format24bppRgb);
    Graphics g = Graphics.FromImage(bmp);
    g.CopyFromScreen(r.Left, r.Top, 0, 0, new Size(w, h));
    g.Dispose();
    bmp.Save(path, ImageFormat.Png);
    bmp.Dispose();
    return how;
  }

  static void SetClipboard(string text)
  {
    Exception err = null;
    Thread t = new Thread(delegate() { try { System.Windows.Forms.Clipboard.SetText(text); } catch (Exception e) { err = e; } });
    t.SetApartmentState(ApartmentState.STA);
    t.Start(); t.Join(3000);
    if (err != null) throw err;
  }

  static string B64(string s) { return Encoding.UTF8.GetString(Convert.FromBase64String(s)); }

  public static int Run(string programB64)
  {
    try { SetProcessDPIAware(); } catch (Exception) {}
    string[] lines = B64(programB64).Split('\n');
    string outDir = ".";
    long deadline = 60000;
    bool doFocus = true;
    bool preferScreen = false;
    Stopwatch clock = Stopwatch.StartNew();
    int done = 0;
    try
    {
      foreach (string raw in lines)
      {
        if (raw.Length == 0) continue;
        string[] p = raw.Split('\t');
        string op = p[0];
        if (op == "selftest") { Out("ok", "GameDesk ready"); return 0; }
        if (op == "windows") { ListWindows(); return 0; }
        if (op == "outdir") { outDir = p[1]; continue; }
        if (op == "deadline") { deadline = long.Parse(p[1]); continue; }
        if (op == "nofocus") { doFocus = false; continue; }
        if (op == "desktop") { desktop = true; continue; }
        if (op == "target")
        {
          string miss = FindTarget(B64(p[1]));
          if (miss != null) { Out("err", miss); return 1; }
          RECT fr = Frame(target);
          Out("target", targetTitle, fr.Left, fr.Top, fr.Right - fr.Left, fr.Bottom - fr.Top);
          continue;
        }
        if (op == "begin")
        {
          if (desktop) { RECT vs = VirtualScreen(); Out("target", "(desktop)", vs.Left, vs.Top, vs.Right - vs.Left, vs.Bottom - vs.Top); }
          bool needsInput = p.Length > 1 && p[1] == "1";
          if (!desktop && needsInput && doFocus)
          {
            if (!Focus()) { Out("err", "could not focus [" + targetTitle + "] (Windows foreground lock); no input was sent. Click the game window once, then retry."); return 1; }
            preferScreen = true;
          }
          continue;
        }
        if (clock.ElapsedMilliseconds > deadline) throw new Exception("program deadline (" + deadline + " ms) passed");
        bool isInput = op != "shot" && op != "wait" && op != "clip";
        if (isInput && !Focused())
          throw new Exception("focus moved to [" + TitleOf(GetAncestor(GetForegroundWindow(), 2)) + "] before step " + (done + 1) + "; stopped without sending it");
        if (op == "down") { ushort vk = ushort.Parse(p[1]); bool ext = p[2] == "1"; Key(vk, ext, false); heldKeys.Add(new ushort[] { vk, (ushort)(ext ? 1 : 0) }); }
        else if (op == "up")
        {
          ushort vk = ushort.Parse(p[1]); bool ext = p[2] == "1"; Key(vk, ext, true);
          for (int i = heldKeys.Count - 1; i >= 0; i--) if (heldKeys[i][0] == vk) { heldKeys.RemoveAt(i); break; }
        }
        else if (op == "type") Text(B64(p[1]));
        else if (op == "wait") Thread.Sleep(Math.Min(15000, int.Parse(p[1])));
        else if (op == "move")
        {
          int x = int.Parse(p[1]), y = int.Parse(p[2]);
          RECT o = Origin();
          int sx = o.Left + x, sy = o.Top + y;
          if (!desktop)
          {
            if (x < 0 || y < 0 || x >= o.Right - o.Left || y >= o.Bottom - o.Top) throw new Exception("point (" + x + "," + y + ") is outside [" + targetTitle + "]; not moved");
            POINT pt; pt.X = sx; pt.Y = sy;
            IntPtr under = GetAncestor(WindowFromPoint(pt), 2);
            if (under != target) throw new Exception("point (" + x + "," + y + ") is covered by [" + TitleOf(under) + "]; not moved");
          }
          SetCursorPos(sx, sy);
        }
        else if (op == "rel") Mouse(0x0001, int.Parse(p[1]), int.Parse(p[2]), 0);
        else if (op == "bdown") { int b = int.Parse(p[1]); Mouse(ButtonFlag(b, false), 0, 0, 0); heldButtons.Add(b); }
        else if (op == "bup") { int b = int.Parse(p[1]); Mouse(ButtonFlag(b, true), 0, 0, 0); heldButtons.Remove(b); }
        else if (op == "wheel") { int n = int.Parse(p[1]); Mouse(0x0800, 0, 0, unchecked((uint)(-n * 120))); }
        else if (op == "clip") SetClipboard(B64(p[1]));
        else if (op == "focus") { }
        else if (op == "shot")
        {
          string path = System.IO.Path.Combine(outDir, p[1] + ".png");
          string how = Shot(path, preferScreen && Focused());
          RECT o = Origin();
          Out("shot", path, how, o.Right - o.Left, o.Bottom - o.Top);
        }
        else throw new Exception("unknown step " + op);
        done++;
      }
      Out("done", done, clock.ElapsedMilliseconds);
      return 0;
    }
    catch (Exception e)
    {
      Out("err", e.Message);
      Out("done", done, clock.ElapsedMilliseconds);
      return 1;
    }
    finally { ReleaseAll(); }
  }
}
`

export const WIN_HELPER_HASH = createHash('sha256').update(WIN_CS).digest('hex').slice(0, 12)

/**
 * The PowerShell that loads (compiling once) the helper and runs a program.
 * Sent on STDIN, not -Command: the helper source is ~20 KB of base64 and a
 * Windows command line tops out at 32,767 characters.
 */
export function winScript(programText) {
  const src = Buffer.from(WIN_CS, 'utf8').toString('base64')
  const prog = Buffer.from(programText, 'utf8').toString('base64')
  return [
    "$ErrorActionPreference='Stop'",
    "$d=Join-Path $env:TEMP 'codegpt-game'",
    `$dll=Join-Path $d 'GameDesk-${WIN_HELPER_HASH}.dll'`,
    'if(-not (Test-Path $dll)){' +
      'New-Item -ItemType Directory -Force -Path $d | Out-Null;' +
      `$src=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${src}'));` +
      `$tmp=Join-Path $d ('GameDesk-${WIN_HELPER_HASH}-'+$PID+'.dll');` +
      'Add-Type -TypeDefinition $src -ReferencedAssemblies System.Drawing,System.Windows.Forms -OutputAssembly $tmp -OutputType Library;' +
      'try{Move-Item -Force $tmp $dll -ErrorAction Stop}catch{$dll=$tmp}}',
    "if(-not ('GameDesk' -as [type])){Add-Type -Path $dll}",
    `exit [GameDesk]::Run('${prog}')`,
  ].join('; ') + '\n'
}

function psExe() { return isWSL() ? 'powershell.exe' : 'powershell' }

function winRun(programText, timeout) {
  const r = run(psExe(), ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', '-'], { input: winScript(programText), timeout })
  const lines = (r.stdout || '').split(/\r?\n/).filter(Boolean).map((l) => l.split('\t'))
  return { r, lines }
}

const winPath = (p) => {
  if (!isWSL()) return p
  const r = run('wslpath', ['-w', p], { timeout: 5000 })
  return (r.stdout || '').trim() || p
}
const linuxPath = (p) => {
  if (!isWSL()) return p
  const r = run('wslpath', ['-u', p], { timeout: 5000 })
  return (r.stdout || '').trim() || p
}

/** Compile the helper (or load the cached build) and return its banner. Sends no input. */
export function winSelfTest() {
  const { r, lines } = winRun('selftest\n', 120000)
  const ok = lines.find((l) => l[0] === 'ok')
  return { ok: !!ok, detail: ok ? ok[1] : (r.stderr || r.stdout || '').trim().slice(0, 800), hash: WIN_HELPER_HASH }
}

function winWindows() {
  const { r, lines } = winRun('windows\n', 120000)
  if (r.status !== 0 && !lines.length) throw new DesktopError(`window list failed: ${(r.stderr || '').trim().slice(0, 400)}`)
  return lines.filter((l) => l[0] === 'w').map((l) => ({ id: l[1], focused: l[2] === '1', x: +l[3], y: +l[4], w: +l[5], h: +l[6], title: l.slice(7).join(' ') }))
}

function runWin({ title, desktop, steps, outDir, deadlineMs, focus }) {
  const b64 = (s) => Buffer.from(String(s), 'utf8').toString('base64')
  const needsInput = steps.some((s) => !['shot', 'wait', 'clip'].includes(s.op))
  const prog = [`outdir\t${winPath(outDir)}`, `deadline\t${deadlineMs}`]
  if (!focus) prog.push('nofocus')
  if (desktop) prog.push('desktop')
  else prog.push(`target\t${b64(title)}`)
  prog.push(`begin\t${needsInput ? 1 : 0}`)
  for (const s of steps) {
    switch (s.op) {
      case 'down': case 'up': { const k = keyCodes(s.key); prog.push(`${s.op}\t${k.vk}\t${k.ext ? 1 : 0}`); break }
      case 'type': prog.push(`type\t${b64(s.text)}`); break
      case 'wait': prog.push(`wait\t${Math.round(s.ms)}`); break
      case 'move': prog.push(`move\t${Math.round(s.x)}\t${Math.round(s.y)}`); break
      case 'rel': prog.push(`rel\t${Math.round(s.dx)}\t${Math.round(s.dy)}`); break
      case 'bdown': case 'bup': prog.push(`${s.op}\t${s.button}`); break
      case 'wheel': prog.push(`wheel\t${Math.round(s.n)}`); break
      case 'clip': prog.push(`clip\t${b64(s.text)}`); break
      case 'focus': prog.push('focus'); break
      case 'shot': prog.push(`shot\t${s.name}`); break
      default: throw new DesktopError(`unknown step ${s.op}`)
    }
  }
  // The helper enforces its own deadline and releases keys in `finally`;
  // node's timeout is only a backstop, set well past it, because killing the
  // WSL interop process does not reliably kill the Windows process.
  const { r, lines } = winRun(prog.join('\n') + '\n', deadlineMs + 90000)
  const t = lines.find((l) => l[0] === 'target')
  const target = t ? { title: t[1], x: +t[2], y: +t[3], w: +t[4], h: +t[5] } : null
  const err = lines.find((l) => l[0] === 'err')
  const done = lines.find((l) => l[0] === 'done')
  const shots = lines.filter((l) => l[0] === 'shot').map((l) => ({ path: linuxPath(l[1]), method: l[2], rect: { x: 0, y: 0, w: +l[3], h: +l[4] } }))
  const warnings = lines.filter((l) => l[0] === 'warn').map((l) => l[1])
  if (!lines.length) {
    return { ok: false, error: `powershell failed: ${(r.stderr || '').trim().slice(0, 600) || `exit ${r.status}`}`, target, shots, warnings, stepsDone: 0 }
  }
  return { ok: !err, error: err?.slice(1).join(' '), target, shots, warnings, stepsDone: done ? +done[1] : 0 }
}

// ─────────────────────────────────────────────────────────────────────────────
// macOS: written against the documented CoreGraphics API, NOT run on a Mac.
// Needs Accessibility (input) and Screen Recording (titles, capture)
// permission for the terminal/editor that runs node.
// ─────────────────────────────────────────────────────────────────────────────

const MAC_PRELUDE = `
ObjC.import('CoreGraphics'); ObjC.import('AppKit');
function windows() {
  var raw = $.CGWindowListCopyWindowInfo($.kCGWindowListOptionOnScreenOnly | $.kCGWindowListExcludeDesktopElements, $.kCGNullWindowID);
  var list = ObjC.deepUnwrap(ObjC.castRefToObject(raw)) || [];
  var front = $.NSWorkspace.sharedWorkspace.frontmostApplication.processIdentifier;
  return list.filter(function (w) { return w.kCGWindowLayer === 0; }).map(function (w) {
    var b = w.kCGWindowBounds || {};
    var title = [w.kCGWindowOwnerName, w.kCGWindowName].filter(function (s) { return s; }).join(' - ');
    return { id: w.kCGWindowNumber, pid: w.kCGWindowOwnerPID, title: title, x: b.X, y: b.Y, w: b.Width, h: b.Height, focused: w.kCGWindowOwnerPID === front };
  });
}
`

function macWindows() {
  const r = run('osascript', ['-l', 'JavaScript', '-e', `${MAC_PRELUDE}\nJSON.stringify(windows())`], { timeout: 15000 })
  if (r.status !== 0) throw new DesktopError(`osascript failed: ${(r.stderr || '').trim().slice(0, 400)}`)
  return JSON.parse(r.stdout)
}

function runMac({ title, desktop, steps, outDir, deadlineMs, focus }) {
  const prog = JSON.stringify(steps.map((s) => (s.key ? { ...s, code: keyCodes(s.key).mac } : s)))
  const script = `${MAC_PRELUDE}
var steps = ${prog}; var outDir = ${JSON.stringify(outDir)}; var needle = ${JSON.stringify(String(title ?? '').toLowerCase())};
var desktop = ${desktop ? 'true' : 'false'}; var doFocus = ${focus ? 'true' : 'false'}; var deadline = ${deadlineMs};
var app = Application.currentApplication(); app.includeStandardAdditions = true;
var res = { shots: [], warnings: [], stepsDone: 0 }; var held = []; var buttons = [];
var t0 = Date.now(); var target = null;
function post(e) { $.CGEventPost($.kCGHIDEventTap, e); }
function key(code, down) { post($.CGEventCreateKeyboardEvent(null, code, down)); }
function pos() { var e = $.CGEventCreate(null); return $.CGEventGetLocation(e); }
function mouse(type, x, y, btn) { post($.CGEventCreateMouseEvent(null, type, $.CGPointMake(x, y), btn)); }
function front() { return $.NSWorkspace.sharedWorkspace.frontmostApplication.processIdentifier; }
function release() {
  for (var i = held.length - 1; i >= 0; i--) key(held[i], false);
  buttons.forEach(function (b) { var p = pos(); mouse(b === 3 ? 4 : b === 2 ? 26 : 2, p.x, p.y, b === 3 ? 1 : b === 2 ? 2 : 0); });
  held = []; buttons = [];
}
try {
  if (desktop) { var s = $.NSScreen.mainScreen.frame; target = { title: '(desktop)', x: 0, y: 0, w: s.size.width, h: s.size.height }; }
  else {
    var hits = windows().filter(function (w) { return w.title.toLowerCase().indexOf(needle) >= 0 && w.w > 0; });
    hits.sort(function (a, b) { return b.w * b.h - a.w * a.h; });
    if (!hits.length) throw new Error('no visible window title containing [' + needle + ']');
    target = hits[0];
    var needsInput = steps.some(function (s) { return ['shot', 'wait', 'clip'].indexOf(s.op) < 0; });
    if (needsInput && doFocus) {
      $.NSRunningApplication.runningApplicationWithProcessIdentifier(target.pid).activateWithOptions($.NSApplicationActivateIgnoringOtherApps);
      delay(0.3);
      if (front() !== target.pid) throw new Error('could not focus [' + target.title + ']; no input was sent');
    }
  }
  steps.forEach(function (s) {
    if (Date.now() - t0 > deadline) throw new Error('program deadline passed');
    var isInput = ['shot', 'wait', 'clip'].indexOf(s.op) < 0;
    if (isInput && !desktop && front() !== target.pid) throw new Error('focus moved away before step ' + (res.stepsDone + 1) + '; stopped without sending it');
    if (s.op === 'down') { key(s.code, true); held.push(s.code); }
    else if (s.op === 'up') { key(s.code, false); held = held.filter(function (c) { return c !== s.code; }); }
    else if (s.op === 'type') Application('System Events').keystroke(s.text);
    else if (s.op === 'wait') delay(Math.min(15000, s.ms) / 1000);
    else if (s.op === 'move') {
      if (!desktop && (s.x < 0 || s.y < 0 || s.x >= target.w || s.y >= target.h)) throw new Error('point is outside the window; not moved');
      mouse(5, target.x + s.x, target.y + s.y, 0);
    }
    else if (s.op === 'rel') { var p = pos(); var e = $.CGEventCreateMouseEvent(null, 5, $.CGPointMake(p.x + s.dx, p.y + s.dy), 0);
      $.CGEventSetIntegerValueField(e, 4, s.dx); $.CGEventSetIntegerValueField(e, 5, s.dy); post(e); }
    else if (s.op === 'bdown' || s.op === 'bup') {
      var down = s.op === 'bdown', b = s.button, p2 = pos();
      var type = b === 3 ? (down ? 3 : 4) : b === 2 ? (down ? 25 : 26) : (down ? 1 : 2);
      mouse(type, p2.x, p2.y, b === 3 ? 1 : b === 2 ? 2 : 0);
      if (down) buttons.push(b); else buttons = buttons.filter(function (x) { return x !== b; });
    }
    else if (s.op === 'wheel') post($.CGEventCreateScrollWheelEvent2(null, 1, 1, -s.n, 0, 0));
    else if (s.op === 'focus') { }
    else if (s.op === 'clip') { var pb = $.NSPasteboard.generalPasteboard; pb.clearContents; pb.setStringForType($(s.text), $.NSPasteboardTypeString); }
    else if (s.op === 'shot') {
      var path = outDir + '/' + s.name + '.png';
      app.doShellScript('screencapture -x -o ' + (desktop ? '' : '-l ' + target.id + ' ') + "'" + path.replace(/'/g, "'\\\\''") + "'");
      res.shots.push({ path: path, method: 'screencapture', rect: { x: 0, y: 0, w: target.w, h: target.h } });
    }
    res.stepsDone++;
  });
  res.ok = true;
} catch (e) { res.ok = false; res.error = String(e.message || e); }
finally { release(); }
res.target = target && { title: target.title, x: target.x, y: target.y, w: target.w, h: target.h };
JSON.stringify(res);
`
  const r = run('osascript', ['-l', 'JavaScript', '-e', script], { timeout: deadlineMs + 30000 })
  if (r.status !== 0) return { ok: false, error: `osascript failed: ${(r.stderr || '').trim().slice(0, 400)}`, shots: [], warnings: [], stepsDone: 0 }
  return JSON.parse(r.stdout)
}
