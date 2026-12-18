---
name: awaken-roblox
description: "งานทำเกม Roblox ด้วย Rojo + Luau (เริ่มจาก roblox_spike: เกมวอลเลย์บอลอนิเมะมุมข้าง 2.5D) — server-authoritative gameplay, movement validation, RuleChecks ตอน boot, ล็อบบี้/ทีม/สนามซ้อม, presentation (สนาม, ตัวละคร, ท่า, VFX), เครื่องมือ Python/Blender แบบ headless, build + luau-lsp analyze บนเครื่องที่ไม่มี Roblox Studio. Playbook + casebook สะสมความรู้. Trigger: /awaken-roblox, 'Roblox', 'Rojo', 'Luau', 'luau-lsp', 'roblox_spike', 'RuleChecks', 'MovementService', 'ActionService', 'Studio', 'rbxlx', 'Motor6D', 'KeyframePlayer', 'The Spike', 'วอลเลย์บอล', 'สนามซ้อม', 'ล็อบบี้ Roblox', 'Blender mesh สำหรับ Roblox'. คนละระบบกับ red ERP และ GoldX"
installer: create-shortcut
created_at: 2026-12-15T20:15:00+07:00
---

# /awaken-roblox — Playbook งานเกม Roblox (Rojo + Luau)

โครงคงที่อยู่ในไฟล์นี้ · ประวัติงานแต่ละรอบ + ปัญหาที่เจอสะสมใน **`casebook.md`** (ข้างไฟล์นี้)

> เกิดจาก session 2026-12-15 (12:46–20:12) ที่สร้าง roblox_spike Phase 1–3 ทั้งวันบนเครื่องที่ **ไม่มี Roblox Studio**
> retro: `~/oracle/ψ/incubate/bigbang1102/roblox_spike/retrospectives/2026-12/15/20.12_roblox-controlled-rebuild-phase1-3.md`

## Step 0: Init (เริ่มทุกครั้ง)

```bash
date "+🕐 %H:%M %Z (%A %d %B %Y)"
cd /c/git/roblox_spike && git status --short | head -20 && git log --oneline -5
head -60 "$HOME/.claude/skills/awaken-roblox/casebook.md"
```

1. **อ่าน git ก่อนเสมอ** — user commit/push เองระหว่าง turn และเคยย้อนบทสนทนา (rewind) ไฟล์บนดิสก์อาจไม่ตรงกับที่จำได้
2. อ่าน casebook (รอบล่าสุดอยู่บนสุด) + หัวข้อที่เกี่ยวในเอกสาร audit ของ repo
3. งานแตะ gameplay → อ่าน design doc + audit section ที่เกี่ยวก่อนแก้ (repo บังคับไว้ใน design §21)

## สภาพแวดล้อม (เครื่องนี้)

| อะไร | ที่ไหน / อย่างไร |
|---|---|
| Repo | `C:\git\roblox_spike` (origin `bigbang1102/roblox_spike`, `main`) |
| Rojo 7.7.1, luau-lsp 1.71.0 | ผ่าน rokit ที่ `~/.rokit/bin` — Bash ต้อง `export PATH="$HOME/.rokit/bin:$PATH"` ก่อน |
| Roblox type defs | `globalTypes.d.luau` จาก luau-lsp tag 1.71.0 (`scripts/globalTypes.d.luau`) — **ไม่ได้เก็บถาวร** อยู่ใน scratchpad ของ session เก่า; หายแล้วต้องโหลดใหม่ (ขออนุญาต user ก่อนดาวน์โหลด) ไฟล์นี้ไม่มี `Enum.KeyCode.Unknown` |
| Roblox Studio | **ไม่มี** (ตรวจ 2026-12-15: ไม่มี command, `%LOCALAPPDATA%\Roblox`, registry, AppX) → runtime ทดสอบไม่ได้ |
| Blender | 4.5.18 LTS portable `C:\Users\Dev\tools\blender\blender-4.5.18-windows-x64\blender.exe` (ไม่อยู่ใน PATH) |
| Python | 3.11 ไม่มี numpy/Pillow — tools ใช้ standard library ล้วน |
| ภาพ preview | `python tools/presentation/build.py` (`--data` = เฉพาะข้อมูล) → `docs/assets/previews/*.png`; mesh: Blender headless (ด้านล่าง) |

### คำสั่งมาตรฐาน (รันและรายงาน output จริงทุกรอบ)

```bash
export PATH="$HOME/.rokit/bin:$PATH"; S=<scratchpad>; D=<path ของ globalTypes.d.luau แบบ cygpath -m>
rojo build -o "$S/build.rbxlx"                                   # ห้าม build ลง repo (gitignore *.rbxlx แต่ไม่ต้องเสี่ยง)
rojo sourcemap default.project.json -o sourcemap.json            # sourcemap.json ถูก gitignore
luau-lsp analyze --platform roblox --sourcemap sourcemap.json --definitions "@roblox=$D" src
luau-lsp analyze --platform roblox --definitions "@roblox=$D" tools/studio
"/c/Users/Dev/tools/blender/blender-4.5.18-windows-x64/blender.exe" --background --factory-startup --python tools/blender/build_ws_mesh.py [-- --no-render --no-export]
```

## กติกาที่ user ตั้งไว้ (เด็ดขาด)

1. **ห้าม commit / push / แตะ Git index** (ห้าม reset, checkout, unstage) — user commit เอง
2. **ห้ามบอกว่า "Studio verified" / "เล่นผ่าน" / "เหมือนเป๊ะ" / "feel ดีแล้ว"** ถ้ายังไม่ได้รันใน Studio จริง — ทุกผลต้องแยก 3 ชั้น: *ผ่านจากเครื่องมือ* / *ตรวจจากโค้ด (check ยังไม่เคยรัน)* / *ต้องลองใน Studio*
3. รายงาน **คำสั่ง + output จริง** ของ build/analyze (รวมรอบที่ fail ก่อนแก้)
4. ห้ามข้าม Phase ที่ยังไม่อนุมัติ, ห้ามสร้าง 18 ตัวละคร / 100 ด่านก่อนสั่ง, ห้ามลบ `legacy/`
5. ห้ามเรียก placeholder / blockout / preview kit ว่า final — ทุกชิ้นติดป้าย และลงใน `docs/assets/asset-manifest.md`
6. **IP ต้นฉบับเท่านั้น**: อ้างอิง "ความรู้สึกการเล่น" ของ The Spike ได้ แต่ห้ามลอกชื่อ ตัวละคร ภาพ เสียง asset; ค่า feel ต้องบอกว่าเป็นการเดาเพื่อให้เทียบ ไม่ได้วัดจากเกมต้นฉบับ
7. ดาวน์โหลดอะไรต้องขออนุญาตในแชทก่อน (rokit/rojo/luau-lsp, Blender ได้รับอนุญาตแล้ว)
8. ค่า gameplay ทุกตัวอยู่ใน config + มี debug view; ระบบที่ยังไม่มีให้แสดง "ยังไม่เปิด" และ**ห้ามทำปุ่มที่ดูกดได้แต่ไม่มีผล**
9. ไม่มีระบบบันทึก → บอกชัดว่า "เฉพาะ session" (เช่นทีม) ห้ามทำให้ดูเหมือนเซฟถาวร
10. ห้ามรัน `rojo serve` / server ค้างเอง — ให้คำสั่งกับ user
11. ภาษาไทย กระชับ; ข้อความปิดต้องมี: ไฟล์ที่แก้, แก้อย่างไร, output build/analyze, ข้อจำกัด, สิ่งที่ต้องลองใน Studio, git status

## แผนที่สถาปัตยกรรม (สรุป — รายละเอียดใน README/audit ของ repo)

| ส่วน | หลักการ |
|---|---|
| Boot | `ServerBootstrap`: Remotes.Init → `RuleChecks.Run()` (ไม่ผ่านครบ = `ServerBoot = FAILED`, error, ไม่โหลด service) → FeelPresets → Loader (`SERVICE_ORDER` ต้องตรงโฟลเดอร์, fail-fast) |
| Server ตัดสินลูก | `ActionService` ตรวจทุก request (type, rate, state, reach, timing, touches, airborne) → `BallService` เป็นเจ้าของลูก; client ขอได้อย่างเดียว |
| Movement validation | `MovementService`: speed budget, vertical curve (teleport ขึ้น/ลง/ลอย), **`CanHit` ตรวจตำแหน่งปัจจุบันใน call เดียวกับที่ใช้ตี**, tracking เริ่มที่จุดที่ server วาง (`BeginTracking`) |
| Presentation | `ActionPresentation` ledger กันท่าเล่นซ้ำ (request id / attempt id); `KeyframePlayer` เล่น clip ข้อมูลบนทุก client; `RigAnimation` สำหรับ asset clip; AssetRegistry = key → asset/procedural |
| Feel | `FeelPresets` เขียนค่าลง `PhysicsConfig`/`ActionConfig` (ไม่ freeze ชั้นบนสุด) server เลือก → attribute `FeelPreset` → client ตาม → rebuild ทีม |
| กล้อง | `CameraFraming` pure (มอง -Z เสมอ) + preset Standard/Close/Wide |
| ล็อบบี้/ทีม | PLAY ปุ่มเดียว → หน้าเลือกโหมด (`LobbyConfig.Modes`); หน้า Team → `SessionRequest SetTeam` → `TeamLoadout.Validate` → attribute `TeamLoadout` (session only); เวทีโชว์ทีมด้วย client clone จาก `ReplicatedStorage.LobbyRoster` |
| สนามซ้อม | `NewBall` (Normal/Serve/Receive/Spike) → `MatchService:NewPracticeBall`; ลูกป้อนเซต `ActionService:FeedSet` + `ReservedFor` ให้ AI ไม่แย่ง |
| AI | `TeamPlanner` (ต้นทุนเวลา + bonus ตำแหน่ง), เหตุผลใน attribute `AIReason` |

## ⚠️ Gotchas (เจอจริง — อย่าพลาดซ้ำ)

### 1. Test ของ gate ต้องทำตามลำดับของผู้โจมตี (ความผิดพลาดหลักของ 2026-12-15)
เคย: check vertical teleport เรียก validator (`body.step()`) **ก่อน** `Submit` ทุกครั้ง → รายงานว่าครอบคลุม แต่ race "วาร์ปแล้วตีในเฟรมเดียว" ผ่านได้ (reviewer เจอ)
ต้อง: เขียน check ที่เปลี่ยน state แล้วส่ง action ทันที **ไม่มี** validator tick คั่น + check คู่ที่ input ถูกกติกาต้องผ่าน (กัน gate ที่ปฏิเสธทุกอย่าง) และห้ามใช้คำว่า "ครอบคลุม/ป้องกันแล้ว" จาก check ที่ทดสอบแค่กฎ

### 2. RuleChecks block การ boot → ต้อง deterministic
ห้าม `task.wait` รอเวลาจริงใน check; อ่าน state แทน (เช่น `ActionService:PendingExpiresAt`) ใช้ simulated clock (`newBody`) สำหรับ movement; สำรอง/คืน config ที่ check แก้ (FeelPresets.Apply("Current") ใน cleanup, ลบ skill ทดสอบหลังใช้)

### 3. Luau / luau-lsp strict ที่เจอบ่อย
- `button.Activated:Connect(fn)` ที่ `fn: () -> ()` → error `(InputObject, number) -> ()` → ห่อ `function() fn() end`
- `local x = cond and a or b` / `a or b` ที่ a เป็น optional → type แปลก `(T?) & ~false` → แยกเป็น `local x: T? = nil; if ... then x = ... end`
- `function f(..._: unknown)` เป็น syntax error → ใช้ `...: unknown`
- `expect(a and b and c, ...)` เมื่อมีตัว optional → `boolean?` → ใช้ `~= nil`
- iterate table literal ที่ไม่มี indexer → ใส่ type `{ [string]: string }`
- closure จับตัวแปร optional ที่ narrow แล้ว → ยัง `could be nil` → copy ลง local ก่อน (`local shown = skill`)
- union ของ table literal ที่ field ไม่ครบ → ประกาศ `type Scene = {..., Landing: Vector3?}`
- import ที่ไม่ใช้ = warning (ImportUnused) ลบทิ้ง

### 4. Windows shell (Git Bash)
- heredoc ยาวมาก → "too long for one argument" → เขียน script ลง scratchpad ด้วย Write แล้ว `python -I file.py`
- `python -I` **ไม่สน `PYTHONIOENCODING`** → พิมพ์ไทยแล้ว cp1252 พัง → `sys.stdout.reconfigure(encoding='utf-8')`
- Bash `fork: Permission denied` เกิดสุ่ม → รันซ้ำ ไม่ใช่บั๊กโค้ด
- `cmd //c mklink` กับ path ที่มี `ψ` พัง → ใช้ PowerShell `New-Item -ItemType Junction`
- grep หลาย pattern แบบ `"a:b"` แล้วตัดด้วย `${p%%:*}` พังเมื่อชื่อฟังก์ชันมี `:` (`Service:Func`) → อย่าใช้ `:` เป็นตัวคั่น

### 5. Patch ไฟล์
ใช้ Python patch แบบ `assert s.count(old) == 1` ทุก anchor — ถ้า assert ล้ม จะไม่เขียนอะไรเลย (เคยช่วยกันเขียนผิดที่หลายครั้ง) ไฟล์ที่ user อาจแก้/commit ไปแล้ว → `git diff -- <file>` ก่อน Write ทับ

### 6. Roblox engine behavior ที่ต้องจำ
- `table.freeze` ตื้น: field ในตารางลูกแก้ได้; FeelPresets จึงต้องไม่มีโค้ดไหนจับค่าเป็น local ตอน load (เช่น `local G = PhysicsConfig.BallGravity` — ค่าแบบนี้ห้ามอยู่ใน preset)
- `ContextActionService` ที่ return `Sink` กินปุ่มจอย → GUI selection ใช้ไม่ได้ → return `Pass` เมื่ออยู่นอกสนาม/เปิดเมนู (`InputController:SetMenuOpen`)
- `Players.CharacterAutoLoads = false` → StarterGui ไม่ถูก copy → สร้าง ScreenGui ในโค้ด
- server วาง model ต่างกันต่อผู้เล่นไม่ได้ → server สร้าง roster ใน ReplicatedStorage แล้ว client clone เอง
- RemoteEvent ส่งตามลำดับ (แม้ต่าง instance) แต่ ledger ควรรับลำดับสลับได้อยู่ดี
- Animator ต้องสร้างโดย server เพื่อให้ track replicate; Motor6D.Transform ไม่ replicate → ทุก client เล่น keyframe เอง
- client เป็น network owner ของตัวละครตัวเอง → ตำแหน่งเป็น "คำอ้าง" ต้อง validate และต้องเริ่ม tracking จากจุดที่ server วาง

### 7. Blender (bmesh)
- index ของ face ใน bmesh **ไม่ใช่ลำดับที่สร้าง** (slot ถูก reuse) → ใช้ `faces.layers.int` ติดป้ายแทน; ตรวจด้วย assert "ไม่มี vertex ข้ามฝั่ง"
- เปิดดูภาพ render เองทุกครั้งก่อนรายงาน (`docs/assets/previews/ws-mesh-*.png`)
- export FBX แล้ว import กลับใน Blender เปล่าเพื่อตรวจ (armature, bone, skin modifier, ขนาด)

### 8. ขอบเขตเปลี่ยนกลาง turn
user มักส่งข้อกำหนดใหม่ระหว่างทำงาน → อัปเดต task list ทันที, ข้อความใหม่กว่าชนะ (เช่น "เปิดเฉพาะสนามซ้อม" ปิด Tutorial ใน UI แต่เก็บโค้ด), และสรุปในข้อความปิดว่าทำตามข้อกำหนดชุดไหน

## Workflow ต่อรอบงาน

1. Step 0 → update_plan
2. อ่านโค้ด/เอกสารที่เกี่ยว → patch (Python assert anchors) → `rojo build` + analyze (`src` และ `tools/studio`) → แก้จน exit 0
3. เพิ่ม/แก้ **RuleChecks ที่ทดสอบพฤติกรรมจริง** (ผ่านโค้ด service จริง + fake รอบนอก) — นับจำนวน check ใหม่แล้วอัปเดตทุกที่ที่อ้าง "N/N passed" (audit §7.5, §9.0, playtest doc)
4. งานภาพ → สร้าง preview/render แล้ว **เปิดดู** ก่อนพูดถึงรูปร่าง
5. อัปเดต audit (หัวข้อรอบใหม่ 7.x), playtest doc (10 นาทีแรก + checklist เต็ม + ตารางความเห็น), README, asset-manifest
6. รายงานแบบ 3 ชั้น + git status; ไม่ commit
7. บันทึกรอบลง `casebook.md` (บนสุด)

## ไฟล์ในสกิลนี้
- `SKILL.md` — playbook (ไฟล์นี้)
- `casebook.md` — ประวัติแต่ละรอบ (ใหม่สุดบนสุด) + เรื่องที่ยังค้าง
