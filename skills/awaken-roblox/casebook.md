# Casebook — roblox_spike (ใหม่สุดอยู่บนสุด)

## สถานะล่าสุด (2026-12-16 รอบ 7 — ดูรอบที่ 7; ด้านล่างคือสถานะ 2026-12-15 20:15)

- HEAD `0a3bf22` (user commit + push แล้ว) — working tree สะอาด
- **ยังไม่เคยรันใน Roblox Studio เลย** (Phase 1–3 ทั้งหมด) · RuleChecks 23 ชุดยังไม่เคยรัน และ check ที่ fail จะทำให้ server ไม่ boot → ถ้า user ส่ง `[S:Checks] FAIL` มา แก้ check/โค้ดตามนั้น (ชั่วคราว `SliceConfig.RunRuleChecks = false`)
- คู่มือที่ user จะใช้: `docs/testing/2026-12-15-evening-playtest.md` (A = 10 นาทีแรก, B = เต็ม, C = ตารางความเห็น)
- ค้าง: import `assets/characters/ws_base/WS_Base.fbx` ด้วย `tools/studio/SetupImportedAthlete.luau` (ไม่เคยรัน), ทาง Bone ของ KeyframePlayer ไม่เคยทดสอบ, ค่า Trial / camera preset ต้องปรับจากตาราง C

## รอบที่ 8 — 2026-12-16: Visual Quality Gate — skinned mesh RYU/KAI/MIKA + แก้ framing (ไม่มี Studio)
- ขอ: เลิกใช้ primitive เป็นงานภาพหลัก → skinned mesh 3 ตัวใน Blender 4.5 + UV/texture + render Cycles + FBX; แก้ framing (Header 78/Footer 88, TeamHeightByCharacter KAI 6.61, X ±3.05, Yaw ±10 หันเข้ากลาง); ห้ามแตะ gameplay/VFX/ทีม/สนามซ้อม
- framing: `LobbyFraming.CentreCharacter()` อ่าน `ControlPosition` + `TeamLoadout`; `LobbyController` relayout ป้ายเมื่อตัวกลางเปลี่ยน; `lobby_preview.py` เรนเดอร์ 9 ภาพ (3 ความละเอียด × ตัวกลาง 3 ตัว) + ตรวจหัวล้ำ Header/ป้ายชน (exit 1); RuleCheck 19 ตรวจ Yaw หันเข้า (`Offset.X * Yaw < 0`)
- pipeline ตัวละคร (`tools/blender/build_lobby_athletes.py` + `sdf.py` `anatomy.py` `athlete_parts.py` `athlete_paint.py`): SDF numpy (smooth min/max) บน voxel → **openvdb ที่มากับ Blender** (`FloatGrid.copyFromArray` + `convertToPolygons`) → decimate → weight จาก joint blend → LBS unpose จากท่าปั้น (แขนกาง 22°) กลับ bind → เสื้อผ้า = shell รอบ SDF ผิว → bake EMIT (position/normal/piece id ต่อ face corner) + AO → ระบายสีด้วย numpy (เลขเสื้อจากฟอนต์ในตัว Blender) → join เป็น Body/Kit/Hair → FBX (ฝัง texture) → render Cycles + ภาพล็อบบี้ด้วยกล้องเกม (port จาก lobby_preview.compute)
- gotchas (เจอจริง):
  - Blender decimate + vertex group: group = จุดที่ "จะถูก decimate" — invert แล้วทั้งตัวหาย → ใช้ uniform collapse
  - grid SDF ต้องเผื่อ reach ของ union shape (shape เขียนค่าแค่ใน bounds ของมัน) ไม่งั้นเสื้อ (offset ออกไป ~0.05–0.1) ถูกตัดเป็นรูที่หน้าอก → `Grid(reach=...)`
  - Blender script error แล้ว exit 0 → ห่อ main ด้วย try/`os._exit(1)`
  - bake AO ใช้ทุก object ใน scene (ผม/ชุดบังผิว = ดี) แต่ noise → blur 2 รอบ
  - smart_project บน shell เสื้อ: ผิวด้านในกิน UV ครึ่งหนึ่ง → ติด attribute `inner` (normal·∇SDF < 0) แล้ว scale UV ราย island (union-find จาก UV ที่ตรงกัน) แล้ว pack ใหม่ — อย่า scale geometry ก่อน unwrap (ขอบ island ยืดเละ)
  - LBS จากท่าแขนกาง 45° ทำไหล่เป็นแผ่นแบน ("shoulder pad") → ลดเป็น 22° + Shoulder blend 0.44 (ยังเหลือบ้าง)
  - camera `to_track_quat('-Z','Y')` (ไม่ใช่ 'Z' — ภาพกลับหัว); พิกัดเกม→Blender (x,y,z)→(-x,z,y) ต้องใช้กับฉาก/ไฟด้วย (ฉากแรกผนังอยู่หน้ากล้อง)
  - FBX/blend ต่อตัว ~9 MB / 7 MB
- รอบนี้ไม่ได้ import ใน Studio: SetupImportedAthlete ยังเขียนไว้สำหรับ WS_Base (ชื่อ mesh ไม่ตรงชุดใหม่)
- รอบ 8b (2026-12-17 "ทำต่อเลย"): ไหล่แผ่น → trapezius 2 ท่อนโค้ง + ก้อนครอบไหล่ (UpperTorso) + offset เสื้อไหล่/แขนใกล้กัน (0.026/0.022); ลำตัว V (ribcage/abdomen/waist แคบลง, lats ขึ้น); สนับเข่าเป็นเบาะหน้า + ร่อง; ผม: blend k ของ lock 0.014–0.02 (ไม่ใช่ 0.035–0.05) + cap บางลง → เห็นเป็นช่อ, lock บนกระหม่อมต้องวางตามผิวหัว (ไม่งั้นเป็นปุ่มกลม); ไฟเติมจากฝั่งกล้องในภาพล็อบบี้; สำเนา texture `_1024.png` สำหรับ Roblox
- เทคนิคตรวจเร็ว: `--stage skin --quick` (~10 วิ) ดูรูปทรงผิว, `--stage geometry` (~3 นาที/ตัว) ดูผม/หน้า ก่อน build เต็ม (~5 นาที/ตัว + render)

## รอบที่ 7 — 2026-12-16 14:26–: Phase 1 ล็อบบี้ (ตัวละคร → แสง → ไอคอน) โดยไม่มี Studio
- สถานะเริ่ม: HEAD `788ca28` (user commit "seen in Studio" มาจากเครื่องอื่น — เครื่องนี้ยังไม่มี Studio) · คำขอให้ "เปิด build ใน Studio เก็บภาพก่อน/หลัง" ทำไม่ได้ → ใช้ภาพ offline แทนและบอกตรง ๆ
- ทำ: `tools/presentation/showcase.py` (ผม/สี/แว่น/ความสูง/ท่ายืนต่อตัว → `Generated/LobbyShowcaseData.luau`), `lobby_preview.py` (port กล้อง `LobbyFraming` + กล่อง UI, อ่านค่าจาก LobbyConfig ด้วย regex), athlete หน้า/มือ (97 prims), LobbyConfig.Camera ใหม่ (HeaderHeight/FooterHeight/MaxWidthStuds, Showcase.Yaw), LobbyService ใช้ pose จากข้อมูล + `Model:ScaleTo` + แสง Hero/เงา Key + ปลายทางเดินสนาม, ไอคอน Mail/Settings, RuleCheck 19 ตรวจข้อมูล look
- วิธีหามุมแขน: coordinate descent บน athlete.solve ให้ศอก/ข้อมือ/ปลายนิ้วถึงเป้า (สคริปต์ scratch) — ผลแรกไม่สมมาตร ต้องเริ่มจากค่ากระจกของอีกข้าง
- เรียนรู้: ภาพ "ก่อน" ต้องสร้างจากไฟล์ของ HEAD (`git show HEAD:...` ลง scratch) ไม่ใช่ไฟล์ที่แก้แล้ว — รอบนี้เกือบส่งภาพก่อนที่มีหน้า/มือใหม่ไปแล้ว
- ระหว่างทำ มีคนแก้ `docs/game-blueprint.html`, design spec และเพิ่ม `docs/superpowers/specs/2026-12-16-contact-rules.md` พร้อมกัน → ไม่แตะ

## รอบที่ 6 — 2026-12-15 17:23–20:01: gameplay feel + สนามซ้อม + ล็อบบี้ v2
- ขอ: feel ใกล้ The Spike (กล้อง 2 preset, feel preset Current/Trial, AI debug, tutorial spike, VFX ง้าง/กระทบ/พุ่ง, ลด shake/flash) → กลาง turn เปลี่ยน 2 ครั้ง: ล็อบบี้โชว์ทีมจริง + หน้า Team + PLAY ปุ่มเดียว → เปิดเฉพาะสนามซ้อม + เลือกคุม WS/ME/SE + ลูกใหม่ต่อเนื่อง
- ทำ: `CameraFraming` + preset Standard/Close/Wide · `FeelPresets` · `AIReason` + `ReservedFor` · `ActionService:FeedSet` + `MatchService:NewPracticeBall` (Enter/Select, เมนู P/Start) · `TeamLoadout` + หน้า Team (session only) + `LobbyRoster` clone ฝั่ง client · ปุ่มจอยใน UI (CAS Pass) · ท่าตบมีช่วงง้าง + trail มือ + hit-stop 0.03 · ขอบลูก/วงจุดตก AlwaysOnTop · RuleChecks 20–23
- เรียนรู้: ฟังก์ชัน drill ต้องใช้ได้ทั้งฝั่งเครื่องยิงลูกและทีม AI (ตอนแรก Feed ต้องการ "machine" → ในสนามซ้อมที่มีทีม AI ไม่เคยป้อน) แก้ก่อนส่ง

## รอบที่ 5 — 17:01: สกิลทดลอง WS + Phase 3 ต้นแบบ
- `SkillConfig` (Passive/Active/Ultimate + TierSlots + TrialSkill), `SkillService` (server ตัดสินทั้งหมด), HUD/aura/impact tier SKILL, ล็อบบี้ + Tutorial 3 ขั้น, RuleChecks 16–19
- เรียนรู้: Tutorial นับ "เสิร์ฟอัตโนมัติเพราะหมดเวลา" เป็นการเสิร์ฟของผู้เล่น → ต้องเช็ค `AttemptId` (มีเฉพาะการกดจริง)

## รอบที่ 4 — 15:31–16:30: Phase 2 presentation slice + trusted initial position
- สนาม preview kit (Python → Luau data), WS blockout (`AthleteBuilder`), keyframe clips (`KeyframePlayer`), VFX T1/T2, renderer Python ของตัวเอง, Blender 4.5.18 (ตรวจ SHA-256) → skinned mesh FBX/GLB/blend + Studio setup script
- trusted initial position: `BeginTracking` ทันทีหลัง `AssignCharacter`, `Prune` แทน `Reset`, ตัวที่ไม่เคยถูกวางถูกย้ายไป spawn
- เรียนรู้: bmesh face index ≠ ลำดับสร้าง (ภาพแรกแขนขาแตก) → ใช้ int layer

## รอบที่ 3 — 15:12: High จาก reviewer — action เกิดก่อน movement validation
- เพิ่ม `MovementService:CanHit` (Certify ตำแหน่งปัจจุบันใน call เดียวกับที่ตี), `unverified` lock ระหว่าง grace, human ไม่มี tracker = ตีไม่ได้, SameSwing สมมาตร, RuleChecks 13–14
- **ความผิดพลาดของผม**: check รอบก่อนรัน validator ก่อน Submit เสมอแล้วบอกว่าครอบคลุม → Gotcha #1

## รอบที่ 2 — 14:36: dedupe ท่า, vertical teleport, boot gate
- ledger request/attempt id, กฎเส้นโค้งกระโดด (air lock / settle), `MustStopBoot`
- ข้อจำกัดที่รายงานไว้: วาร์ปขึ้น ≤ ~5 studs แยกไม่ออกจากก้าวแรกของการกระโดด, lag แบบค้างแล้วมาเป็นก้อน > 0.1 s เสียการตีของการกระโดดครั้งนั้น

## รอบที่ 1 — 12:46–14:30: Phase 1 vertical slice + แก้ 7 ข้อ
- ติดตั้ง rokit/rojo/luau-lsp, Loader fail-fast, block/spike/dive ต้องลอย/อยู่พื้นตอน contact, Animator จาก server, MovementService, RuleChecks 1–8, Studio checklist ใน audit §9
