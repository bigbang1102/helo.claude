---
name: game-development
description: "Make, run, look at and play a game instead of reading source or asking the user what happened. Use when asked to make or improve a game (a puzzle game, a platformer, a 3D shooter: art and game feel); when a game or mod crashes, fails to load or renders wrong; before starting a game or game server from the terminal; to see a frame; or to playtest (press keys, click, watch what changes). Any engine: if detect finds no preset, write the three-field manifest (launch, log, sourceRoots) and run."
allowed-tools: Bash(node *skills/game-development/game.mjs:*), Bash(node *skills/game-development/bytes.mjs:*), Bash(node *skills/game-development/ide.mjs:*), Bash(node *skills/game-development/archive.mjs:*)
---

# game-development

Closes the edit → build → run → **look at it** → fix loop for games, so you stop
asking the user to launch the thing and tell you what the console said.

```bash
node <this-skill-dir>/game.mjs <command> [options]
```

`<this-skill-dir>` is the folder you just read this file from. Use that path
literally rather than guessing at a home directory.

**A game in the browser?** As soon as it loads, run `node <this-skill-dir>/ide.mjs preview <url> --emoji <one emoji for the game>`
so the user can play it in a tab beside the chat while you work ([details](#putting-things-in-front-of-the-user-idemjs)).

**Making a new game?** Read [Making a game look and feel finished](#making-a-game-look-and-feel-finished)
before writing code: the first playable version should already look deliberate.

## The loop

```bash
node <dir>/game.mjs detect     # what kind of project is this?
node <dir>/game.mjs init       # write .codegpt-game.json (edit it, commit it)
node <dir>/game.mjs run        # build → install → launch → wait for ready → report
# … you edit code …
node <dir>/game.mjs run --restart
node <dir>/game.mjs logs --errors   # only what is NEW since the last call
```

`run` is the one that matters. It builds, copies the artifact where the game
loads mods from, launches detached, waits for the manifest's `ready` pattern,
and then prints the errors it found — grouped, and **mapped to files in this
workspace**:

```
ERRORS
  java.lang.NullPointerException: Cannot invoke "com.example.Thing.get()" …
  	at com.example.MyMod.onInitialize(MyMod.java:42)
  → workspace: src/main/java/com/example/MyMod.java:42
```

That arrow is the point. `MyMod.java:42` is not a file you can open; the mapped
path is.

## Any engine, three fields

`detect` knows a few engines by their files. When it says `unknown`, that is
not a stop sign — it means write the manifest yourself, and only three fields
matter:

```json
{
  "engine": "generic",
  "launch": { "cmd": "cargo", "args": ["run", "-p", "client"] },
  "log":    { "stdout": true },
  "sourceRoots": ["client/src"]
}
```

`launch` is whatever starts the thing. `log` is where it talks (`stdout: true`
covers most engines; add `paths` when it writes a file). `sourceRoots` is what
turns `gif.rs:42` in a panic into a path you can open. Save that as
`.codegpt-game.json` and `run` works: the process is launched detached (it
survives the terminal's timeout), `logs --errors` returns only what is new, and
`shot` shows you the screen. Do this before reading source to guess at a crash,
and before starting the game in a foreground terminal that will be killed
after 120 seconds.

There is one log grammar for every engine, and it works by shape: a
severity word, an `…Exception`/`…Error` name, a compiler `error:`, a panic, a
traceback header, or a `path:line:` locator starts an event; indented lines
continue it; every `path.ext:line` in the event is mapped to a workspace file.
No per-engine parser exists, so an engine nobody has heard of works the same.

## Commands

| command | does |
|---|---|
| `detect` | identify the engine from files on disk |
| `init [--preset <name>]` | write `.codegpt-game.json` from a preset |
| `run [--restart] [--no-build] [--timeout s] [--all]` | the whole loop; exits non-zero if the game died |
| `logs [--errors] [--grep re] [--lines n] [--reset]` | **new** output since last call (`--reset`: everything since launch) |
| `logs --wait "<re>" [--timeout s]` | block until that line appears |
| `scan <file>` | errors and workspace refs in any log file (an old crash report, a CI log) |
| `test` | run the manifest's `test` block (Unity Play Mode preset) and summarise NUnit/JUnit results |
| `doctor [--compile]` | check the manifest and this machine's desktop tools before running |
| `install` | just the copy-into-the-game step |
| `windows` | list visible windows; shows which one `--window` would pick |
| `shot [--region x,y,w,h] [--frames n --interval ms]` | look: one frame, a zoom, or a burst |
| `key` `hold` `type` `paste` `click` `move` `drag` `scroll` `look` | play: input to the game window |
| `play "<steps>"` | play: a sequence with frames in between, in one process |
| `rcon "<cmd>"` / `reload` | Source RCON (Minecraft servers) or FiveM's UDP rcon |
| `status` / `stop` | sessions |

Add `--session <id>` to run two things at once (a server and a client are two
sessions). `--dir <path>` if the project is not the cwd.

### `doctor` first, when something will not start

```
  ok    all ${VARS} resolve
  ok    launch.cmd ./gradlew
  FAIL  install target parent /home/me/.balatro/Mods — does not exist
```

It checks the things that fail *after* a long build — unset vars, a launch
command that is not on PATH, an install target whose parent is missing, an
unreachable RCON port — and the tools `shot` and input need on this machine.
A missing log file is reported but not a failure: most are written by the game
at runtime.

### `--wait` instead of sleep-and-hope

`reload` then guessing is unreliable — sometimes the resource has not restarted
yet, sometimes it restarted and already failed. Wait for the line that proves it:

```bash
node <dir>/game.mjs reload
node <dir>/game.mjs logs --wait "Started resource my-res" --timeout 20
```

It exits non-zero if the line never came, and tells you if errors appeared while
waiting.

## The full manifest

Everything engine-specific lives in `.codegpt-game.json`, so this script never
needs to know what Balatro is. The three fields above are the required core;
the rest is optional and a preset fills it in for known engines:

```json
{
  "name": "my-mod",
  "engine": "fabric",
  "build":  { "cmd": "./gradlew build" },
  "install": [{ "from": "build/libs/*.jar", "to": "${MC_DIR}/mods" }],
  "launch": { "cmd": "./gradlew", "args": ["runClient"] },
  "log":    { "stdout": true, "paths": ["run/logs/latest.log"] },
  "ready":  "Sound engine started",
  "window": "Minecraft",
  "rcon":   { "host": "127.0.0.1", "port": 25575, "password": "${RCON_PASSWORD}" },
  "reload": "restart my-mod",
  "sourceRoots": ["src/main/java"],
  "vars":   { "MC_DIR": "/home/me/.minecraft" }
}
```

`${VARS}` resolve from `vars` first, then the environment. **Machine-specific
paths belong in `vars` or the environment, never hardcoded** — the manifest is
meant to be committed, and a teammate's Balatro is not at your path.

`init` leaves `${…}` placeholders in for anything it cannot know. `run` refuses
to start until they are filled, and names them.

`log.paths` accepts globs, and that matters more than it sounds: **Minecraft
writes the useful post-mortem to `crash-reports/crash-<timestamp>.txt`, not to
`latest.log`**, and Unity/Unreal rotate. `"crash-reports/*.txt"` resolves to the
newest match on every read, so a file that did not exist at launch is still
picked up.

`engines.md`, beside this file, has the per-engine recipes (what to put in
`launch`, where each engine writes its log, what `ready` looks like) for Fabric,
NeoForge, FiveM, Balatro/SMODS, love2d, Godot, Unity, Unreal, Stride and Ren'Py.
Read it when you meet a target you have not set up before.

## Archives: `archive.mjs`

`.jar`, `.love`, `.apk` and many `.pak` are ZIP. Reading another mod's source is
one of the most common things in modding, and it does not require unzipping
anything to disk:

```bash
node <dir>/archive.mjs find other-mod.jar "Registry.register" --in "*.java"
node <dir>/archive.mjs list other-mod.jar --filter "*.json"
node <dir>/archive.mjs cat other-mod.jar RubyBlock.java     # basename works
node <dir>/archive.mjs extract other-mod.jar --filter "*.png" --to ./out
```

**`find` is usually the question you actually have.** It greps every entry at
once — "which of these 400 classes registers the block" is one call. `list` on a
big archive prints the busiest directories so you can see its shape instead of
scrolling an alphabetical list.

A pattern with no `/` matches at any depth (`*.json` finds
`data/mod/recipes/x.json`); a pattern with a `/` is anchored. Without `--in`,
`find` only scans source-like extensions — pass `--in "*"` to search everything,
including class-file constant pools.

Ren'Py `.rpa`, Unreal `.pak` and Quake `.pak` are **not** ZIP; `archive.mjs`
says so and points you at `bytes.mjs --struct`.

## Binary files: `bytes.mjs`

Modding runs into binary constantly — ROMs, save files, asset archives
(`.rpa`/`.pak`/`.love`), and signature scanning where offsets move every patch.

```bash
node <dir>/bytes.mjs <file> --struct "magic:char[8],ver:u32le,index:u64le"
node <dir>/bytes.mjs <file> --find "48 8B 05 ?? ?? ?? ??" [--mask xxx????]
node <dir>/bytes.mjs <file> --find-text "RPA-3.2"
node <dir>/bytes.mjs save1.bin --diff save2.bin
node <dir>/bytes.mjs <file> --strings [--min 6]
node <dir>/bytes.mjs <file> --at 0x100 --len 128
node <dir>/bytes.mjs <file> --patch "0x1234=90 90"     # keeps a .bak
```

**Prefer every other verb over the raw dump.** A kilobyte of hex is a kilobyte
of the lowest-density text there is and it is almost never the answer; `--len`
is capped at 1024 for that reason. The question "what is in this file" is really
`--strings` or `--struct`; "where is X" is `--find`; "which byte holds the
score" is `--diff` between two saves taken either side of the change.

`--patch` writes a `.bak` on first touch. Modding is destructive by nature and
someone's only copy of a ROM is not an acceptable thing to lose to a typo.

## Making a game look and feel finished

When the request is "make a game", the first version the user plays should look
like one game and react like one. Four rules, then run it and look.

**1. Decide one look first.** Write the style in one line before any asset —
"16-bit pixel art, warm palette, dark 1 px outlines" or "flat vector, pastel,
no outlines" — and pick 4–6 colours. Every image prompt and every shape drawn in
code uses that line and those colours. Mixed styles are what makes a game look
thrown together.

**2. Art, if you have a `generate_image` tool.** Only if it is in your tool
list; otherwise skip to rule 3.

- Make the main character first: subject, the style line, the view the camera
  uses ("side view facing right", "top-down"), "transparent background".
- Pass that file in `reference_images` for every later image — enemies, items,
  its own animation frames. It carries the character and the style. It does
  NOT carry size or facing: state them in each prompt and never rely on them.
- Animation: "4 frames of the fox walking, side view facing right, in one
  horizontal row, evenly spaced, transparent background", `aspect_ratio` 21:9,
  `frames` 4. You get `fox-1.png` … `fox-4.png`, all cropped to one box so the
  feet stay on one line, plus `fox.png` as a strip.
- Backgrounds and tiles come back opaque (JPEG). Check what came back: asked
  for one tile, the model has drawn a 2×2 grid of them (crop one in code), and
  asked for matching left and right edges, it has not matched them. For a
  scrolling background, draw it mirrored on every other repeat, or crossfade
  the seam in code.
- Draw every sprite at a size you choose in code (the player is 64 px tall on
  screen), never at the file's pixel size: no two generated images share a scale.
- 3D games: images are for textures, the skybox, the HUD and menus, not for
  models. Build models from primitives in the palette.
- If the tool fails or the daily allowance runs out, draw the rest in code
  (rule 3) in the same palette. Do not retry a refused prompt unchanged.

**3. Drawn in code** (no image tool, or the allowance is spent): shapes with a
fill, a darker outline and one highlight; gradients for skies; procedural
patterns for ground. Consistent beats detailed.

**4. Feel.** Numbers that work in casual games; build them in, then run it and try them:

| Effect | Value |
|---|---|
| Hit-stop (freeze on impact) | 40–80 ms |
| Screen shake | from a "trauma" value that decays each frame (offset ∝ trauma²), never a fixed wobble |
| Sound pitch | ±10% random per play, so repeats do not grate |
| Input buffer | remember a jump or tap for ~120 ms; platformers also allow ~100 ms after leaving a ledge |
| First reward | within ~2 s of the first input; level 1 winnable without reading anything |
| Flashes | at most 3 big ones per second; tone shake and flashes down under `prefers-reduced-motion` |

Every player action gets feedback: a sound, a particle burst or a squash and
stretch. No sound model is available: synthesize effects in code (in a browser,
Web Audio oscillators with a short envelope for jump, coin and hit) unless the
user supplies files.

Then `run`, take a `shot`, and look at the art in the game at game size before
saying it is done. A sprite that looked right on its own is often the wrong
size, the wrong way round or unreadable against the background.

## Looking at the game

`shot` captures the game window, and **you can read the PNG** — a read of an
image returns the picture, not a placeholder.

```bash
node <dir>/game.mjs shot                              # the manifest's window
node <dir>/game.mjs shot --window "Godot"              # any window, by part of its title
node <dir>/game.mjs shot --region 900,40,300,120       # zoom: a box from the last frame
node <dir>/game.mjs shot --frames 6 --interval 200     # a burst: contact sheet + what changed
node <dir>/game.mjs shot --show                        # also put it on the user's screen
```

Every frame says which window it shows and how it was taken. **Check the window
name**: the match is "largest visible window whose title contains the text", so
`--window Unity` can pick a maximised editor showing a file called Unity.cs.
`windows` lists them all and stars the one a title would pick.

Frames are scaled to 1280 px wide (`--max-width` to change it) and **coordinates
are pixels in the last frame you took of that window**. Read a position off the
picture and `click` it; the script maps it back to the real window, whatever
the scale. After a `--region` zoom, coordinates are pixels in the zoomed image.
`--norm` takes 0–1000 on both axes instead. A burst's contact sheet is for
looking, not for coordinates: take a single `shot` before clicking.

A burst prints how much changed between consecutive frames and where. That is
the cheapest answer to "did anything happen?". `0% changed` across a burst
while a key was held means the input did not reach the game, or the game is
paused or frozen.

If a read comes back as `[binary file: png …]` instead, this host does not
support image reads — say so and ask the user what they see rather than
guessing. Never describe a frame you did not actually receive; a confident
description of a screen you never saw is the worst failure this skill has.

The log is still the cheaper answer and still the first move: it settles most
"why is it broken" questions for a few hundred tokens, where a frame costs
tens of thousands. Reach for `shot` when the question is genuinely visual — a
sprite in the wrong place, a UI element that does not react, layout that looks
wrong — and for `logs` otherwise.

## Playing the game

Input goes to **one window**: the manifest's `window` (or `--window`). Engines
print their ready line before the window exists or has its title, so while the
game is running, input commands and `shot` wait up to 30 s for its window (and
say how long they waited). Before
every step the script checks that window still has focus, and stops without
sending anything more if the user clicked elsewhere. Clicks must land inside
the window and, on Windows, on a part of it that nothing covers. Every key and
button a command pressed is released when it ends, however it ends.

```bash
node <dir>/game.mjs key escape                  # tap; chords: ctrl+s; sequence: key down down return
node <dir>/game.mjs hold w 800                  # hold for 800 ms (w+d: both at once)
node <dir>/game.mjs type "player one"           # text; paste "…" goes through the clipboard
node <dir>/game.mjs click 640 360 [--button right] [--double]
node <dir>/game.mjs drag 100 200 400 200 | scroll 3 | look 200 -40   # look = relative mouse (camera)
node <dir>/game.mjs play "hold w 800; shot 3 every 150; key space; shot"
```

`play` runs a whole sequence in one process, so timing is real: a key held
while frames are taken stays held for exactly that long. Steps, `;`-separated
or one per line (`--file steps.txt`): `key`, `hold`, `down`/`up`, `type`,
`paste`, `wait`, `click`, `move`, `drag`, `scroll`, `look`, `shot [N] [every MS]`.
Add `--shot` to any single input verb to get a frame right after it. After
input, any new errors in the game's log are printed too.

**The playtest loop is look → act → look.** Take a frame, decide one action,
do it with a frame after (`play "…; shot"` or `--shot`), and compare. Prefer
the keyboard to the mouse where the game allows it; keys do not depend on
coordinates. A tap lasts 60 ms, long enough for games that poll keys once per
frame. Never chain many actions blind: if one misses, every later one acts on
a screen you have not seen.

**Input is real.** It moves the user's own mouse and types on their keyboard
focus. Use it to reach a state you have a reason to test, say what you are
about to do, and stop when you have the answer. Never send input to a window
that is not the game: no browser, no chat, no terminal.

**The whole desktop is off limits by default.** `--desktop` (input with no
target window, screen coordinates) is refused unless `CODEGPT_GAME_DESKTOP=1` is
in the command's environment. It hands over the user's whole machine, so ask
first, and only after they agree run that one command as
`CODEGPT_GAME_DESKTOP=1 node <dir>/game.mjs … --desktop`. Starting with the
variable keeps the command out of an "always allow node" rule, so the user
approves it in the chat. **Never `export` it**: the chat's terminal is reused,
and an exported variable would quietly allow every later command.

Backends: Windows (and WSL, which drives the Windows host) uses a small C#
helper compiled on first use into `%TEMP%\codegpt-game` (`doctor --compile`
builds it without sending input). It sends scan codes, which games reading raw
input see; the old `SendKeys` did not reach them. Frames come from the window
itself, so a covered window still captures, except on a scaled display (125%,
150%) for a game Windows enlarges because the game is not DPI-aware. Its own
drawing is smaller than what is on screen, so `shot` brings it to the front
and copies the screen instead, and says so. Linux uses `xdotool`, plus
ImageMagick `import` or `ffmpeg` for frames. macOS uses CoreGraphics through
`osascript` and needs Accessibility and Screen Recording permission for the
editor running it; **the macOS backend has not been run on a Mac yet**, so
treat a failure there as a bug to report, not as the game misbehaving.
`--backend x11|win|mac` (or `CODEGPT_GAME_BACKEND`) forces one; a forced
backend never falls back to another.

## Putting things in front of the user: `ide.mjs`

The editor is reachable from a script — the extension host runs an HTTP driver
on loopback (54113–54500) and `ide.mjs` finds it.

```bash
node <dir>/ide.mjs open src/main/java/com/example/MyMod.java:42   # open + reveal
node <dir>/ide.mjs show frame.png                                 # panel beside editor
node <dir>/ide.mjs preview http://127.0.0.1:8123/ --emoji 🦊      # the running game, in a tab beside editor
node <dir>/ide.mjs report "…"                                     # new untitled editor
node <dir>/ide.mjs say "mod reloaded"                             # toast
```

`game.mjs run --open` / `logs --open` uses this automatically to jump the user
to the first mapped error, so you are both looking at the same line before you
start explaining it.

**A browser game: put it in front of the user as soon as it runs.** Once the
game answers on its port and your first screenshot shows it working, run
`ide.mjs preview <url> --emoji <emoji>` once, so the user can watch and play it beside the chat
while you keep working. VS Code's own "your application is available" toast is
not a substitute: it fires once per port, for any server, and disappears.
Preview again after a change the user should see; it reloads the same tab rather
than opening another. If the user closes the tab, the game's item in the status
bar brings it back, so do not reopen it after every edit. `--emoji` is that
item's icon: pick one that fits the game (🦊 for a fox platformer). Give the page
the same emoji as its favicon so the browser tab shows it too:
`<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🦊</text></svg>">`

**It degrades to nothing outside the VS Code host.** The standalone CLI,
JetBrains and Visual Studio have no driver; every command says so and does
nothing. Never make a step depend on a panel having opened.

## Interpreting the report

- `PROCESS EXITED (code N)` — the game died. If it says *"it DID reach ready
  first"*, startup was fine and the failure is in play, not in loading.
- `engine started (matched the engine banner …); the scene is NOT confirmed` —
  the `ready` line only proves the engine started (Godot prints its banner
  before it opens the project). `run` waited a few seconds (`--settle`) and the
  process is still up, but nothing has shown the scene running: `shot` before
  saying it works.
- `LAUNCH FAILED: not found: …` — the launch command does not exist at that
  path; fix `launch.cmd` or the variable behind it (`doctor` shows the expanded
  path). Nothing ran.
- `BUILD FAILED` — nothing was launched and nothing was installed. The build
  output is the whole answer; do not go looking at the game.
- `0 error(s)` with the mod missing in-game usually means the artifact never got
  copied (check `install`) or the loader silently skipped it (check the loader's
  own log path in `log.paths`, not just stdout).
- `(ambiguous: N matches)` on a mapped path — two files share that basename.
  Narrow `sourceRoots` in the manifest rather than guessing which one.
- `still running; ready pattern not seen` — either the game is slow (raise
  `--timeout`) or your `ready` regex does not match this version's banner. Check
  with `logs --all` before assuming the game hung.

## Gotchas found by using this

- **`logs` returns only what is new.** That is deliberate — a 40k-line log does
  not belong in the context window. Call it again after an action and you get
  just that action's output. Input commands print a one-line `log:` summary
  without using up `logs`, so `logs` after `play` still shows what the game
  printed. The first read after `run` starts at the launch:
  yesterday's crash still sitting in `latest.log` is not shown. `--reset`
  re-reads everything since the launch.
- **Launch and ready are not the same event, and neither is "the mod loaded".**
  Most loaders print their own banner well after the engine's. Match `ready` on
  the loader's line, not the engine's, when you care about the mod.
- **A detached game survives this script.** Every command is a fresh process;
  the game keeps running between them. Use `stop` when you are done, or you will
  leave a game running on the user's machine.
- **stdin is not reachable.** Once launched detached, you cannot type into the
  process from a later call. Use `rcon` for servers, `key`/`type` for a window.
- **Input brings the game window to the front.** That is the focus check doing
  its job. If Windows refuses (its foreground lock), the command says so and
  sends nothing; ask the user to click the game once.
- **On WSL, `shot` and input drive the Windows host.** That is right for a
  Windows game (a `.exe` launch) and for a Linux game shown through WSLg, whose
  window is a Windows window titled like the game. For a game on an X server
  you started yourself (Xvfb), pass `--backend x11`.
- **Check that you actually got pixels.** A read that returns
  `[binary file: png …]` means this host has no image path — that is a real
  answer, not a frame. Nothing errors, so the only way to avoid describing a
  screen you never saw is to notice the placeholder.
- **Never claim the game works because the build passed.** A green `./gradlew
  build` proves compilation, not that the mod loads. Launch it and read the log.
