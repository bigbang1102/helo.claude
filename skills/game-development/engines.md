# Per-engine recipes

What to put in `.codegpt-game.json` for each target. `init --preset <name>` writes
the skeleton; this file is the reference for filling in the `${VARS}` and for
targets with no preset.

Only the manifest changes between these — every command in `game.mjs` works the
same way regardless of engine. If you meet a target that is not here, copy the
closest one and change the coordinates.

---

## fabric / neoforge / forge (Minecraft, Java)

```json
{
  "build":  { "cmd": "./gradlew build" },
  "launch": { "cmd": "./gradlew runClient" },
  "log":    { "paths": ["run/logs/latest.log", "run/crash-reports/crash-*.txt"] },
  "ready":  "Sound engine started",
  "window": "Minecraft",
  "sourceRoots": ["src/main/java", "src/main/kotlin", "src/main/resources"]
}
```

- Detection reads `build.gradle(.kts)`, `settings.gradle(.kts)` and
  `gradle.properties`: `fabric-loom`/`net.fabricmc` → fabric, `net.neoforged`
  → neoforge, `net.minecraftforge`/`forge_version` → forge.
- `crash-reports/crash-*.txt` matters: a hard crash writes its real explanation
  there, not to `latest.log`, and the glob resolves to the newest file on every
  read.
- `runClient` builds and launches in one step, so `build` is redundant unless you
  want the compile error *before* a client starts. Keeping both is fine — the
  build is cached.
- For a **server**, use `runServer`, set `ready` to `Done \\(\\d`, and add
  `rcon` (enable it in `server.properties`: `enable-rcon=true`,
  `rcon.password=…`, `rcon.port=25575`). `rcon "reload"` reloads data packs
  (recipes, loot tables, tags, functions), **not Java code**: a code change
  still needs a restart.
- The version matrix is the usual source of pain: `fabric-loom`, `yarn` mappings
  and `fabric-api` must agree with the Minecraft version. When the build fails on
  mappings, that is a version problem, not a code problem.
- Two sessions is the normal setup for multiplayer work:
  `run --session server` and `run --session client`.

## fivem (Cfx.re, Lua)

```json
{
  "install": [{ "from": ".", "to": "${FIVEM_DATA}/resources/${NAME}" }],
  "launch":  { "cmd": "${FIVEM_ARTIFACTS}/FXServer.exe", "args": ["+exec", "server.cfg"], "cwd": "${FIVEM_DATA}" },
  "log":     { "stdout": true },
  "ready":   "Started resource",
  "rcon":    { "protocol": "udp", "host": "127.0.0.1", "port": 30120, "password": "${RCON_PASSWORD}" },
  "reload":  "ensure ${NAME}",
  "sourceRoots": ["."]
}
```

- Two folders, as the FiveM server guide lays them out: `FIVEM_ARTIFACTS` holds
  the server build (`FXServer.exe` on Windows, `run.sh` on Linux) and
  `FIVEM_DATA` is server-data (`server.cfg`, `resources/`). The server is
  started *from* server-data. Older manifests with one `FIVEM_SERVER` folder
  still work if that is how the machine is laid out.
- **FXServer rcon is UDP, not Source RCON**, on the game endpoint
  (`endpoint_add_udp`, 30120 by default) and off until `rcon_password` is set in
  `server.cfg`. Keep `"protocol": "udp"`. A wrong password answers
  `invalid password`; no answer at all means the server is down, rcon is off,
  or the port is wrong.
- `install` → `reload` → `logs --wait "Started resource ${NAME}"` is the reliable
  inner loop; without the wait you are guessing whether the restart took.
  **You almost never need to restart the server**, which is the single biggest
  time saver here. `ensure` starts the resource or restarts it if running.
- Errors print as `SCRIPT ERROR: @<resource>/server/main.lua:12: …`; the
  `@<resource>/` prefix is stripped and the rest is matched inside the
  workspace, so `server/main.lua` and `client/main.lua` are told apart.
- The client (GTA V) is a separate program; `key`/`shot` work against its
  window, but server-side logic should be tested server-side.
- Framework matters for where the errors come from: ESX (`xPlayer`), QBCore
  (`QBCore.Functions.GetPlayer`), QBox. A nil player object is the most common
  runtime error and it is almost always a timing problem — the resource started
  before the framework did.

## balatro (Steamodded / SMODS / Lovely, Lua)

```json
{
  "install": [{ "from": ".", "to": "${BALATRO_MODS}/${NAME}" }],
  "launch":  { "cmd": "${BALATRO_EXE}" },
  "log":     { "stdout": true, "paths": ["${BALATRO_MODS}/lovely/log/lovely-*.log"] },
  "ready":   "SMODS.*loaded|LOVELY.*injected",
  "window":  "Balatro",
  "sourceRoots": ["."]
}
```

- Detected by `lovely.toml`, `*.lovely.toml`, a `lovely/` folder of patches, a
  `STEAMODDED HEADER` in `main.lua`, or Steamodded JSON metadata (`<id>.json`
  with `main_file`).
- `BALATRO_MODS`, from Lovely's README — set it in `vars`:
  - Windows: `%AppData%/Balatro/Mods`
  - macOS: `~/Library/Application Support/Balatro/Mods`
  - Linux (Proton): inside the prefix, `…/pfx/drive_c/users/steamuser/AppData/Roaming/Balatro/Mods`
- **Lovely's log is the one that matters**, not stdout — patch failures are
  reported there and nowhere else. Lovely writes a new
  `Mods/lovely/log/lovely-YYYY.MM.DD-HH.MM.SS.log` at every start; the glob
  picks the newest.
- `BALATRO_EXE` is the game's own exe (`…/steamapps/common/Balatro/Balatro.exe`);
  a path with spaces is fine. On **macOS** Steam cannot start a modded Balatro:
  the preset runs `sh run_lovely_macos.sh` from `BALATRO_DIR`, the game folder,
  as Lovely's README says.
- The game source is Lua inside the love archive; SMODS docs are the API surface.
  Expect to read both — see the modding framework's own docs, not the game's.

## love2d (plain)

```json
{
  "launch": { "cmd": "love", "args": ["."] },
  "log":    { "stdout": true },
  "sourceRoots": ["."]
}
```

- Detected by `main.lua` with `conf.lua`, or a `main.lua` that defines
  `love.load`/`love.update`/`love.draw`.
- On Windows `love.exe` is a GUI program with no stdout to read. Point
  `LOVE_EXE` at the console build (`lovec.exe`, shipped beside `love.exe` in
  recent Windows builds) so errors reach the log.
- The blue error screen is also worth a `shot`: it carries the traceback the
  log sometimes truncates.

## godot

```json
{
  "launch": { "cmd": "godot", "args": ["--path", "."] },
  "log":    { "stdout": true },
  "ready":  "Godot Engine v",
  "readyIsBanner": true,
  "window": "<config/name from project.godot>",
  "sourceRoots": ["."]
}
```

- `Godot Engine v` is the version banner, printed before the project opens, so
  it is marked `readyIsBanner`: `run` waits `--settle` seconds (default 3), then
  reports "engine started … scene NOT confirmed" or the crash. Take a `shot` to
  see the scene. Any manifest can set `readyIsBanner` for a line like that.
- `init` finds `project.godot` one folder down too, and sets `--path` and the
  window title (the project name) from it.
- `godot` is only on PATH on Linux. Windows: set `GODOT_EXE` to the
  `…_console.exe` build, which writes to stdout. macOS: the preset points into
  `/Applications/Godot.app`.
- GDScript runtime errors print as `SCRIPT ERROR:` with `res://` paths, which
  map relative to the folder holding `project.godot`.
- `--headless` for tests that need no window; keep the window when the question
  is visual. `--quit-after N` is useful for a smoke test that must not hang.
- GUT and gdUnit can write JUnit XML; put the runner in a `test` block (see
  below) and `test` summarises it.

## unity

```json
{
  "launch": { "cmd": "${UNITY_EXE}", "args": ["-projectPath", "."] },
  "log":    { "paths": ["${LOCALAPPDATA}/Unity/Editor/Editor.log"] },
  "window": "Unity",
  "test":   { "cmd": "${UNITY_EXE}",
              "args": ["-runTests", "-batchmode", "-projectPath", ".", "-testPlatform", "PlayMode",
                       "-testResults", "Logs/codegpt-tests.xml", "-logFile", "Logs/codegpt-tests.log"],
              "results": "Logs/codegpt-tests.xml", "log": "Logs/codegpt-tests.log" },
  "sourceRoots": ["Assets"]
}
```

- **`Editor.log` / `Player.log` is the signal; stdout is noise.** Defaults:
  - Windows, and WSL (resolved through the Windows host): `%LOCALAPPDATA%/Unity/Editor/Editor.log`
  - macOS `~/Library/Logs/Unity/Editor.log`
  - Linux `~/.config/unity3d/Editor.log`
- **`test` is the reliable way to exercise game logic.** The flags are the Unity
  Test Framework's command line (`-runTests`, `-testPlatform PlayMode`,
  `-testResults`, `-testFilter`); results are NUnit XML. The docs' example has
  no `-quit`, and `-runTests` exits by itself. The editor must not already
  have the project open.
- Opening the Editor (`run`) does not enter Play Mode. To look at the game
  running, enter Play Mode in the editor (`key ctrl+p` with the editor
  focused) and then `shot`.
- A build in the Editor does not mean the player builds. Compile errors appear in
  the log as `Assets/…cs(12,34): error CS…`, and are grouped and mapped.

## unreal

```json
{
  "launch": { "cmd": "${UE_EDITOR}", "args": ["${PROJECT}.uproject", "-game", "-windowed", "-ResX=1280", "-ResY=720"] },
  "log":    { "paths": ["Saved/Logs/${PROJECT}.log"] },
  "window": "${PROJECT}",
  "sourceRoots": ["Source", "Config"]
}
```

- `${PROJECT}` is the `.uproject` file's own name. Unreal names the log and the
  game window after it, not after the folder.
- `-game` runs the project as the game instead of opening the editor UI, which
  is what a playtest wants; `-windowed -ResX -ResY` keeps it a window you can
  capture. (These are Unreal's standard command-line switches; Epic's reference
  page could not be fetched to re-check them on 2026-12-08.)
- C++ projects must be compiled before `-game` can load them. Add a build step:
  `"build": { "cmd": "${UE_ROOT}/Engine/Build/BatchFiles/Build.bat", "args": ["${PROJECT}Editor", "Win64", "Development", "-Project=<absolute path>/${PROJECT}.uproject", "-WaitMutex"] }`.
  MSVC errors (`File.cpp(42): error C2065`) and `LogX: Error:` lines are grouped
  and mapped to `Source/`.
- `Saved/Logs/` is authoritative; the editor's on-screen console is a filtered
  view of it. `-nullrhi` runs without rendering for smoke tests, and
  `-ExecCmds="…"` runs console commands at startup, the closest thing to an RCON.

## stride (C#)

```json
{
  "build":  { "cmd": "dotnet", "args": ["build", "MyGame.Windows/MyGame.Windows.csproj"] },
  "launch": { "cmd": "dotnet", "args": ["run", "--project", "MyGame.Windows/MyGame.Windows.csproj"] },
  "log":    { "stdout": true },
  "sourceRoots": ["."]
}
```

- The Stride template is a library (`MyGame/`) plus a launcher per platform
  (`MyGame.Windows/`). `dotnet run` must point at the launcher; `init` finds it.
- .NET exceptions (`Unhandled exception. …` / `in /abs/path/File.cs:line 42`)
  and compiler errors (`File.cs(12,9): error CS0103`) are grouped and mapped.
- Asset compilation is a separate step from code compilation and fails
  differently: a broken `.sdpkg`/asset reference shows up as an asset-compiler
  error, not a C# one.
- Engine source for a given version is not the same as `main` — check the tag
  matching your package version before reading upstream code.

## renpy

```json
{
  "launch": { "cmd": "${RENPY_SDK}/renpy.sh", "args": ["."] },
  "log":    { "stdout": true, "paths": ["log.txt", "traceback.txt", "errors.txt"] },
  "sourceRoots": ["game"]
}
```

- Ren'Py writes `traceback.txt` (an uncaught exception) and `errors.txt` (script
  parse errors, written *instead of* starting the game) into the game's base
  directory, the folder passed to the launcher. Both are rewritten on every
  error; `logs` notices and reads the new one whole.
- On Windows the launcher is `${RENPY_SDK}/renpy.exe`.
- Tracebacks list frames first and the exception last; they are grouped into
  one finding and map through `File "game/script.rpy", line 12`.

## cargo (Rust: custom engines, bevy, macroquad, ggez)

- `detect`: `Cargo.toml`. In a workspace, set `launch.args` to `["run", "-p", "<crate>"]`.
- Log is stdout/stderr. A panic prints `thread 'main' panicked at client/src/x.rs:42:13:`
  followed by the message; set `RUST_BACKTRACE=1` in `launch.env` for frames.
- `rustc` compile errors (`error[E0425]: …` / `  --> src/main.rs:10:5`) are grouped
  as errors too, so a `run` that fails to build reports the file:line.
- `sourceRoots`: the crate's `src` (or the workspace root for multi-crate paths
  like `client/src/render/gif.rs`, which rustc already prints workspace-relative).

## test (any engine)

```json
"test": { "cmd": "…", "args": ["…"], "results": "path/to/results.xml", "log": "optional/runner.log" }
```

`test` runs it to completion (default limit 30 minutes, `--timeout s`), reads
`results` as NUnit 3 or JUnit XML, prints the counts and each failure with its
message, and maps the failure's stack to workspace files. If there is no
results file, the run never got to testing: the compile errors from `log` and
the runner's output are printed instead.

## generic

Anything else: set `launch.cmd`, point `log.paths` at whatever file the thing
writes, set `sourceRoots` so paths resolve, and `ready` to a line that means it
is up. That is the whole contract — the one log grammar finds
`ERROR`/`Exception`/`error:`/panics/`path:line` in anything.
