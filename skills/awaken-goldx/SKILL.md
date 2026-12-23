---
name: awaken-goldx
description: "งาน dev app GoldX-Mobile (Flutter/GetX, gold trading/saving) — ตั้ง environment Windows ใหม่, ไล่แก้บัค light theme (สีตก), งาน UI/business-logic ทั่วไป. Playbook + casebook สะสมความรู้ต่อบัค/หน้าจอ. Trigger: /awaken-goldx, 'GoldX', 'แก้ light theme', 'สีตก', 'gold_x_core', 'skeleton', 'Skeletonizer', 'thisGoldPlus', 'หน้านี้เปิดจากไหน', 'KYC', 'remark แลกทอง', 'หมายเหตุ POS', 'price socket', 'ราคาเรียลไทม์', 'fee socket', 'moneywallet', 'document-process', 'Chuck', '.g.dart', 'build iOS', 'Mac mini', 'guest เข้าสู่ระบบ', ชื่อไฟล์ .dart ในโปรเจค. ใช้เฉพาะงาน GoldX-Mobile — คนละระบบกับ red ERP (ดู /awaken-report, /awaken-form, /awaken-excelgen)."
installer: create-shortcut
created_at: 2026-09-16T17:40:00+07:00
---

# /awaken-goldx — Playbook งาน GoldX-Mobile (Flutter)

Skill สำหรับงาน **GoldX-Mobile เท่านั้น** — แอป gold trading/saving เขียนด้วย Flutter + GetX (state management)
คนละระบบกับ red ERP ทั้งหมด (JSP/Java) — อย่าปนกับ awaken-report/awaken-form/awaken-excelgen

โครงคงที่อยู่ในไฟล์นี้ · ความรู้ต่อบัค/หน้าจอ/เคส สะสมใน **`casebook.md`** (ข้างไฟล์นี้)

> เกิดจาก session 2026-09-14 ถึง 2026-09-16 ที่ตั้ง Flutter env บน Windows สดทั้งเครื่อง + ไล่แก้ light-theme color-drop bug — เจอ pattern ซ้ำหลายจุด บันทึกไว้กันคนถัดไปเสียเวลาสืบใหม่
> อัปเดต 2026-10-21: เพิ่ม Gotcha 14–19 + หัวข้อ "กติกาที่ user ตั้งไว้" + ไฟล์ **`backend-and-tools.md`** (แผนที่ backend/DB/socket/Mac) + casebook ช่วง 09-25 → 10-21 · skill นี้ Codex เห็นด้วยผ่าน junction `C:\Users\Dev\.codex\skills\awaken-goldx` (auto-memory ของ Claude ไม่ถูกแชร์ ความรู้ร่วมต้องอยู่ในไฟล์ของ skill นี้)

## Step 0: Init (เริ่มทุกครั้ง)
```bash
date "+🕐 %H:%M %Z (%A %d %B %Y)" && cat "$HOME/.claude/skills/awaken-goldx/casebook.md" 2>/dev/null | head -80
```
อ่าน casebook ก่อนเสมอ — ถ้าหน้า/บัคที่จะทำเคยเจอแล้ว จะรู้ pattern ทันทีไม่ต้องสืบใหม่
ถ้างานแตะ **backend / DB / socket / ราคา / fee / build iOS** → อ่าน `backend-and-tools.md` (ข้างไฟล์นี้) ก่อน grep/query แรก; ถ้า user บอกว่า "แก้แล้วจอไม่เปลี่ยน" หรือ Chuck มีฟิลด์แต่จอว่าง → Gotcha 14 ก่อนอย่างอื่น; ก่อนเริ่มงาน GoldX ทุกครั้งอ่านหัวข้อ "กติกาที่ user ตั้งไว้" ด้านล่างด้วย

**Gate 0 สำหรับงาน UI ที่แตะหลายหน้า (batch / ส่ง subagent)** — ทำก่อนลงมือและก่อนรายงานว่า "เสร็จ": (1) หน้าเหล่านั้น**เข้าถึงได้จริง**บน build ที่ user เทสไหม → Gotcha #12 (แผนที่ใน casebook "แผนที่เข้าถึงหน้า"); (2) แอปมี **convention เดิม**สำหรับสิ่งที่กำลังจะสร้างอยู่แล้วไหม (mock/placeholder/loading/ชื่อ) → `grep` ก่อนเขียน prompt แรก → Gotcha #13. ข้ามสองข้อนี้ = เสียงาน 23/39 ไฟล์มาแล้ว (2026-09-24)

## สภาพแวดล้อม (โครงสร้าง repo + tooling)

| อะไร | ที่ไหน |
|---|---|
| **Source repo หลัก** | `C:\git\GoldX-Mobile` (branch หลักที่ใช้พัฒนา: `develop`, มี feature branch แยกเช่น `feature/training_flutter`) |
| **Shared package (คนละ repo!)** | `C:\git\gold_x_core` — widget กลาง (AppText, AppButton, GgwFormXxx, theme, ฯลฯ) ที่ GoldX-Mobile ดึงมาใช้ผ่าน git dependency ใน `pubspec.yaml` (`ref:` ชี้ tag — ณ 2026-10-21 = `v1.0.74` ดูค่าจริงใน `pubspec.yaml` ทั้ง `dependencies` และ `dependency_overrides`) |
| **Flutter SDK** | จัดการผ่าน **FVM** (`C:\fvm\fvm\fvm.exe` หรือหลัง PATH ตั้งแล้ว `fvm`) — version pin `3.27.4` ใน `.fvmrc` ทั้งสอง repo |
| **Emulator** | Android Studio → Device Manager → AVD ชื่อ `Pixel 8`, API 34 (Android 14), Google Play |
| **JDK สำหรับ Gradle** | **ต้องเป็น JDK 17** ไม่ใช่ JDK ล่าสุด — ดู Gotcha ด้านล่าง |
| **Backend / DB / socket / Mac build (อ่านอย่างเดียว)** | repo backend ที่ user clone ไว้ใต้ `C:\git\` (moneywallet, document-process, trading-service, micro-lib, …), DB DEV, socket 4 ตระกูล, เครื่อง Mac build iOS (`ssh max`) → **`backend-and-tools.md`** (ข้างไฟล์นี้) |
| **Codex** | เห็น skill นี้ผ่าน junction `C:\Users\Dev\.codex\skills\awaken-goldx`; auto-memory ของ Claude **ไม่ถูกแชร์** → ความรู้ที่ต้องใช้ร่วมกันเขียนลง `SKILL.md` / `casebook.md` / `backend-and-tools.md` เท่านั้น |

### ตั้ง environment ใหม่ตั้งแต่ศูนย์ (ถ้าเครื่องยังไม่มี)
1. `winget install -e --id Google.AndroidStudio --silent --accept-package-agreements --accept-source-agreements` (ต้องใช้ `dangerouslyDisableSandbox: true` เสมอ — ดู Gotcha)
2. ดาวน์โหลด FVM standalone จาก `https://github.com/leoafarias/fvm/releases/latest` (ไฟล์ `fvm-<ver>-windows-x64.zip`) แตกไปที่ `%LOCALAPPDATA%\fvm\fvm\`, เพิ่ม PATH
3. `fvm install 3.27.4` แล้ว `cd` เข้า `GoldX-Mobile` รัน `fvm flutter pub get`
4. ลง JDK 17: `winget install -e --id EclipseAdoptium.Temurin.17.JDK --silent --accept-package-agreements --accept-source-agreements`
5. ตั้ง `%USERPROFILE%\.gradle\gradle.properties` (สร้างใหม่ถ้ายังไม่มี): `org.gradle.java.home=C:/Program Files/Eclipse Adoptium/jdk-17.x.x.x-hotspot` (**ใช้ forward slash** กัน escape พัง — ดู Gotcha)
6. เปิด Android Studio ครั้งแรก รอ Setup Wizard โหลด SDK, accept license
7. โหลด Android cmdline-tools ถ้า `flutter doctor` บอกขาด: ดาวน์โหลด `commandlinetools-win-<build>_latest.zip` จาก Google, แตกไปที่ `%LOCALAPPDATA%\Android\sdk\cmdline-tools\latest\`
8. `flutter doctor --android-licenses` — ใช้ `cmd /c "flutter.bat doctor --android-licenses < yesfile.txt"` (redirect จากไฟล์ ไม่ใช่ pipe ธรรมดา ถึงจะป้อน stdin ได้จริง)
9. สร้าง AVD ผ่าน Android Studio Device Manager (Pixel 8, API 34, Google Play — **อย่าเลือก API preview ล่าสุดสุดๆ อย่าง CinnamonBun**, เลือกเวอร์ชัน stable ที่ใช้แพร่หลาย)

## ⚠️ Gotchas (เจอจริง เสียเวลาไปเยอะ อย่าพลาดซ้ำ)

### 1. Sandbox บน Windows มองไม่เห็นเครื่องจริง
คำสั่งติดตั้ง/เขียนไฟล์ระบบ (winget, download+extract, แก้ PATH/env var) **ต้องรันด้วย `dangerouslyDisableSandbox: true` เสมอ** ไม่งั้นไฟล์ที่สร้างจะอยู่คนละ filesystem view ที่ user มองไม่เห็นเลย (แม้ reboot ก็ไม่หาย) — ยืนยันได้ด้วยการสร้างไฟล์ทดสอบชื่อเฉพาะบน Desktop แล้วถาม user ว่าเห็นไหม

### 2. Gradle + JDK ล่าสุดชนกัน
โปรเจค pin Gradle 8.12 (ดู `android/gradle-wrapper.properties`) ซึ่ง**ไม่รองรับ JDK 25+** (Gradle 9.1.0 ถึงจะรองรับ) — ถ้าเครื่องมีแต่ JDK ใหม่ล่าสุด Gradle daemon จะสตาร์ทไม่ขึ้น (`A problem occurred starting process 'Gradle build daemon'`)
**วิธีแก้ที่ถูก**: pin JDK17 ผ่าน `~/.gradle/gradle.properties` (global, user-level) **ห้ามแก้ `android/gradle.properties` ในโปรเจค** (จะ hardcode absolute path เฉพาะเครื่องนี้ ไป push ขึ้น repo จะพัง teammate คนอื่น)

### 3. `${flutter_run_target}` ต้องมี `--flavor` คู่กับ `-t` เสมอ
ดูรายละเอียดเต็มใน `SETUP.md` ของ repo เอง (มีอยู่แล้ว ไม่ต้องเขียนซ้ำที่นี่) — สรุปสั้น: `--flavor` คุม bundle id/Firebase, `-t lib/main_xxx.dart` คุม API endpoint, ใส่ไม่ครบคู่ได้ค่าผิดแบบไม่มี error เตือน

### 4. RAM หมดเพราะ Gradle daemon เก่าค้างจากหลายโปรเจค
เครื่อง dev ที่ทำหลายโปรเจคจะมี Gradle daemon (java.exe) ค้างหลาย version พร้อมกัน กิน RAM หลาย GB โดยไม่รู้ตัว — เช็คด้วย `Get-CimInstance Win32_Process -Filter "Name='java.exe'"` ดู CommandLine หา `gradle-X.X` แล้ว kill เฉพาะ version ที่**ไม่ตรง**กับที่โปรเจคปัจจุบันใช้ (เช็คจาก `gradle-wrapper.properties`) — อย่า kill ตัวที่ตรง version อาจกำลัง serve build อยู่

### 5. Git branch switch ทำงานที่ยังไม่ commit หายเงียบๆ
โปรเจคนี้มักมีหลาย branch ทำงานพร้อมกัน (`develop`, `feature/xxx`) และมี**หลาย AI session ทำงานพร้อมกันบน repo เดียวกัน** (VS Code extension chat, VS Code terminal CLI, Desktop app) — สลับ branch แล้วไฟล์ที่แก้ค้างไม่ commit จะหายจาก working tree ทันที (ไม่ error เตือน)
**ก่อนพูดว่า "แก้ X แล้ว" ต้อง grep/read ไฟล์จริงเช็คซ้ำเสมอ** อย่าเชื่อความจำ turn ก่อนหน้า ถ้าสงสัยว่างานหาย เช็ค `git log --oneline -15` + `git reflog -15` ดูว่า commit ไปอยู่ branch ไหน — ใช้ `git cherry-pick --no-commit <hash>` ดึง commit ที่ไปติดผิด branch กลับมาได้โดยไม่ต้องพิมพ์โค้ดซ้ำ

**⚠️ เขียนกฎนี้ไว้ตั้งแต่ 2026-09-21 แล้วก็ยังพลาดซ้ำอีกใน 09-23** (เสียงานไปแล้วกู้คืนบางส่วนจาก stash) — สาเหตุคือ "เดี๋ยวจะเช็ค" เป็นนิสัยลอยๆ ไม่มี trigger ชัด พังง่ายกลางเซสชันยาว **ต้องรัน `git branch --show-current && git status -sb` ทันทีเป็นคำสั่งแรกของ turn** เมื่อข้อความ user มีสิ่งเหล่านี้ (ไม่ใช่แค่ "รู้สึกว่าควรเช็ค"):
- มีคำว่า "branch" ในทุกรูปแบบ (สลับ branch, branch นี้, ลบ branch, แตก branch, merge)
- พี่พูดถึง commit/merge ที่ไม่ได้เป็นคนสั่งให้ผมทำเอง
- พี่ส่งภาพหน้าจอ git GUI (GitHub Desktop/GitKraken) ที่โชว์ชื่อ branch หรือ diff
- กลับมาทำงานต่อหลัง gap ใดๆ (compaction, ข้ามวัน, "continue")

### 6. Cross-session coordination — SendMessage ใช้ได้ไม่เท่ากันทุก session type
`ListAgents`/`SendMessage` เห็น session อื่นที่ทำงานบน repo เดียวกันได้จริง (ชื่อ pattern `goldx-mobile-XX`) แต่ **ใช้ได้จริง (ยืนยันการันตีว่าถึง) เฉพาะ session ที่ต่อ Remote Control** (เช่น terminal CLI) — ส่งไปหา VS Code extension chat panel แล้วไม่มีทางยืนยันว่าถึงจริง ถ้าไม่ชัวร์ ให้ user เป็นตัวกลาง relay ข้อความแทน (พิสูจน์แล้วว่าใช้งานได้จริงเสมอ)

### 7. แก้ shared widget ใน `gold_x_core` ต้องผ่าน local path override ก่อน publish จริง
`gold_x_core` เป็น repo แยก ต่างหาก ถ้าต้องแก้ widget กลาง:
1. เช็คว่ามี clone อยู่แล้วที่ `C:\git\gold_x_core` (branch `develop`)
2. ชั่วคราว: แก้ `pubspec.yaml` ของ GoldX-Mobile ทั้ง 2 จุด (`dependencies` + `dependency_overrides`) ให้ `gold_x_core:` ชี้ `path: C:/git/gold_x_core` แทน `git:` ref — comment บรรทัด git ไว้ ไม่ต้องลบ
3. `flutter pub get` แล้วทดสอบ — **ต้อง Hot Restart ไม่ใช่แค่ Hot Reload** ตอน dependency เปลี่ยน
4. Publish จริง: commit+push gold_x_core repo, bump version tag, เปลี่ยน pubspec.yaml กลับไปใช้ `git:` ref ใหม่ — **ขั้นนี้ต้องขอ confirm จาก user ก่อนเสมอ** (push repo แยก)
5. **ระหว่างที่ยังไม่ publish งานแก้ใน gold_x_core มองไม่เห็นสำหรับคนอื่น** (GoldX HEAD `pubspec.yaml` ชี้ `git ref v1.0.66`) — ตอนนี้ค้างอยู่: `ggw_circular_progress_indicator.dart` (เลข "3/5" ของวงกลม step หายใน light) จดไว้เป็นงานค้างเสมอ ห้ามลืม
6. **อัปเดต 2026-10-21 — ใช้ขั้นตอนนี้ครบ 1 รอบแล้ว**: เพิ่ม `middleLabel`/`onMiddle` ให้ `CustomModalBottomSheet` + ขยับกรอบเซลฟี่ใน `take_a_selfie_with_your_card.dart` (core commit `a51419e`, `version: 1.0.74`, tag `v1.0.74` — ตรวจแล้วว่าอยู่บน remote ด้วย `git ls-remote --tags origin`) → user commit แอป `bde173e6` ที่เปลี่ยน `pubspec.yaml` ทั้ง 2 จุดเป็น `ref: v1.0.74` (เหลือบรรทัดคอมเมนต์ `#  path: C:/git/Gold_x_core` ไว้) · ข้อ 5 ด้านบน (`ggw_circular_progress_indicator` เลข step) **ส่งแล้ว** (core commit `6c906bb` อยู่ใน develop) · พารามิเตอร์ใหม่ของ widget กลางทำเป็น optional (ค่าเริ่มต้น = พฤติกรรมเดิม) เพื่อไม่กระทบหน้าอื่นที่ใช้ widget เดียวกัน · ทุกครั้งที่ user สลับ pubspec เป็น `path:` ต้องเตือนให้คืนเป็น `git: ref` ใหม่ก่อน commit (เคยทำถูกใน `bde173e6`)

### 8. "แก้แล้วแต่ user บอกว่ายังพัง" → เช็คหน้าคู่ขนานก่อน อย่าโทษ hot reload/cache (เสียไป 3 รอบ 2026-09-17/18)
โปรเจคมีหน้าที่โค้ดเกือบเหมือนกันแต่คนละ flow: `register/*` vs `register_and_kyc/*` (เข้าทาง **guest→ซื้อขาย→popup KYC**) vs `kyc/*` (standalone) และ wallet-detail vs money-inprogress-detail (แผนที่เต็มใน `casebook.md` หัวข้อ B) ลำดับที่ถูก:
1. ก่อนแก้ครั้งแรก **grep token/widget ทั้ง repo แล้ว list ไฟล์ทั้งหมด** บอก user ว่ามีกี่ไฟล์
2. ถ้า user บอก "ยังพัง" ให้ถามว่าเข้าหน้านี้ทางไหน/ขอ file path จาก Flutter Inspector — โค้ดถูกในไฟล์ที่ตัวเองแก้ **ไม่ใช่หลักฐาน** ว่าหน้าที่ user เห็นใช้ไฟล์นั้น
3. ทฤษฎีที่ยังไม่พิสูจน์ (เช่น AutoSizeText, stale build) ห้ามใช้เป็นเหตุแก้โค้ด — ใช้การทดลอง 1 บรรทัด (บังคับสี) แยกสมมติฐานก่อน

### 9. Token ที่ค่า light = dark เป็นต้นตอของบั๊กสีแทบทั้งหมด
`extraColor.onDark`/`colorScheme.onPrimary` (ขาว)/`AppTextColor.whiteDefault`/`AppTextColor.black`/`GgwAppButtonColor.white|dark` (สีตัวอักษร = สีพื้น) — ตาราง token→ตัวแทนอยู่ `casebook.md` หัวข้อ A **อ่านก่อนแก้ ไม่ต้องสืบซ้ำ** และเช็ค `backgroundColor` ของหน้านั้นก่อนเลือกสีพื้น input (พื้นหน้า = `cardBackground2` → ใช้ `cardColor` ไม่งั้นกลืนพื้น)

### 10. ตรวจงานแก้ข้าม branch ด้วย identifier ไม่ใช่ประโยคเต็ม
`git show <ref>:<path> | grep -c '<identifier>'` เทียบ `HEAD` / `origin/develop` / working tree + `git stash show -p stash@{N}` — `dart format` ตัดบรรทัดยาวทำให้ grep ประโยคเต็มให้ผลลบเท็จ; **งาน uncommitted หายเงียบๆ ได้จริง** (fix เปลี่ยนรูปโปรไฟล์หายหมดทุก branch/stash — casebook หัวข้อ D) → ทุกครั้งที่ user จะสลับ branch ให้เตือนและ list ไฟล์ที่ค้าง

### 11. `develop` = โหมดมืดล้วน; อย่าใส่ตัวสลับ 2 โหมดบน develop โดยไม่ถาม
`main_app.dart` บน develop บังคับ `ThemeMode.dark` + `DarkTheme` ทั้ง `theme`/`darkTheme` ตัวสลับโหมด (`Get.isDarkMode ? ขาว : เข้ม`) ควรอยู่ branch ที่มี light mode (`feature/training_flutter`) user เคยสั่ง revert คอมมิตที่ใส่ `isDarkMode` บน develop; ยกเลิกคอมมิตที่ push แล้วใช้ `git revert` (ตรวจ `git branch -r --contains` ก่อน) ห้าม reset+force-push

### 12. ก่อนทำ UI ข้ามหลายหน้า ต้องพิสูจน์ว่าหน้านั้น "เข้าถึงได้จริง" บน build ที่ user ใช้ (เสียงานไป 23/39 ไฟล์ 2026-09-24)
route ลงทะเบียนใน `app_pages.dart` + คอมไพล์ผ่าน **ไม่ใช่หลักฐาน**ว่า user เปิดเจอ — ไล่ 3 ชั้น (โค้ดพิสูจน์ได้แค่ชั้นแรก):
1. **Build flag `AppConfig.thisGoldPlus`** (`lib/env/env_*.g.dart`): `false` บน development/preproduction/production, `true` เฉพาะ demo/uat — `grep thisGoldPlus` ได้ ปิดทั้ง: โมดูล shopping (`HomeShopping()` ใน `home_page.dart:63`; แท็บ shopping ใน bottom nav ถูกคอมเมนต์ทั้งฟังก์ชัน `_setNavBarItemGoldPlus`), สายสัญญาในหน้ารายละเอียดบัญชี (`account_controller.dart:64-84`: changeContract→edit_gold_contact→contract_review/early_close, contractDetail, transfer*, fillGoldSystem), หมวด "รอดำเนินการ" ในหน้าบัญชีของฉัน (`user_settings_controller.dart:289` ครอบ gold_tranfer_status/deposit_gold/confirm_receive_product), chat (ทางเข้าเดียว = ปุ่มแชทลอยในหน้า shopping)
2. **Permission จาก backend** — `pagePermissionService.isRouteAvailable(AppWidgets.xxx)` / widget `PermissionVisibility(btnName:)` เปิดปิดตาม customer/environment จริง **อ่านโค้ดตัดสินไม่ได้**
3. **เงื่อนไขข้อมูลลูกค้า** — เช่น ส่วน "แต้มของฉัน" (`user_settings_profile_card.dart:269`) อยู่ใต้ `PermissionVisibility(setting03)` **และ** `memberData.firstOrNull?.membertypecode == null ? SizedBox.shrink()` → บัญชีทดสอบไม่มีข้อมูล = ไม่ขึ้น (ยืนยันด้วย screenshot จริงแล้วว่าไม่ขึ้น → point_coupon ทั้งโมดูลเข้าไม่ถึง) **อ่านโค้ดตัดสินไม่ได้**

**วิธี (Gate 0 ก่อนลงมือ/ก่อนรายงานว่า "เสร็จ")**: (ก) ไล่จากหน้าเป้าหมายย้อนขึ้นไป **entry point แรกสุด** (เมนูหลัก/bottom nav/home) `grep -rn "AppRoutes.<route>" lib | grep -v "app_routes\|app_pages"` ต่อกันทีละชั้น — ชื่อ constant ไม่ตรงชื่อหน้าเสมอ (`tradePriceHistory` ไม่ใช่ `...Page`) grep ไม่เจอให้ลองรูปอื่นก่อนสรุปว่าไม่มีทางเข้า (ข) **อ่าน `if`/wrapper ที่ครอบทุกชั้น และเลื่อนขึ้นไปเหนือบล็อกที่กำลังอ่าน** — เคยพลาดเพราะอ่านแค่บรรทัด 305–319 ไม่เห็น `if (AppConfig.thisGoldPlus)` บรรทัด 289 (ค) ชั้น 2–3 **ห้ามฟันธง** ขอ screenshot entry point จากเครื่อง user (ง) หน้าไหนถูก gate → ถาม user ก่อนลงมือ ไม่ใช่ทำแล้วมารื้อ (จ) ใส่ผลตรวจในทุก prompt ที่ส่ง subagent; แผนที่หน้าที่ยืนยันแล้วอยู่ `casebook.md` หัวข้อ "แผนที่เข้าถึงหน้า"

### 13. Loading → Skeleton: กติกาที่ user ตั้งไว้ + กับดัก (2026-09-23/24)
- **ขอบเขต**: แทนเฉพาะสปินเนอร์ตอน**ดึง API เข้าหน้าครั้งแรก**; ปุ่มซับมิต/ยืนยัน/ชำระเงิน (`onSubmitGoldSaving`, `processTopupByMBanking`, `_showConfirmOrderDialog` ฯลฯ) **คง `Common.showLoading()` เดิม ห้ามแตะ** (user ย้ำ 2026-09-24) — สปินเนอร์ในฟังก์ชันที่รีเฟรชข้อมูลหลังกลับจากหน้าเลือก (เช่น `onSelectBranch`) นับเป็นโหลดข้อมูล ใช้ skeleton ได้
- **grep convention เดิมก่อนสร้าง mock** (`grep -rn "skeleton" lib | head`): แอปใช้ `'skeleton text'`/`'skeleton name'`/`'skeleton address'` ~39 ไฟล์ (ต้นแบบ `gold_withdraw_history_page.dart:70`, `gold_delivery_status_page.dart:155`) → String = `'skeleton <คำใบ้ชื่อฟิลด์ 2-4 คำ>'`, ตัวเลข = `0`, list = `List.generate(N, …)` จำนวนคงที่ (คุมจำนวนแถว = คุมว่าเต็มจอ), รูป = `Bone`/`Skeleton.replace`/`ImageSkeletonPlaceholder` (ห้ามยิง network ปลอม) **ห้ามใส่ข้อมูลสมจริง** (ชื่อสินค้าไทย ราคา เลขสัญญา) — user: "คนมาทำต่อจะงง"
- **ทำไม skeleton ไม่เต็มจอ**: Skeletonizer วาดเฉพาะ widget ที่มีใน tree — list ว่าง (`itemCount: 0`)/`if (x != null)`/empty-state ไม่ถูกสร้าง → ใส่ mock แสดงผลอย่างเดียว (สลับที่ view `isLoading ? _mock : real` หรือ getter `displayXxx` บน controller) **ห้ามยัด mock ลง observable จริง**ที่ handler/analytics/pagination อ่าน; เช็คว่า empty-state ("ไม่พบข้อมูล") ไม่โผล่ตอนโหลด
- **สปินเนอร์เดิมบล็อกการแตะ skeleton ไม่บล็อก**: `Skeletonizer.ignorePointers = true` (default) กันเฉพาะ widget ใต้มัน — ปุ่มใน `bottomNavigationBar:` (อยู่นอก subtree) กดได้ระหว่างโหลดและยิง action ด้วยข้อมูลว่าง (เจอจริง: early_close ข้ามไปหน้า PIN โดย contract เป็น null; redeem coupon `isRedeemable = true.obs` เปิด dialog ราคาว่าง) → ห่อ `Obx` + `disabled: isLoading`; `AppButton(disabled: true)` ตัดการกดจริง (`onPressed = null`) แต่ปุ่มที่เขียน closure เอง + สลับสีต้องเช็ค `isLoading` ใน closure ด้วย; เช็คค่า default ของ flag ที่คุมปุ่ม (`isCouponDisabled = false` + บรรทัดตั้งค่าจริงถูกคอมเมนต์ = เปิดตลอด); ปุ่มที่ render ตามเงื่อนไขข้อมูล (`status == 'WC'`) ปลอดภัยโดยธรรมชาติ ไม่ต้องแก้
- **กับดักค่าว่าง**: `''` ได้ bone กว้าง 0 (มองไม่เห็น) แต่ถ้าเป็นเงื่อนไขว่า widget จะถูกสร้างไหมให้ระวัง — dartx `isNotNullOrBlank` ครอบริบบิ้นส่วนลด (`discountValueMax`) และ `dateLabel` แถวคั่นวันที่ในแชท → mock field นั้นต้อง non-blank; field ที่ logic จริงเทียบ (`DeliveryItem.active == 'Y'`) ปล่อยว่างตามเดิม (`indexWhere` ได้ -1 ปลอดภัย)
- **`try/finally` ทุก fetch ที่ตั้ง `isLoading`** (เดิมบางเส้นทาง error ไม่ hide → ค้าง); `Common.showLoading()` ที่ไม่มี `hideLoading()` คู่ในฟังก์ชันเดียวกัน (พึ่ง side-effect ของ dialog อื่นปิดให้) = บั๊กแฝง — ควรลบ ไม่ใช่ทำตาม (เคส `transaction_saving_controller.onReady`)
- **ตรวจ "ไม่มี warning ใหม่"**: analyzer มี ~339 issue เดิมของโปรเจกต์ → เทียบรายไฟล์กับ HEAD (`git show HEAD:<path> | grep -c '<identifier>'`) แทนเชื่อรายงาน; `git status` ขึ้น `M` แต่ `git diff` ว่าง = line-ending (autocrlf) ไม่ใช่การแก้ ห้ามนับรวม
- **ยกเลิกงานที่ user สั่ง**: `git checkout -- <ไฟล์ที่ระบุเท่านั้น>` หลัง `git status` ยืนยันสโคป — งาน uncommitted ที่ยกเลิกแล้ว**กู้จาก git ไม่ได้** ต้องเป็นคำสั่งตรงของ user (เคสนี้ user สั่งชัด 3 ครั้ง) และแจ้งจำนวนไฟล์ที่เหลือหลังทำทุกครั้ง

### 14. ฟิลด์อยู่ใน response (Chuck) แต่จอว่าง / "แก้แล้วจอไม่เปลี่ยน" → เช็ค build + `.g.dart` ก่อนสร้างทฤษฎี (เกิดซ้ำ 2 ครั้ง: 2026-10-08, 10-19)
- ไฟล์ `*.g.dart` (retrofit/json_serializable) **อยู่นอก git** — หลัง pull หรือหลังเพิ่มฟิลด์ใน model ตัว parser ที่ generate ไว้เก่าจะ **ข้ามฟิลด์ใหม่เงียบๆ** ไม่มี error และ hot reload ที่ compile ไม่ผ่านทำให้แอปรันโค้ดเก่า ขณะที่ IDE/debugger แสดงโค้ดใหม่จากดิสก์
- **คำสั่งแรก**: `grep "<json key>" <model>.g.dart` แล้วเทียบเวลา `ls -la` ของ `.g.dart` กับไฟล์ต้นทาง (เคส 10-19: `gold_withdraw_detail_resp.g.dart` สร้าง 8 ต.ค. แต่เพิ่ม `remark` ในโมเดล 12 ต.ค. → remark ถูกข้ามทุกแถว หน้าจอขึ้น `-` ทั้งที่ Chuck มีค่า)
- regenerate ไฟล์เดียว: `dart run build_runner build --delete-conflicting-outputs --build-filter=<path>.g.dart` (ทั้งโปรเจกต์: `fvm flutter pub run build_runner build -d`) แล้ว **หยุดแอปแล้วรันใหม่ ไม่ใช่ hot reload**; `static const` map เช่นไฟล์แปล `translation_*.dart` ก็ไม่ถูก hot reload ต้อง hot restart
- "แก้แล้วจอไม่เปลี่ยน" → ขอดู Debug Console หา `Error:` / "reload rejected" ก่อนดีบัก logic (10-08 เสีย ~1 ชม. เพราะ `security_api_service.g.dart` ไม่ตรงหลัง pull); "breakpoint ไม่หยุด" = ไม่รู้ ไม่ใช่ false
- **ห้ามสรุปว่า "เซิร์ฟเวอร์เลือกคอลัมน์ผิด" จากหน้าจอ** — ดู Gotcha 15

### 15. กฎของ backend ("ฟิลด์ไหนถูกส่ง / สถานะนี้ทำอะไร") → หาโค้ดเจ้าของ endpoint ก่อน อย่าสรุปจากแถวตัวอย่าง (ทฤษฎีผิด 3 รอบ 2026-10-19; พลาดซ้ำเรื่อง `CacheData` 10-20)
1. ค้นด้วย **ชื่อคลาส DTO ของ response** ในทุก repo ที่ clone (`git grep -n "<DtoName>" origin/develop-v2`) — repo ที่ *ใช้* DTO คือเจ้าของ endpoint (repo ที่ *นิยาม* คือ `micro-lib`); ถ้ายังไม่มี repo นั้นให้ขอ clone/ถามเจ้าของทันที อย่าเดาเป็นรอบๆ
2. อ่าน SQL ใน service ให้เห็น schema-qualified name ก่อน query DB — ตารางชื่อเหมือนกันคนละฐานหลอกได้ (`backoffice.goldwithdraw` @ gwbo ≠ `goldwithdraw.ggwgoldwithdraw` @ gwmsshopping)
3. ก่อนเขียนกฎ "ทุกสถานะ/ทุกกรณี" → query ทีละสถานะ; แถวตัวอย่าง ≤5 แถวเป็นหลักฐานของสมมติฐาน ไม่ใช่ของกฎ; hedge ในประโยคไม่แทนการเช็ค
4. อ้างพฤติกรรมของฟังก์ชัน backend ได้ต่อเมื่อพิสูจน์แล้วว่า **เส้นที่แอปเรียกจริงเรียกฟังก์ชันนั้น** (10-20: อ้างว่า backend รวมทุกสถานะเป็น `cancel` จาก `CacheData` แต่แอปเรียก `historyPortfolio2_v2` ที่อ่าน `displaymapstatus` — ต้องถอนคำพูด)
แผนที่ endpoint ที่ตรวจแล้ว + วิธีต่อ DB อ่านอย่างเดียว อยู่ใน **`backend-and-tools.md`**

### 16. `enum.name` เปลี่ยนความหมายเมื่อไฟล์ import extension ที่นิยาม `name` เอง (2026-10-20)
`transaction_history_detail_page.dart`: ฝั่งขายใช้ `paymentType?.name.tr`; ถ้า import ที่ดึง `PaymentTypeExtension` (ซึ่ง `.name` คืน String แบบโค้ด เช่น `'WALLET'`) ความหมาย `.name` ทั้งไฟล์เปลี่ยน → ป้ายฝั่งขายพัง ส่วนฝั่งซื้อ `.name` ได้ชื่อ enum ของ Dart (`directDebit`) ซึ่งไม่มีคีย์แปล จึงขึ้นเป็นคำอังกฤษดิบ
- ที่ใช้: `import '…/transaction_detail_resp.dart' show PaymentType;` (ไม่ดึง extension) + `switch (type)` ครบทุกค่า → `mapPaymentMethod('DIRECT_DEBIT'|'MARGIN'|'ATS'|'WALLET'|'MOBILE_BANKING')`; `mapPaymentMethod('DIRECT_DEBIT')` คืน `'payment_account'.tr` (TH "หักจากบัญชีที่ผูก" — คีย์เดียวกับหน้าปิดบัญชีก่อนกำหนด/ออมทอง) **ห้ามแก้ข้อความคีย์ `direct_debit`** (TH "หักจากบัญชีที่ผูกไว้" มีหน้าอื่นใช้) · BA ยังขอให้ต่อท้ายธนาคาร + เลข 4 ตัว (`KTB *8740`) แต่ `transaction-detail` ไม่มีข้อมูลนี้ → รอ backend (`backend-and-tools.md` §2.3)
- ก่อนแก้ข้อความ/คีย์แปลที่มีอยู่ → `grep -rn "'<key>'" lib` ดูทุกหน้าที่ใช้ก่อน (เคยแก้ `direct_debit` ก่อนแล้วต้องย้อนมาใช้ `payment_account` ที่มีอยู่แล้ว)

### 17. Guest → หน้าเข้าสู่ระบบ: ใช้ `offAllNamed(loginPage)` + postFrame `toNamed(loginUser)` (ถูกตอนรอบที่ 3, 2026-10-20)
- โค้ด `KycService.navigateToLoginFromGuest()` (`lib/service/kyc_service.dart`) — รูปแบบเดียวกับ `BiometricService` และ `DialogService.showTokenExpiredDialog`:
  `unawaited(Get.offAllNamed(AppRoutes.loginPage));` แล้ว `WidgetsBinding.instance.addPostFrameCallback((_) { unawaited(Get.toNamed(AppRoutes.loginUser)); });`
- ✗ `offAndToNamed(loginPage)` + `toNamed(loginUser)` → กดย้อนกลับแล้วหน้าค้าง กดอะไรไม่ได้ · ✗ `toNamed(loginUser)` ตรงๆ → ย้อนกลับไปหน้า Guest เดิม แต่ user ต้องการกลับ**หน้าต้อนรับ** (มีปุ่ม "เข้าสู่ระบบโดยผู้เยี่ยมชม")
- เหตุผลที่ไม่เก็บหน้า Guest ไว้ใต้ stack: `LoginController.onInit` ขอ guest token ใหม่ + ต่อ socket ใหม่ — กลับไปหน้าเดิมจะเจอสถานะเก่า
- ปุ่มกลาง "เข้าสู่ระบบ" ของโมดัล KYC สำหรับ Guest: widget กลาง `CustomModalBottomSheet` (gold_x_core v1.0.74) รับ `middleLabel`/`onMiddle` ใหม่ (optional); ใช้ที่ `KycService.openKycGuestDialog()` (เรียกจาก `trade_controller.dart`, `transaction_controller.dart`, `kyc_service.dart`) และโมดัล inline ใน `home_title.dart` (ไอคอน avatar GUEST)
- **บทเรียน**: โค้ดที่ข้ามสถานะ auth/navigation stack พังแล้วเห็นผลเฉพาะบนเครื่อง → ก่อนเขียนครั้งแรก `grep -rn "offAllNamed(AppRoutes.loginPage" lib` หาตัวอย่างเดิม (Gate 0 ข้อ 2 — ครั้งนี้เจอหลัง user รายงานพังสองรอบ)

### 18. ขอเปลี่ยนคำสถานะ (เช่น "ยกเลิก"→"ไม่อนุมัติ") → ตรวจก่อนว่า backend แยกกรณีนั้นออกมาได้ ไม่ใช่แก้คีย์แปลทันที (2026-10-20 — แก้แล้วโดน revert)
- ป้ายสถานะประวัติกระเป๋า = `'wallet_status_${item.statusMap ?? GgwConstant.pending}'.tr` (`widgets/wallet_card.dart`, `widgets/wallet_status_detail.dart`; ค่า `statusMap` ∈ pending/cancel/success) คีย์ TH `wallet_status_cancel`='ยกเลิก' (`translation_th.dart:1450`) — เปลี่ยนคีย์นี้ = เปลี่ยนทุกสาเหตุที่ backend map เป็น cancel ไม่ใช่เฉพาะ "BO ไม่อนุมัติ"
- เหตุการณ์: ผมแก้ 5 ไฟล์ก่อนตรวจว่าข้อมูลแยกได้ไหม → user สั่ง "อย่าพึ่งแก้ ไปหาดูก่อน" แล้ว "ย้อนกลับด้วย" → revert ครบ (grep ยืนยันไม่เหลือ `wallet_status_label` / `wallet_status_cancel_topup`) ค้าง: ต้องการ response ของรายการที่ BO ยกเลิกจริง + แถว `displaymapstatus` (`backend-and-tools.md` §2.2, §7)
- **"อย่าพึ่งแก้ / ไปหาดูก่อน" = สำรวจอย่างเดียว ห้ามแตะไฟล์**; ถ้า user สั่ง revert → ย้อนเฉพาะไฟล์ที่เราแก้ + grep ยืนยันว่าไม่เหลือร่องรอย + รายงานจำนวนไฟล์

### 19. iOS: ผู้ใช้เปลี่ยนสิทธิ์กล้อง/รูปที่หน้า Settings → OS ฆ่าแอป → flow KYC เริ่มใหม่ ข้อมูลที่กรอกหาย (สำรวจ 2026-10-20 ยังไม่แก้)
ดู casebook หัวข้อ "iOS: KYC เริ่มใหม่หลังไปเปิดสิทธิ์กล้องที่ Settings" — สรุป: กลไกกู้คืน `PermissionResumeService` มีแค่ 2 flow ของ Guest (สมัครสมาชิก / สมัคร+KYC) และกลับได้แค่หน้า term; KYC ของผู้ใช้ที่ล็อกอินแล้ว (`kyc/*`) ไม่ครอบคลุม และไม่มีการเก็บ draft ของฟอร์ม; **รอ user เลือกทาง** อย่าลงมือเอง

### 20. ข้อสรุปเชิงปฏิเสธ ("แยกไม่ได้ / ไม่มี / ไม่ได้เก็บ / รวมเป็นอันเดียว") ต้องมีฟิลด์ดิบ + ข้อมูลจริงรองรับ (ผิดซ้ำ 2026-11-18 — "ยกเลิก" vs "ไม่อนุมัติ")
- เหตุการณ์: ผมบอก user ว่า backend แยก "ยกเลิก" ออกจาก "ไม่อนุมัติ" ไม่ได้ (ดู `statusMap` ที่รวมสองค่าเป็น `cancel` + response ตัวอย่าง 5 แถวไม่มีแถวยกเลิก + บันทึก dev ในชีต) แล้วทำปุ่ม "ไม่อนุมัติ" ให้กลืน cancel → user ส่งภาพแถว "ถอนเงิน ฿200 ยกเลิก" ภายในชั่วโมงเดียว; ความจริงฟิลด์ดิบ `status` ต่าง (`reject`/`cancel`) เพราะผู้เรียก endpoint เลือกเอง (backend-and-tools §2.2)
- **กลไก (ทำทุกครั้งก่อนเขียนประโยคปฏิเสธ)**: (1) ฟิลด์ที่ผ่านการ map (`statusMap`, label, enum, i18n key) รวมค่าได้ — ตรวจฟิลด์ดิบเสมอ (2) แนบหลักฐานที่เพิ่งรันในข้อความเดียวกัน (ผล `GROUP BY` แบบอ่านอย่างเดียวบน DEV `gwbo`, แถวจริงจาก Chuck/ภาพ user) หรือเขียนว่า "ยังไม่ตรวจ" (3) บันทึกของ dev/QA ในชีตเป็นความเห็น ไม่ใช่หลักฐาน (4) ตัวอย่าง ≤5 แถวพิสูจน์ "ไม่มี" ไม่ได้ (Gotcha 15) (5) ถ้าต้องสร้างโค้ดบนข้อสมมติ ให้ใช้เงื่อนไขเดียวกับที่วาดป้าย (ตัวกรอง = predicate เดียวกับป้ายสถานะ) อย่าใส่ทางลัด "รวมไว้ในปุ่มนี้ก่อน"
- คำถาม "หลังบ้านเก็บ X ไหม" แยกตอบ 2 ชั้น: (ก) คอลัมน์/ตารางมีข้อมูลจริงไหม (ข) DTO ของ API ที่แอปเรียกส่ง X ออกมาไหม — เช่นหน่วยสลึง: เก็บแล้ว (`tc_trade.unit_input`) แต่ไม่ส่งออก (§2.10)

### 21. พอร์ต GoldX → Gold-Plus (เป๋าทอง) — เทียบก่อน ใส่มือเฉพาะ hunk ที่ตก พิสูจน์ด้วย diff (2026-11-17/18)
ขั้นตอนเต็มอยู่ใน casebook หัวข้อ "พอร์ต GoldX → Gold-Plus"; หัวใจ: (1) เทียบไฟล์ Plus กับ "เวอร์ชันก่อนแก้" ของ GoldX ก่อนว่าต่างกันตรงไหน (Plus เก็บหน้าตา/ค่าเดิมหลายไฟล์ไว้ตั้งใจ — อย่ารับทั้งไฟล์) (2) `git diff <c>^ <c> -- lib | sed 's/gold_x_application/gold_plus_application/'` → `git apply --reject` (3) แก้ hunk ที่ตกด้วยมือ (4) diff Plus กับ GoldX แบบ normalise ชื่อ package ต้องต่างเฉพาะจุดที่ตั้งใจ (5) ถ้า GoldX bump `gold_x_core` (`ref: vX`) ต้อง bump ใน Plus ด้วย 2 จุด แล้ว `fvm flutter pub get` (6) ชื่อ commit ตามที่ user สั่ง: `[update] merge code GoldX to GoldPlus DD/MM/<พ.ศ. 2 หลัก>: <เรื่อง>` ไม่มี trailer, ไม่ push เอง (7) build เป๋าทองบน Mac ห้ามใส่ `--flavor`

### 22. ที่อยู่เครื่อง/พอร์ต อ่านจากเครื่องมือจริง และเครื่องมือตรวจบางตัวบนเครื่องนี้ให้ผลผิดเงียบๆ (2026-11-18)
- โน้ต IP เก่า (Mac `.28`) พาไปทดสอบผิดที่ — Mac ย้ายเป็น `.70` ตาม DHCP; ดูของจริงด้วย `ssh -G max | grep -i hostname`
- `grep -c $'\r'` นับผิด, `bash /dev/tcp` ให้ false negative, `Test-NetConnection` ค้าง 60 วิ → ทางที่ถูกอยู่ใน backend-and-tools §6 (`git ls-files --eol`, PowerShell `TcpClient` + timeout)

### 23. ก่อนอ้าง "แอปทำแบบนี้" หรือก่อนแก้เมธอด → grep ผู้เรียกก่อน (โค้ดตาย 2 รอบ: 2026-10-22 แก้, 11-19 ตอบผิด)
- เหตุการณ์: เคส TC-BS-SCN-003-07-004 (ซื้อเกินขั้นสูงแต่ขึ้น "ยอดเงินไม่พอ") ผมอ่าน `TradeBuyController.checkLimitByProduct` (คอมเมนต์ "ลำดับตามที่ BA กำหนด" ที่ผมเขียนเอง 22 ต.ค.) แล้วตอบว่า "เป็นไปตามสเปก" — แต่ `checkBuyLimit()` ถูกคอมเมนต์ตั้งแต่ `a440e7b5` (2025-12-19); เส้นจริงคือ `TradeCheckProductService.check → buyCheck → checkLimitByProduct` (`lib/service/trade_check_product_service.dart`) ซึ่งเรียงกลับด้าน
- **กลไก**: `git grep -n "<method>("` หาผู้เรียกที่ไม่ใช่คอมเมนต์ ไล่จากปุ่มบนจอ → handler → service; ยืนยันด้วยร่องรอยบนจอ (หน่วย, ทศนิยม, ข้อความ) เทียบกับ `throw` ในโค้ด; คอมเมนต์ที่ตัวเองเขียน ≠ หลักฐาน
- **ขยาย Gotcha 20**: ไม่ใช่แค่คำปฏิเสธ — คำยืนยัน ("เป็นไปตามสเปก / ไม่ใช่บั๊ก / แก้แล้ว") ก็ต้องระบุเส้นที่ทำงานจริง + ข้อมูลจริงเหมือนกัน

### 24. เคส QA ที่ backend เกี่ยว → ดูก่อนว่า backend เปลี่ยนอะไรแล้วตั้งแต่เคสเปิด (2026-11-25 แก้ผิดทาง 1 รอบ)
- เคส TC-UST-SCN-009-06-001 ("key หายตอน EN") ผมเพิ่ม 14 translation key → user ชี้ว่า backend เติม `name_en` ใน `/managemst/display-graph` แล้ว (wallet-portfolio-service `f26794d`) แค่ให้แอปอ่าน → ต้องถอย key ทั้งสองแอป
- **กลไก**: หา repo เจ้าของ endpoint (backend-and-tools §1, path prefix ใน §2.13) → `git fetch` → `git log -- <controller/service>` ดูการเปลี่ยนล่าสุดก่อนตัดสินว่าแก้ฝั่งไหน; ถ้าเคสอ้างภาพ ให้ดูภาพก่อน (รูปใน Google Sheet เปิดผ่าน Chrome → hover file chip → คลิกการ์ด → แท็บ Drive; ห้ามแก้ตัวกรอง/ข้อมูลในชีต)

### 25. ตัวตรวจ async ที่ใช้ทั้งตอนหลุด focus และตอนกดปุ่ม → เก็บ Future ที่กำลังวิ่งให้ submit await + ทิ้งผลที่ค่าเปลี่ยนแล้ว (2026-11-23 ส่ง race ขึ้นไปแล้วต้องตามแก้)
- การกดปุ่ม = หลุด focus พร้อมกัน → ถ้า submit ข้ามเพราะ `_lastChecked == ค่าเดิม` จะไม่รอผลและไปหน้า OTP เลย; ถ้าผู้ใช้แก้ค่าระหว่างรอ ผลเก่ามาทับ error ของค่าใหม่ — แบบที่แก้แล้วอยู่ใน `register_multi_acc_controller.dart` (`_emailCheck`, `_checkEmail`) ส่วน `register_controller.dart` (หน้าสมัครปกติ) ยังมีปัญหาเดียวกัน ยังไม่ได้แก้
- **ก่อนบอก user ว่า "เสร็จ/พร้อม commit"**: อ่าน diff ตัวเองแบบตั้งใจหา bug + `git status` ทั้ง GoldX และ Plus (เจอไฟล์ถูก revert เงียบๆ, ย่อหน้าเพี้ยนในไฟล์ที่พอร์ต) — `flutter analyze` ไม่จับเรื่องพวกนี้

### 26. โค้ดที่ "จะบันทึก" ≠ แถวนี้ "ถูกบันทึกแล้ว" — คำถาม "...ใช่ไหม" เรื่องข้อมูลของ user/รายการหนึ่ง ต้องแยก เห็นจริง / อนุมาน (2026-12-04)
- ตอบว่า "หลังบ้านเก็บรูป liveness รอบแรกไว้แล้ว" จากการอ่านโค้ด update โดยไม่เคยดูแถวของลูกค้า แล้วยืนยันซ้ำเมื่อ user สรุปกลับ
- **กลไก**: ก่อนพิมพ์ "ใช่" เขียนสองบรรทัด — "โค้ดทำ X (file:line)" และ "ของรายนี้: ดูแถวแล้ว / ยังไม่ได้ดู + SQL อ่านอย่างเดียวที่ใช้เช็ค"
- แก้ไฟล์หลายจุดด้วยสคริปต์: เขียนเป็น `.pl`, die ถ้าจำนวน match ไม่ตรง, ห้าม 2 pattern จับพื้นที่ทับกัน, อ่าน diff + เทียบจำนวน lint ก่อน/หลัง


### 27. ก่อนลบ cache/artifact บอกสิ่งที่ไม่ใช่ cache ข้างในด้วย (2026-12-01)
- ลบ Xcode DerivedData บน Mac ตามที่ user อนุมัติ แต่ไม่ได้บอกว่าข้างในมี SwiftPM checkouts → Xcode ของอีกโปรเจกต์แดง; `flutter clean` ลบ ipa ที่ยังไม่อัปโหลด; `Generated.xcconfig` ค้างเลข build เก่าถ้าไม่ `flutter build ios --config-only`
- **กลไก**: ก่อนลบเขียน 3 บรรทัด — จะหายอะไร / หลังลบต้องทำอะไร (resolve packages, pod install, config-only) / ไฟล์อะไรต้องย้ายออกก่อน (ipa, xcarchive)

### 28. ผลกระทบข้ามแอป/ข้ามขนาดจอ และค่าที่ถอดจาก base64/JWT → วัดด้วยเครื่องมือก่อนพูด (2026-12-01)
- บอกว่าการ์ดเติมเงินเป๋าทอง "ไม่น่าล้น" จากเทียบโค้ด → render test ล้น 14px; ถอด JWT ด้วยตาได้สาขา 1004000011 แทน 1004400011 แล้วใส่ในข้อความส่งหลังบ้าน
- **กลไก**: layout → เทสต์ชั่วคราว render หลายขนาด (ลบทิ้ง); base64/JWT → `perl -MMIME::Base64` หรือ Node ไม่ถอดด้วยตา

### 29. "ไม่เห็นใน log" ≠ "ไม่เกิดขึ้น" — รู้ก่อนว่าบรรทัดนั้นพิมพ์ผ่านช่องไหน (2026-12-14)
- บอก user ว่า "log ไม่มี `CUSTOMER_STATUS_IO` = event ไม่มา" แต่ `CommonCore.console` เป็น `dev.log` (โผล่เป็น `[log] ...` เท่านั้น ไม่ใช่ `I/flutter`) และ log ที่แปะมาไม่มีบรรทัด `[log]` สักบรรทัด → ข้อสรุปไม่มีหลักฐาน ต้องถอนคำ
- **กลไก**: ก่อนสรุปจากการไม่เจอบรรทัด ให้ชี้บรรทัด "ควบคุม" ที่พิมพ์ผ่านช่องเดียวกันและเห็นอยู่ใน log ชุดนั้นก่อน ถ้าไม่มี = ช่องนั้นไม่ถูกเก็บ → ให้ตัวดักชั่วคราว (`onAny` + `debugPrint`) แทน (backend-and-tools §2.21)

### 30. 500 "ข้อยกเว้นที่ไม่คาดคิด" → ไล่ exception ที่ไม่ใช่ชนิดที่ controller จับ แล้วเช็คข้อมูลจริงทีละจุด (2026-12-14 ได้คำตอบใน 1 รอบ)
- controller ส่วนใหญ่จับ `ValidatorException`/`InvalidTradeException` เป็น FAIL; exception อื่น (เช่น `DataNotFoundException` ที่ `extends Exception` ตรงๆ, NPE) ตก `catch (Exception)` → 500
- **วิธี**: อ่าน service ตามลำดับ → จดจุดที่โยน/อาจ null → query DB read-only ให้ข้อมูลของ request นั้น (product, customer-product, group-product) → ชี้แถวที่ขาด ตัวอย่าง backend-and-tools §2.22

### 31. "ทำไมบัญชีนี้ไม่มีปุ่ม/เมนู X" → เงื่อนไข visibility → ต้นทางค่า config → query ทั้งสองฝั่งของการเปรียบเทียบ ก่อนตอบว่าบั๊ก (2026-12-14)
- ปุ่มเพิ่มบัญชีออมทองซ่อนเพราะ จำนวนบัญชี (3) ≥ โควตาสาขา (3) ตามตั้งใจ (§2.24); ต่อยอด Gotcha 12 (permission/flag) + 20 (ข้อสรุปต้องมีข้อมูลจริง)
- ก่อนบอก "หาโค้ดไม่เจอ ต้องถามหลังบ้าน" ให้เปิด backend-and-tools ก่อน — 12-14 บอกว่าหา `/standarddata/newslist` ไม่เจอ ทั้งที่ §2.18 จดไว้แล้วว่า standarddata เป็น SQL ใน `conf_dataapitest`

### 32. แอปเด้งเฉพาะ Android release (debug และ iOS ปกติ) → สงสัย R8 ก่อน (2026-12-18)
uCrop เด้งเพราะ R8 เปลี่ยนชื่อ `org.xmlpull.v1.XmlPullParser`; แก้ด้วย keep ใน `android/app/proguard-rules.pro`. พิสูจน์ได้โดยไม่ต้องมีเครื่อง: build release แล้วดู `mapping.txt` (packaging ล้มเพราะไม่มี keystore แต่ R8 รันไปแล้ว; `flutter run --release` ใช้ไม่ได้บนเครื่องนี้). Flutter ใส่ rule มาตรฐานของ Android ให้อยู่แล้ว

### 33. ต่อยอดโฟลว์แก้ไข KYC ต้องระวัง state ค้าง (2026-12-18)
`uniqueListEditDTO` / `uniqueListDosaveEditDTO` / `editKycCurrentStep` อยู่ข้ามรอบ และ `.then(step--)` ของหน้าที่ถูกปิดทำงานหลัง reset แบบ sync → ล้างใน `openEditKycDialog` **หลัง** `getCustomerInformationKYC()`. อาการเมื่อพลาด: หัวข้อถูกข้ามแล้วส่งเลย

### 34. ก่อนให้แอปเรียก endpoint ที่อยู่ ให้อ่านกฎตาม addressType ของหลังบ้าน (2026-12-18)
`wallet-portfolio-service` `ManageMasterService`: `PERMANENT_ADDRESS` และ `ADDRESS_AS_ID_CARD` แก้/ลบไม่ได้ สร้างได้ประเภทละ 1. การแก้ 11/12 ให้แอปเรียก update จึงพังทุกครั้ง → ตอนนี้แอปแสดงอย่างเดียว

### 35. ถามว่า TC "ทำแล้วไหม" สำหรับเรื่องที่ผลอยู่ใน BO → ไล่จนถึงตารางที่หน้าตรวจของ BO อ่าน (2026-12-21)
แก้ไข KYC: `auth-service` เก็บรูป/ข้อมูลเฉพาะหัวข้อที่ตีกลับ (หรือที่แอปส่งใน `customerEditDTOList`) → `trading-service` ย้ายรูป → ระบบ BO ภายนอกคัดลอกลงใบตรวจสอบ. ทอดสุดท้ายโค้ดไม่อยู่ในเครื่อง ให้ตอบว่า "ไม่แน่ใจ" แล้วพิสูจน์ด้วย query หลังเทส. user ไม่เทสเองถ้าเราบอกว่าเสร็จ

### 36. สัญญาข้อมูลกับหลังบ้าน: ส่ง payload เต็มและอ่านโค้ดที่เขาเขียนก่อนปิด (2026-12-21)
`customerEditDTOList` หลังบ้านข้ามรายการที่ไม่มี `tabName` หรือ `fieldName` (ค่า enum `TabRegister` / `FieldRegister` ใน micro-lib). รอบแรกแอปส่งแค่ tabName จึงไม่มีผล

### 37. วันที่จาก customer-information เป็น milliseconds ทุกช่อง (2026-12-21)
`registerDTO.birthDate` เคยถูกแปลงด้วย `fromMicrosecondsSinceEpoch` ทำให้ค่าที่ส่งกลับเป็นปี 1970 ขณะที่หน้าจอแสดงถูก. ก่อนเปิดให้หลังบ้านบันทึกหัวข้อข้อมูลส่วนตัวทับ ต้องเช็คหน่วยของทุกค่าที่ส่งกลับ

## กติกาที่ user ตั้งไว้ (GoldX — ใช้กับ Claude และ Codex)

- **commit/push**: ไม่ทำเองถ้า user ไม่ได้สั่งตรงๆ (ปกติ user commit เอง; ถ้าสั่ง "commit ขึ้นไป" ค่อยทำ — ดูข้อ Gold-Plus ด้านล่าง); แก้เสร็จให้บอกรายชื่อไฟล์ที่ต้อง commit (แยก repo `GoldX-Mobile` / `gold_x_core`) แล้วหยุด; commit message ไม่มี trailer ของ Claude/Codex; ห้าม start dev server / long-running process เอง (one-off script ที่จบเองได้)
- **หลักฐานก่อนคำว่า "แก้แล้ว"**: พฤติกรรม runtime / บนเครื่อง / iOS ที่ไม่ได้เห็นเอง → บอกระดับความมั่นใจตรงๆ ("น่าจะ… ยังไม่ได้ทดสอบบนเครื่อง") อย่าฟันธง
- **ไม่เพิ่มของที่ไม่ได้สั่ง**: ไม่เพิ่มไฟล์เทสต์ (`test/...`) หรือ UI ที่ลูกค้าเห็นใหม่ (popup/ข้อความ) ถ้า BA ยังไม่ออกแบบ — เสนอเป็นตัวเลือกก่อน; ตรวจ logic ด้วยการรันชั่วคราวแล้วลบ (10-16 user ลบเทสต์ fee และสั่งเอา popup ออก)
- **เก็บกวาดโค้ด**: ลบเฉพาะที่ session นี้เขียนเอง ห้ามลบโค้ดของคนอื่นแม้ grep ไม่เจอผู้เรียก (10-02 `MediaService`) — แจ้งเป็นตัวเลือกให้ user ตัดสิน
- **"ห้ามมีตัวอักษร X ในช่อง"**: ทำเป็น validator ข้อความแดง (`invalid_*_characters`) ตามแบบแอป ไม่ใช่ formatter กันเงียบ; enumerate หน้าจาก `isPassword: true` (5 หน้า); ช่อง "รหัสผ่านเดิม" ต้องยังรับอักขระเก่า (10-12/10-14 ทำผิด 2 รอบ)
- **"แก้ทุกที่" / หน้าคู่ขนาน**: enumerate จากช่อง/วิดเจ็ตจริง (grep `isPassword: true`, `postCode`) ไม่ใช่จาก regex/คีย์ข้อความ (Gotcha 8)
- **QA test case** (ชีต "GGW GoldX Go live plan" แท็บ All Testcase Module): เคส 100% backend → ผ่าน (นอก scope เรา); ถ้า frontend มีบทบาทใดๆ (ส่ง param / ฟัง event / รับ state) ห้าม auto-pass ต้องตรวจส่วนนั้นแล้วตัดสินตามจริง; ถ้าพฤติกรรมเป็นดีไซน์ที่ตั้งใจและมีเหตุผล (ไม่ใช่ crash / data loss / silent fail) user มีสิทธิ์ตัดสินว่าเคสไม่สมเหตุสมผล — อย่าดันให้แก้
- **Chuck log / ภาพที่ user วาง** มี Bearer token / รหัสผ่าน — ไม่ใช้เด็ดขาด เตือนสั้นๆ ให้ตัดบรรทัด `authorization` + ส่วน Curl
- **ไฟล์ที่ user ต้องเปิดเอง** วางนอก `%APPDATA%` (Claude desktop เป็น MSIX — ไฟล์ใต้ AppData user มองไม่เห็น) เช่น `C:\Users\Dev\tools\...`
- **ระบบ/ความปลอดภัยของเครื่อง** (FortiClient, สิทธิ์) ไม่แตะเอง; ดาวน์โหลดต้องแจ้งชื่อไฟล์/แหล่ง/ขนาดแล้วรอยืนยัน; ห้ามพิมพ์รหัสผ่านแทน user

- **Gold-Plus (เป๋าทอง)**: ตอนพอร์ตจาก GoldX user สั่งชื่อ commit ให้บอกว่า merge มาจากไหน (`[update] merge code GoldX to GoldPlus DD/MM/<พ.ศ.>: <เรื่อง> (GoldX <hash>)`); user สั่ง "commit เข้า develop เลย" = commit บน `develop` ตรงๆ (ไม่แตกบรานช์) ไม่ push; ถ้าสั่ง **"แยกเรื่อง commit ขึ้นไป"** (2026-11-25) = แยก commit ตามเรื่อง (GoldX ก่อน แล้ว Plus เรื่องเดียวกัน) **แล้ว push `develop` ทั้งสอง repo**; ไฟล์ที่ไม่ใช่ของเรา (เช่น format ที่คนอื่นแก้) ไม่รวม; เลข build: GoldX ล่าสุด +166 (`2c4ecd4e` 11-25), Plus ล่าสุด +111 → ถัดไป +112
- **ทุกเรื่องแก้ทั้ง 2 แอป**: user สั่ง "แก้ทั้ง 2 แอป" เป็นค่าปกติ → แก้ GoldX → เทียบไฟล์ Plus กับ GoldX HEAD → `git apply --ignore-whitespace` → เทียบ diff แบบ normalise package (md5 ของบรรทัด +/-) ต้องเท่ากัน → `.g.dart` ของ Plus ต้อง regenerate + commit (GoldX `.g.dart` ถูก gitignore)
- **ข้อความสรุปให้ tester**: เขียนภาษาง่าย แยก "ตอนนี้เป็นยังไง / ทำไม / ต้องแก้อะไร / tester ทำอะไร" และบอกชัดว่าเรื่องไหนไม่ใช่บั๊กแอป (ฟีเจอร์ยังไม่มี)
- **บอกว่า "ผู้ใช้จะเห็นอะไร" ตอน error/timeout** (12-16): ไล่ให้ครบทั้ง `apiResult()` → popup กลาง → `catch` ของ controller; catch ที่ไม่เช็ค `isHandledNetworkError` = popup ซ้อน
- **อธิบายเคสจับเวลา** (12-16): ระบุชื่อหน้าจอก่อน — PIN นับ 30 วิ, หน้าต่างยืนยันนับตามหลังบ้าน (DEV/UAT 5 วิ), API รอ 30 วิ เป็นคนละตัว

## Workflow — ไล่แก้บัค Light Theme (สีตกตอนสลับโหมดสว่าง)

โปรเจคมี `ThemeMode` toggle อยู่แล้ว (`lib/main_app.dart`, `lib/theme/light.dart` + `dark.dart`) เปิดใช้งานผ่าน "โหมดสว่าง/โหมดกลางคืน" ใน หน้าตั้งค่า → ข้อมูลส่วนตัว — **ปัญหาไม่ใช่ toggle เอง แต่เป็นแต่ละหน้าจอที่เขียนสี hardcode สมมติแต่ dark mode ตอนพัฒนา**

### วิธีหา bug candidate (เร็วกว่าไล่เปิดทุกหน้าด้วยตา)
0. **(ทำก่อนเสมอ)** อ่าน `casebook.md` หัวข้อ A/B/E (token ที่พัง, หน้าคู่ขนาน, สถานะแต่ละ fix อยู่ branch ไหน) ก่อนเริ่มหน้าใหม่ — ส่วนใหญ่ของบั๊กที่เหลือคือ token เดิมในหน้าใหม่
1. Grep หา `Color(0xFF...)`, `Colors.white`, `Colors.black` ที่เขียนตรงๆ ในไฟล์ widget (ไม่ผ่าน `theme.xxx`/`Get.theme.xxx`/`AppTextColor.xxx`)
2. **เทียบค่า hex เดียวกันระหว่าง `lib/theme/light.dart` กับ `lib/theme/dark.dart`** — ถ้าเป็นสีโปร่งใสอ่อนๆ (alpha ต่ำ เช่น `0x19...`) และ**ค่าเดียวกันเป๊ะทั้งสองไฟล์** = สัญญาณเตือนแรง (ออกแบบมาให้กลืนพื้นมืดเท่านั้น พอ light mode จะเห็นเป็นคราบจางๆ)
3. เช็คว่าสีนั้นเป็น background หรือ text — ถ้าเป็นคู่ "translucent bg + `AppTextColor.whiteDefault`" (text ขาวตายตัว) มักจะพังคู่กันเสมอ (ตัวหนังสือขาวบนพื้นที่กลืนกับขาวไปด้วย)
4. **ข้อยกเว้นที่ไม่ใช่บัค**: สีปุ่ม buy/sell (แดง/เขียว) ที่ตั้งใจให้เหมือนกันทั้งสองโหมด, สี badge สถานะ (KYC, waiting), สีกราฟ — เช็คว่าค่า hex เหมือนกันทั้ง `light.dart`/`dark.dart` แบบ**ตั้งใจ** (เป็น brand color ไม่ใช่ translucent overlay) ก่อนแก้ อย่าแก้มั่ว
5. Loading skeleton (`isLoading ? Colors.white : Get.theme.extraColor.xxx`) — สีขาวโผล่แค่ตอน loading ชั่วครู่ ความสำคัญต่ำกว่า ถามก่อนแก้

### การแก้ที่ทำแล้วได้ผลจริง (pattern ที่ใช้ซ้ำได้)
- พื้นหลังการ์ด/กล่องที่ควรกลืนกับการ์ดข้างเคียง → ใช้ `theme.cardColor` หรือ `Get.theme.extraColor.cardBackground2` (ไม่ใช่ `containerOrderColor` ที่มักเป็นตัวปัญหา)
- ตัวหนังสือที่ต้องอ่านออกทั้งสองโหมด → `AppTextColor.textMain` (ไม่ใช่ `AppTextColor.whiteDefault` ที่ hardcode ขาว)
- ไอคอน SVG ที่ใช้ `colorFilter: ColorFilter.mode(Colors.white, ...)` → เปลี่ยนเป็น `Get.textTheme.bodyLarge!.color!` (เทียบ pattern ไอคอนอื่นในไฟล์เดียวกันที่เขียนถูกอยู่แล้วก่อนเสมอ — มักมีตัวอย่างที่ถูกอยู่ใกล้ๆ)
- Container ที่ใช้ `boxShadow` (blurRadius:0 + spreadRadius:N) เป็น trick ทำเส้นขอบปลอม แล้วสี shadow นั้น hardcode/ผิดทาง → เช็คว่ามี `borderColor:` parameter ส่งเข้า widget ลูกที่ไม่ได้ถูกใช้จริงไหม (widget บาง style เช่น `AppButtonStyle.base` เพิกเฉย `borderColor` โดยสิ้นเชิง) ถ้ามี ให้เอาค่านั้นมาใส่ใน boxShadow แทน

รายละเอียดจุดที่เจอจริงพร้อม file:line ดูใน `casebook.md`

## Per-bug — ถามก่อนเริ่ม (ถ้า casebook ยังไม่มีเคสนี้)
- screenshot ของทั้งสองโหมด (light ที่พัง + dark ที่ปกติ) เทียบกัน
- อยู่หน้าไหน เข้าถึงยังไง (nav path เป็นภาษาไทยตรงกับ UI)
- เทียบกับ Figma ได้ไหม (ต้อง authorize Figma MCP ก่อนถึงจะดึง design ตรงๆ ได้ — ไม่งั้นต้อง login ผ่าน browser เอาเอง หรือให้ user screenshot design มาเทียบ)

## Step สุดท้าย: บันทึกลง casebook (สำคัญ)

ทุกครั้งที่แก้บัค/สำรวจ mechanism ใหม่เสร็จ **append เข้า `casebook.md`** (ห้ามแก้ของเดิม เพิ่มท้ายไฟล์เท่านั้น; ข้อมูล backend/DB/socket/เครื่องมือไปลง `backend-and-tools.md`) **และทำทุกครั้งที่รัน /rrr ในงาน GoldX** — ช่วง 09-24 → 10-21 casebook ไม่ถูกอัปเดตเลยทั้งที่ auto-memory อัปเดตทุกรอบ ทำให้ Codex ไม่เห็นความรู้ 4 สัปดาห์:
```markdown
## <ชื่อหน้า/ฟีเจอร์> — YYYY-MM-DD

**ไฟล์**: `path/to/file.dart:line`
**อาการ**: ...
**สาเหตุ**: ...
**แก้ยังไง**: ...
**สถานะ**: fixed / reverted (รอ user) / pending
```
