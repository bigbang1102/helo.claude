---
name: awaken-excelgen
description: "งาน Excel gen ของ red ERP — เรียง field ในไฟล์ .xls ตาม layout spec แล้ว gen เป็น document type/workflow ผ่าน redTools. Playbook + casebook สะสมความรู้ต่อเอกสาร. Trigger: /awaken-excelgen, 'excel gen', 'แปลง excel', 'เรียงฟิลด์', 'gen เอกสารใหม่', ชื่อไฟล์ใบงานเช่น T-AD-ContactActivity / T-PC-PO. ใช้เฉพาะงาน EXCEL GEN — งาน form ใช้ /awaken-form, งาน report ใช้ /awaken-report."
installer: create-shortcut
created_at: 2026-07-21T15:40:00+07:00
---

# /awaken-excelgen — Playbook งาน Excel gen red ERP

Skill สำหรับงาน **Excel gen เท่านั้น** — เรียง field ในไฟล์ใบงาน `.xls` ตาม layout spec แล้ว gen ออกมาเป็น document type + workflow + JSP ของ red ERP
(คู่กับ [[awaken-form]] ฝั่งฟอร์ม และ [[awaken-report]] ฝั่งรายงาน)

โครงคงที่อยู่ในไฟล์นี้ · ความรู้ต่อเอกสาร (BDNAME/quirk/สถานะ) สะสมใน **`casebook.md`** (ข้างไฟล์นี้)

> **สถานะ: ผ่านงานจริง 10+ เอกสาร (CAC, CJ, CA, Lead, PDE/POS DayEnd, SLU, GLC, ARU, APU, BST, BankreconcileConfig) — 2026-07-21..31** ทุกข้อในเช็คลิสต์ล้วนมาจากที่เคยพลาดจริง

---

## ✅✅ PRE-FLIGHT CHECKLIST — ทบทวนทุกข้อก่อน gen (ทุกข้อคือเคยพลาดจริง ห้ามซ้ำ)

**อ่านให้ครบก่อนลงมือทุกครั้ง** — ทุกบรรทัดคือบั๊กจริงจากเซสชัน 2026-07-21..22

### ⛔⛔ 0. ยืนยัน "spec ที่ถูกต้อง" ก่อนลงมือ — อย่าหลงประเด็น (บทเรียนแพงสุด POS OB 2026-07-22)
- [ ] **ถ้ามี spec/ไฟล์ layout มากกว่า 1 อัน → เทียบก่อนว่าขัดกันไหม แล้ว "ถามให้ชัดว่าอันไหนเป็นหลัก" ก่อนเริ่มงานใหญ่** — POS OB มี 2 spec (`เรียงฟิลด์_V2_grid` กับ `ERP_POS_OB_ChangeOB`) เรียง master **ต่างกันมาก** (businessentity ขึ้นก่อน vs movementtype ขึ้นก่อน, default คนละที่) · ผมเลือก spec ที่ user ส่งทีหลังโดยไม่เทียบ → **ทำ reorder 89 field + set_display + item col M เสร็จหมด แล้ว user บอกผิด spec ต้อง redo ทั้งก้อน** (เสียเวลามหาศาล)
- [ ] **งาน reorder = irreversible + แพง** → ลงมือเฉพาะเมื่อ spec ชัด 100% · ถ้า input 2 อันขัดกัน อย่าเดาว่าอันล่าสุด = อันจริง · ใช้ AskUserQuestion ยืนยันก่อน
- [ ] เทียบ spec หลายอันที่จุดที่ต่างกันชัด: field แรกของแท็บแรก · การวาง default · field ที่มี/ไม่มี (เช่น businessentity) · ชื่อ/ลำดับแท็บ

### ⛔⛔⛔ 0.5 `#sk#`/`#user-key#`/`#findBy#` ต้องเป็น field scalar ที่เป็น key จริงเท่านั้น (บทเรียนแพงที่สุด — BankreconcileConfig 2026-07-30, ทำ WildFly production boot ไม่ผ่านทั้งเซิร์ฟเวอร์)
- [ ] **ก่อน gen ทุกครั้ง เปิด `advance_usecase` เช็คแถว `#sk#`/`#user-key#`/`#findBy#` (col B) ว่าเป็นชื่อ field ที่เป็น String/int ธรรมดาและเป็น key จริงของเอกสาร (มักคือ `code` หรือ `txno`) — ห้ามเป็น field ประเภท Reference เด็ดขาด** (เช่น `businessentity`)
- [ ] ถ้า sk/user-key/findBy ตั้งเป็น field Reference โดยไม่ตั้งใจ (เช่น copy-paste จาก field แรกของเอกสารโดยไม่เช็ค) → redTools generator จะสร้างโค้ดพัง: `public Model get(null businessentity)` (type เป็นคำว่า `null` ตรงๆ), `public void delete( businessentity)` (ไม่มี type เลย), SQL string ที่ต่อ `+` แล้วขาดครึ่ง → compile fail 4 ไฟล์พร้อมกัน (`Models`/`ModelsImpl`/`DAO`/`FacadeEJB`) → EJB class ไม่ถูกสร้าง → **WildFly ทั้งเซิร์ฟเวอร์ boot ไม่ผ่าน 20+ service ล้มตาม** ไม่ใช่แค่เอกสารนั้นพัง
- [ ] เอกสารตระกูล **config/master** (key = `code`) ต่างจากตระกูล **transaction** (key = `txno`) — pattern ที่ปลอดภัยกับ txno-key ไม่ได้แปลว่าปลอดภัยกับ code-key เสมอไป โดยเฉพาะเมื่อมี field Reference (เช่น businessentity) วางอยู่ในเอกสารด้วย
- [ ] ถ้า WildFly boot fail หลัง deploy: **อย่าเดาว่า "ไฟล์ยังไม่ได้ก็อป/cache ค้าง"** (pattern ที่เจอบ่อยกับ webinterface.xml) — เปิด jar ที่ error พูดถึงด้วย ZipFile/PowerShell เช็ค entries จริงก่อนว่า class ที่ต้องการมีอยู่จริงไหม ถ้าไม่มีเลย = compile fail ตั้งแต่ฝั่ง gen (238) ไม่ใช่ deploy step พลาด — เช็ค `tomcat.log` บน 238 หา `error >>> <filename>.java` (แต่ log ไม่บอกสาเหตุจริง ต้องเปิด source `.java` อ่านเองหา syntax error)

### A. โครงไฟล์ / การเรียง field
- [ ] **`advance_usecase` เป็นสูตร ห้ามเขียนทับ** — เรียงที่ `standard_usecase` + ย้าย constrain/other/formula + adv c23/c30 เท่านั้น
- [ ] **offset ไม่เท่ากันทุกไฟล์** — อ่าน `.Formula` (ไม่ใช่ `.Text`) ของ adv แถวแรกหา offset จริง (CAC adv=std+36 · Formintent/Formloan adv=std+22, constrain=std−1, formula=std−2) · `convert2.ps1` มี offset guard throw ถ้าไม่ตรง
- [ ] **ห้ามสมมติคอลัมน์ของ `#field-subtab#` จากไฟล์อื่น** — อ่านสูตร adv c31 ของไฟล์นั้นก่อนทุกครั้ง (เช่น ITX อ่าน `standard_usecase!H`, PDE อ่าน col M) แล้วเขียน/verify ตามสูตรจริง
- [ ] **สูตร `#field-subtab#` (adv c31) มักมีไม่ครบทุกแถว** — เพิ่ม field แล้วต้องเติมสูตรอ้างอิงคอลัมน์จริงของไฟล์เอง + `ClearContents` แถวที่เกิน (ไม่งั้นโชว์ `0`)
- [ ] **เอกสารที่มี Item ต้องตรวจ `#dependent-table#` ทุก slot** — ตรวจทั้งสูตรและ cached result: item จริงต้องได้ marker `#dependent-table#` และชื่อ `<MASTER><ITEM>_TABLE`; ถ้า cache ว่าง redTools จะไม่สร้าง `DeleteItemForm...` แม้ `set_display` และข้อมูล DB จะครบ
- [ ] **`#new-line#=true` หมายถึงตัดแถว “หลัง” field นั้น** — ถ้า layout ใช้ 4 คอลัมน์และจำนวน field ลงตัว ให้ปล่อยว่างเพื่อใช้ natural wrap; ห้ามใส่ที่ field แรกของแถวใหม่
- [ ] **default-field ครบ 7 ตัว** (TXDATE,REFDOCNO,REFDOCDATE,TXNO,STATUS,TXTYPE,REMARK) — ตัวที่ตกจะโผล่แท็บ "เอกสาร" เกิน (ปกติ TXTYPE แปะ field สุดท้ายของข้อมูลอ้างอิง)
- [ ] **`#new-line#`** — บรรทัด spec ที่ field แรกไม่ใช่ตัวเริ่ม subtab ต้องมาร์คเอง (ตระกูล Formintent/Formloan: `exists_txno` = `true`)

### B. ค่าที่ต้องเป็น "value" ไม่ใช่ "สูตร" (redTools อ่านสูตรไม่เห็น)
- [ ] **`#is-config-field#`** ใช้ `.Value2=$true` ให้ `.Formula` อ่านได้ `TRUE` (**ไม่ใช่ `=TRUE`**) — ไม่งั้น info_icon ลง DB ว่าง ปุ่ม ⓘ ไม่ขึ้น
- [ ] **`constrain D` / `other B`** ก็ใช้ `.Value2=$true` เช่นกัน
- [ ] text ที่ต้องคงเป็น string (`true` เล็ก, `:SUFFIX:`) → ตั้ง `NumberFormat='@'` ก่อนเขียน

### C. caption / ชื่อ (อ่านจาก spec เท่านั้น)
- [ ] **caption ต้องอ่านจาก spec ของเอกสารนั้น** — ห้ามก็อปจากเอกสารอื่น (เคยก็อป "ประเภทงานเอกสาร" ทับ "ประเภทรายการย่อย") · caption อยู่ใน `webinterface.xml` (`fieldcaption=`) 2 ไฟล์ (หลัก + `quick\`) ไม่ใช่ DB

### D. set_display — ⛔ ต้องครบ 4 บล็อคเสมอ ห้ามตัดบล็อคไหนออก (BST 2026-07-29: ตัดออก 3 บล็อค → user ต้องบอกแก้ 3 รอบ)
- [ ] **⛔⛔ ครบ 4 บล็อค**: (1) wfdisplayitemdisplaytab (2) wfdisplayitemsubtab (3) wfdisplay_displayattributeconf (4) wfdisplay_displayoptionconf — **ห้ามตัดออกแม้คิดว่าเอกสารไม่ต้องการ** (BST เคยตัดเหลือ 1 บล็อค → item ไม่ขึ้น, ข้อมูลภายในไม่แสดง, ต้องแก้ 3 รอบ)
- [ ] **scan item ถึงท้ายไฟล์**: BST มี item ซ่อนที่ std rows 69-93 ซึ่งไกลจาก range ปกติ (R8-R35) ถ้า scan แค่ 35 แถวจะหลุด
- [ ] **BDNAME** ถาม user (เดาไม่ได้) + เช็คไม่ชน: `SELECT DISTINCT bdname FROM wfdisplayitemdisplaytab`
- [ ] **`wfdisplayitemsubtab` ITEM_TABNAME = `DeleteItemForm<X>`** (Form **ไม่ใช่** From!)
- [ ] **`SHOW_FIELDLIST`: field ที่เป็น Reference เติม `Code` ตัวใหญ่** (เช่น `attachfiletype`→`attachfiletypeCode`) — เช็คชนิดข้อมูลใน standard_usecase col C
- [ ] **`wfdisplay_displayattributeconf` ต้องมี** — ⚠️ **แก้ 2026-07-29: ข้อมูลผู้ใช้ก็นับด้วย ไม่ใช่ "คนละแท็บไม่นับ" แบบที่เคยเข้าใจผิด** — ดูตารางมาตรฐาน readonly-per-tab ด้านล่าง (ยืนยันโดย user เป็นกฎกลางของทั้งระบบ)

#### ⛔⛔ มาตรฐาน readonly ตามหมายเลขแท็บ (กฎกลางทั้งระบบ — ยืนยันโดย user 2026-07-29)

ทุกเอกสารที่มีระบบ tab เลข (`1. ข้อมูลหลัก`, `2. ...` ฯลฯ) ให้ยึดตารางนี้ว่าแท็บไหน**คีย์ได้** vs **readonly ทั้งแท็บ**:

| แท็บ (เลข) | สถานะ |
|---|---|
| 1 ข้อมูลหลัก | คีย์ได้ (ยกเว้นเอกสาร PRA/PRI ที่ auto สร้าง → readonly ทั้งหมด) |
| 2 ข้อมูลเพิ่มเติม | คีย์ได้ (ยกเว้น PRA/PRI) |
| 3 ข้อมูลคู่ค้า | คีย์ได้ (ยกเว้น PRA/PRI) |
| 4 ข้อมูลการรับสินค้า | คีย์ได้ (ยกเว้น PRA/PRI) |
| 5 มูลค่า / 5.1 มูลค่าตามสกุลเงินหลัก | readonly |
| 6 ข้อมูลภาษี | readonly |
| **7 ข้อมูลผู้ใช้** | **readonly ทั้งแท็บ** (createtime, createby, user_owner, role_owner, user_destination, role_destination) |
| 8 ***รายการส่งเสริมการขาย | readonly |
| 9 ***รายละเอียดPOS | readonly |
| 10 ***ราคาทอง | readonly |
| 11 ***ออมทอง | readonly |
| 12 ***ข้อมูลภายใน | readonly (flow_ref*/parent_ref* หรือชุด field ที่อยู่ในแท็บนี้จริงของเอกสารนั้น) |

เอกสารบางตระกูลใช้เลข 8/9 ซ้ำกับชื่ออื่น (เช่น `8 ข้อมูลการปิดสิ้นวัน`, `9 สร้างคู่ค้า/ลูกค้า (BP)`) — **ก็ readonly เหมือนกันเพราะเป็นแท็บลำดับ 5+ ทั้งคู่** กฎคือ: **แท็บ 1-4 (ข้อมูลหลักของเอกสารเอง) คีย์ได้, แท็บ 5 ขึ้นไปทั้งหมด (รวม ***extend-master ทุกอัน) readonly**
- [ ] **ทุกครั้งที่สร้าง `wfdisplay_displayattributeconf` ให้รวม field ของ "ข้อมูลผู้ใช้" (createtime, createbyCode, user_owner, role_owner, user_destination, role_destination) เข้าไปใน FIELDLIST เดียวกันกับ field ของแท็บ readonly อื่นๆ เสมอ** (แถวเดียว comma-separated ทั้งหมด ไม่แยกแถวต่อแท็บ — ตามแบบ CPOSOB) · `createby` เป็น Reference ต้องเติม `Code`
- [ ] FIELDLIST ของแท็บ ***ข้อมูลภายใน ยังต้องเช็คจริงจาก field ที่อยู่ในแท็บนั้นของเอกสาร (บางเอกสารมีแค่ init_type/parent_ref, บางเอกสารมี flow_ref ด้วย) — ห้ามสมมติชุดเดียวกันทุกเอกสาร
- [ ] **เอกสารบางตระกูล (เช่น Formintent/Formloan) ไม่มี field กลุ่ม "ข้อมูลผู้ใช้" มาตรฐานเลย** (ไม่มี createtime/user_owner ให้ readonly) — เช็ค DB จริงก่อนเขียน FIELDLIST เสมอ อย่า assume ว่าทุกเอกสารมี field set เดียวกัน
- [ ] **เมื่อกฎ readonly กลางเปลี่ยน/ถูกยืนยันใหม่ ต้องไล่ sync ย้อนหลังกับเอกสารเก่าทุกตัวที่ gen ไปแล้วก่อนหน้านั้นด้วย** ไม่ใช่แค่ apply กับเอกสารใหม่ — วิธีไล่เช็คเร็ว: `SELECT * FROM wfdisplay_displayattributeconf WHERE bdname='<BDNAME>'` เทียบ FIELDLIST กับกฎล่าสุดทีละเอกสาร (เคสจริง: Lead/CAC/CJ/CA ยัง fieldlist เก่าจากก่อน 2026-07-29 ทั้งที่กฎเปลี่ยนไปแล้ว)

### E. ⛔ ต้นเหตุที่ field ไม่แสดง (ก่อนไล่ debug ยาว — เช็คนี้ก่อน!)
- [ ] config การแสดง field อยู่ที่ **เครื่อง gen 172**: `businessdocumentextend\<module>\<Doc>.xml` — ถ้า **read-only** gen ทับไม่ได้ → เอา read-only ออก + ตั้ง field เป็น **Show** ที่ `http://192.168.24.172:8080/admin/control/` → Business Document Management
- [ ] **อย่าไล่ debug จาก DB/ไฟล์ปลายทาง (233) ก่อน** — จอไม่ได้อ่านจากตรงนั้นเป็นหลัก (เคยเสียเวลาทั้งเซสชันไล่ผิดเครื่อง)

### F. verify ก่อนบอกว่าเสร็จ
- [ ] เทียบ marker ทีละ field เทียบต้นฉบับ (ไม่มี field หาย/marker เพี้ยน)
- [ ] **behavior บน target จริงยังไม่เห็นด้วยตา → บอกระดับความมั่นใจ อย่าฟันธง** (ดู [[feedback-verify-uncertainty-before-asserting]])
- [ ] **เอกสารที่มี item เดียว (1 item) จะไม่มีปุ่ม tab bar โดย design ไม่ใช่บั๊ก** — `header_master.jsp` ไม่สร้างปุ่ม tab ถ้ามี item แค่ตัวเดียว แล้วโชว์ grid ตรงเลยแทน (เทียบ ContactActivity 1 item = ไม่มีปุ่ม vs Lead 3 items = มีปุ่มปกติ) ก่อนสรุปว่า "item ไม่ขึ้น" ให้เช็คจำนวน item ใน `wfdisplayitemdisplaytab` ก่อน แล้ว verify ด้วยการลอง submit จริงว่า grid ใช้งานได้ ไม่ใช่ดูแค่ว่ามีปุ่ม tab หรือไม่
- [ ] **console error สีแดงไม่ได้แปลว่า feature พังเสมอไป** — บาง error (เช่น script ส่วนกลางที่พยายาม init grid ของเอกสารอื่นในทุกหน้า ไม่เกี่ยวกับเอกสารที่เปิดอยู่) เป็น noise ที่มีอยู่ทั่วระบบ ต้อง verify ด้วยการทำ transaction จริงจนจบ (บันทึกสำเร็จ) ก่อนตัดสินว่า error นั้นบล็อกการทำงานจริงหรือไม่

### G. ⛔ READONLY ระบบใหม่ — ใช้ `wfdisplay_displayattributeconf` เป็นหลัก
- [ ] ระบบใหม่ใช้ `wfdisplay_displayattributeconf` เป็นแหล่งหลักของ readonly และ Excel กำหนดค่าชุดเดียวกันผ่าน sheet `set_display`
- [ ] รูปแบบ master readonly:
  ```sql
  SELECT *
  FROM wfdisplay_displayattributeconf
  WHERE BDNAME='<BDNAME>'
    AND ITEM_NAME='master'
    AND ATTRIBUTE_TYPE='readonly';
  ```
- [ ] `FIELDLIST` เป็นชื่อ field คั่นด้วย comma โดยไม่เติม `Code` เองนอกจากชื่อ field จริงมี `Code`; ตัวอย่าง CJ:
  ```sql
  CJ | master | readonly |
  flow_refdoctype,flow_refdocno,exists_txno,parent_role_owner,role_owner
  ```
- [ ] ต้องการเพิ่ม/ลด readonly ให้แก้ `FIELDLIST` ของแถวนี้ หรือแก้ sheet `set_display` แล้ว Generate; ไม่ต้องสร้าง `wfinputvalidation` ใหม่สำหรับ readonly แบบคงที่ของระบบใหม่
- [ ] `wfinputvalidationitem` เป็นกลไกเดิม/ใช้กับ validation condition เฉพาะกรณี ไม่ใช่แหล่งหลักของ static readonly ในระบบใหม่ อย่าแนะนำให้ insert ที่ตารางนี้ก่อนตรวจ `wfdisplay_displayattributeconf`
- [ ] ห้ามมี readonly สองแหล่งซ้ำกันโดยไม่จำเป็น เพราะภายหลังแก้ `FIELDLIST` แล้วอาจยังติด readonly จาก `wfinputvalidationitem`
- [ ] หลังแก้ DB โดยตรงไม่ต้อง Generate Excel ใหม่ แต่ถ้า Generate ไฟล์เดิมภายหลัง ค่าใน `set_display` อาจเขียนทับ DB จึงต้องซิงก์ Excel ให้ตรงกับค่าที่ต้องการ
- [ ] verification: query แถว attribute จาก DB จริง → เปิดหน้าสร้างใหม่ → ตรวจว่าฟิลด์เหลือ caption/ค่าและไม่มี input control ก่อนสรุปว่าแก้แล้ว

**บทเรียน CJ (ยืนยันโดย user 2026-07-23):** ระบบใหม่ใช้ `wfdisplay_displayattributeconf` แถว `CJ/master/readonly` โดย `FIELDLIST=flow_refdoctype,flow_refdocno,exists_txno,parent_role_owner,role_owner` และ UI เปลี่ยนเป็น readonly ได้จริง; ใช้แนวทางนี้เป็นหลักแทน `wfinputvalidationitem`.

---

## Step 0: Init (เริ่มทุกครั้ง)
```bash
date "+🕐 %H:%M %Z (%A %d %B %Y)" && cat "$HOME/.claude/skills/awaken-excelgen/casebook.md" 2>/dev/null | head -80
```
อ่าน casebook ก่อน — ถ้าเอกสารที่จะทำ (หรือพี่น้องในโมดูลเดียวกัน) เคยทำแล้ว จะรู้ quirk ทันที

---

## สภาพแวดล้อม

| อะไร | ที่ไหน |
|---|---|
| repo ไฟล์ใบงาน | `C:\git\red-erp-excel-gen\erp-excel-gen\` |
| ต้นฉบับ (ยังไม่แปลง) | `Transaction\*.xls` — **ห้ามแก้ทับ** |
| ปลายทาง (แปลงแล้ว) | `new_Transaction\*.xls` |
| วางไฟล์ก่อน gen (238) | `D:\red\it\project\dev-usecase\jbuider\src\resource\ERP\<โฟลเดอร์ตัวเอง>` |
| redTools gen | `http://192.168.24.238:8880/redtools/generate/redTools.jsp` (admin/91011) |
| **admin Business Document (คุมการแสดง field)** | `http://192.168.24.172:8080/admin/control/` → จัดการ Business Document → Bussiness Document Management |
| **config การแสดง field (ต้นเหตุ field ไม่ขึ้น)** | เครื่อง **172**: `D:\red\jboss3\server\product\deploy\red.ear\conf\red\workflow\businessdocumentextend\<module>\<Doc>.xml` — **ระวัง read-only** |
| เครื่องปลายทาง UAT | `\\192.168.24.233\redr2_uat\wildfly-30.0.0.Final\standalone\` ← **เข้าได้ตรงๆ จาก UNC ไม่ต้องขอ credential** |
| DB ที่แอปใช้ | `192.168.24.137` / `red2` (ดู `java:/REDDS` ใน `standalone.xml` ของ 233) |
| DB ฝั่ง gen server | `192.168.24.238` / `red` — **คนละตัวกับที่แอปอ่าน** |
| แอปทดสอบ | `acedemo.acecloud.co.th:52333` |

**DB access**: ระบบใช้ MySQL · credential อยู่ใน `standalone.xml` (`root/mkitw2dG` ใช้ได้กับ .47 และ .137 — **ใช้กับ 238 ไม่ได้**) · 238 เป็น MySQL เก่า ต้องใช้ connector `mysql-connector-java-5.1.49_231016.jar` (ตัว 8.4/9.4 ขึ้น `CLIENT_PLUGIN_AUTH is required`) · query ได้ด้วย `java --class-path <jar> Q.java`

---

## ⛔ กฎข้อแรก — โครงสร้างไฟล์ที่ต้องรู้ก่อนแตะอะไร

**`advance_usecase` เป็นสูตรเกือบทั้งแผ่น ห้ามเขียนทับ** (เคยพลาดมาแล้ว → สูตรพังเป็น `#REF!` ต้อง restore)

```
advance แถว R  ←  standard_usecase แถว R−36     (master)
advance แถว 137 ←  standard_usecase แถว 96       (item)

c1  #tabname-L1#     = std!D          c7  #require#    = constrain!D
c2  #tabname-L2#     = std!G          c8  #svc#        = other!B
c3  #fieldname#      = std!A          c9  #report#     = other!C
c4  #dataname-L1#    = std!B          c20 #calculate#  = formula!J
c5  #dataname-L2#    = std!F          c21 #constrain#  = constrain!J
c6,c13,c14,c15,c17   derive จาก std!C/E
c31 #field-subtab#   = std!H
```

**literal มีแค่ 2 คอลัมน์**: `c30 #field-description#` และ `c23 #default-field#` — สองตัวนี้ผูกกับตำแหน่งแถว ต้องย้ายตามเวลาเรียง field

**→ วิธีเรียง field ที่ถูก = เรียงที่ `standard_usecase` + ย้ายค่าใน `constrain`/`other`/`formula` + ย้าย `adv c30`/`c23` แล้ว advance อัปเดตเอง**

โครงแถว: `standard_usecase` master rows 8–53 · spare `none` rows 54+ · item header 94–95 · item fields 96–99
`constrain`/`other`/`formula` แถวตรงกับ `standard` 1:1 (col A เป็นสูตรดึงชื่อ field) · ค่า TRUE เก็บเป็นสูตร `=TRUE`

---

## กฎอ่าน layout spec (`ERP_<Doc>_Header_vN.xlsx`)

| ที่เห็นใน spec | หมายถึง |
|---|---|
| หัวข้อชิดซ้าย **มีเลข** (`1. ข้อมูลหลัก`, `7. ข้อมูลผู้ใช้`, `12. ข้อมูลภายใน`) | **tab** (`#tabname-L1#`) + ลำดับมาตรฐาน |
| หัวข้อชิดซ้าย **ไม่มีเลข** (ประเภทรายการ, รายละเอียดเอกสาร) | **subtab** (`#field-subtab#`) |
| cell `ชื่อไทย\n(fieldcode)` | field จริง |
| cell **ไม่มีวงเล็บ code** | **default-field** |
| แต่ละบรรทัด ~4 field | แถวการแสดงผล → `#new-line#` |
| **`***`** นำหน้า tab (`***12. ข้อมูลภายใน`) | เพิ่มใน `set_display` → `wfdisplay_displayoptionconf` แบบ `extend-master` |
| บล็อค `ข้อมูลอื่น` ท้าย spec | default-field ที่ยังไม่ถูกวางในหน้าจอหลัก |

**`:SUFFIX:`** = default-field ที่วางต่อท้าย field จริงในภาพ → ใส่ในคอลัมน์ `#default-field#` ของ **field จริงตัวก่อนหน้า**
ตัวอย่าง: `document_category` → `:SUFFIX:TXDATE,:SUFFIX:TXNO,:SUFFIX:STATUS,:SUFFIX:REFDOCNO,:SUFFIX:REFDOCDATE`

### ⚠️ default-field ต้องครบ 7 ตัวเสมอ
`TXDATE, REFDOCNO, REFDOCDATE, TXNO, STATUS, TXTYPE, REMARK`
ตัวที่ไม่ถูก `:SUFFIX:` แปะกับ field ไหนเลย **จะตกไปอยู่แท็บ "เอกสาร" ที่ระบบสร้างเอง** → มีแท็บเกินจาก spec
(เคสจริง: spec ContactActivity ไม่มีบล็อค "ข้อมูลอื่น" เลยไม่ได้วาง `TXTYPE` → โผล่แท็บเกิน)

---

## Workflow — checklist ต่อเอกสาร

1. **ขอของให้ครบก่อนเริ่ม**: ชื่อไฟล์ · layout spec (`ERP_*_Header_vN.xlsx`) · **BDNAME** · field ไหนต้องมีปุ่ม ⓘ
2. **อ่าน spec** ตามกฎด้านบน → เขียนลำดับ field เป้าหมายลงไฟล์ (1 บรรทัด = `fieldname|tabL1|tabL2|subtab|defaultfield`)
3. **ตรวจ default-field ครบ 7 ตัว** ก่อนลงมือ
4. **copy ต้นฉบับ → `new_Transaction\`** (คนละคำสั่งกับตอนเปิดไฟล์ ดู gotcha)
5. **เรียงที่ `standard_usecase`** + ย้าย `constrain!D/J`, `other!B/C`, `formula!J`, `adv c30/c23`
6. **verify ก่อนส่ง**: เทียบ marker ทีละ field ระหว่างต้นฉบับกับตัวใหม่ — ต้องไม่มี field หาย และ marker ต้องตามไปครบ
7. **สร้าง sheet เสริม**: `set_display` (ถ้ามี `***` หรือมี item) · `Sheet1` (แผ่นทด 21 คอลัมน์ master อย่างเดียว)
8. **ส่ง gen** → ย้ายไฟล์ 238→233 (`documenttype`, `businessdocument`, `lib`, `red.war/WEB-INF/jsp`) → **redeploy/restart** → แปลงภาษา
9. **บันทึกลง casebook**

---

## ผลลัพธ์หลัง gen ไปไหนบ้าง

**1) DB โดยตรง** (เห็นผลทันที ไม่ต้อง deploy) — `wfdisplay_displaymasterconf`
key = `requestname` (ชื่อ module) + `orderno` (ทีละ 100 เริ่ม 0)
คอลัมน์ ↔ marker: `defaultfield_list`=#default-field# · `add_newline` · `display_field` · `extend_tab` · `icon` · `info_icon`=#is-config-field# · `info_desc`=#field-description# · `field_subtab`
**field ประเภท Reference จะถูกเติม `Code`** ใน DB (`businessentityCode`, `assign_toCode`)

**⚠️ caption ของ field ไม่ได้อยู่ใน DB** — `wfdisplay_displaymasterconf` มีแค่ `fieldname` / `info_desc` / `field_subtab`
ชื่อไทยที่โชว์บนจอเก็บใน `webinterface.xml` → `<pattern name="xxxCode" fieldcaption="ชื่อไทย" fieldcaption_L2="อังกฤษ" …>`
**มี 2 ไฟล์ต้องแก้คู่กันเสมอ**: `<module>-webinterface.xml` และ `quick\<module>-webinterface.xml`

**2) ไฟล์ที่ต้องก็อปเอง** — `documenttype/`, `businessdocument/`, `lib/*.jar`, **`red.war/WEB-INF/jsp/<module>/<module>/<module>/<module>-webinterface.xml`**
`webinterface.xml` คือไฟล์ที่คุม layout จริง: แท็บ = `<page name="ไทย" name_L2="อังกฤษ">` · item form = `<form name="DeleteItemForm<Item>">`

> **อาการคลาสสิก: header เปลี่ยนแต่ item ไม่มา** = gen เขียน DB สำเร็จ แต่ jsp ยังไม่ได้ก็อป/ยังไม่ redeploy
> **WildFly cache `webinterface.xml` ตอน deploy** — ก็อปไฟล์เฉยๆ ไม่มีผล ต้อง redeploy (เช็ค `WFLYSRV0010: Deployed "redjaka.ear"` ใน `server.log` เทียบกับ `LastWriteTime` ของ jsp)

**⚠️ อย่าเช็คจาก clone ในเครื่อง** — สำเนา dev อาจเก่ากว่าของจริงหลายวันแต่ path หน้าตาเหมือนกันทุกอย่าง **ให้ดูไฟล์บน 233 เสมอ**

---

## sheet `set_display` — 4 บล็อค

| บล็อค | ทำอะไร |
|---|---|
| `wfdisplayitemdisplaytab` | แท็บ item ด้านล่างจอมีอะไรบ้าง · รูปแบบ `ItemName\|ชื่อไทย` คั่น `,` |
| `wfdisplayitemsubtab` | ในแต่ละแท็บโชว์คอลัมน์อะไร · 1 แถว = 1 คอลัมน์ (`ITEM_TABNAME`=**`DeleteItemForm<X>`**, `ITEM_SUBTABNAME`=หัวคอลัมน์ไทย, `SHOW_FIELDLIST`=field, ORDERNO 100/200/…) · **field ที่เป็น Reference ต้องเติม `Code` (ตัวใหญ่) ต่อท้าย** เช่น `attachfiletype`→`attachfiletypeCode` (ดูชนิดข้อมูลใน standard_usecase col C · ยืนยัน DB: STX/ACD/ASP/ASD/GLTX ใช้ `attachfiletypeCode` หมด) |
| `wfdisplay_displayattributeconf` | **field readonly — ทุกแท็บลำดับ 5 ขึ้นไป รวมข้อมูลผู้ใช้และทุกแท็บ `***`** (ITEM_NAME=`master`, ATTRIBUTE_TYPE=`readonly`, FIELDLIST=รวม field ข้อมูลผู้ใช้ + field ข้อมูลภายใน แถวเดียวกัน) |
| `wfdisplay_displayoptionconf` | tab/subtab ที่มี `***` (extend-master/extend-item) |

แต่ละบล็อคมี `#config-name#` / `#table-name#` / `#delete-bdname-list#` นำหน้า
⚠️ `#delete-bdname-list#` = **ลบแถวของ BDNAME นั้นทิ้งก่อน insert ทุกครั้งที่ gen** — ระวังลบของเดิมที่ยังต้องใช้

**ชื่อ item — ⚠️ ใช้ `DeleteItemForm<X>` (Form ไม่ใช่ From!)**:
`wfdisplay_displaytabconf`→`DeleteItem<X>` · **`wfdisplayitemsubtab`→`DeleteItemForm<X>`** · `wfdisplayitemmode`→`DeleteItemForm<X>`
(เคยเขียน `DeleteItemFrom` (From) ผิด → item subtab ไม่แสดง · user แก้ DB From→Form หมดแล้ว 2026-07-22 · **ห้ามพลาดอีก**)

### ⚠️ set_display ต้องมีบล็อค `wfdisplay_displayattributeconf` ด้วย (จำเป็น)
field ทุกตัวที่อยู่ในแท็บลำดับ **5 ขึ้นไป** (รวม **ข้อมูลผู้ใช้** และทุกแท็บ `***`) ต้องตั้ง `readonly` — ดูตารางมาตรฐาน readonly-per-tab ในเช็คลิสต์ข้อ D ด้านบน (แก้ 2026-07-29: เดิมเข้าใจผิดว่าข้อมูลผู้ใช้ไม่นับ ผิด — user ยืนยันเป็นกฎกลาง):
```
#delete-bdname-list#  <BDNAME>
BDNAME  ITEM_NAME  ATTRIBUTE_TYPE  FIELDLIST
<BDNAME>  master  readonly  createtime,createbyCode,user_owner,role_owner,user_destination,role_destination,flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno
```
(ตัวอย่างนี้รวมข้อมูลผู้ใช้ + ข้อมูลภายในไว้แถวเดียวกัน — `createby` เป็น Reference ต้องเติม `Code`)
ถ้าไม่ตั้ง → field หน้าข้อมูลภายในจะไม่แสดง/แสดงผิด (เคสจริง Formloan 2026-07-22)
**⚠️ FIELDLIST ส่วนแท็บ ***ข้อมูลภายใน ไม่ตายตัว — ต่างตามตระกูลเอกสาร** เช็คทุกครั้ง: `SELECT fieldname FROM wfdisplay_displaymasterconf WHERE requestname='<doc>' AND field_subtab='ข้อมูลอ้างอิง'`
- Lead / ContactActivity / SLU: `flow_refdoctype,flow_refdocno,parent_refdoctype,parent_refdocno`
- Formintent / Formloan: `flow_refdoctype,flow_refdocno,exists_txno,parent_role_owner,role_owner`
- GLC (GLTxCostCenter): `init_type,parent_refdoctype,parent_refdocno` (flow_refdoctype/flow_refdocno ของเอกสารนี้อยู่แท็บ 2 ไม่ใช่แท็บ 12 — เช็คตำแหน่งจริงจาก spec เสมอ)
(sd.tsv hardcode ชุด Formintent ไว้ — เอกสารตระกูลอื่นต้องแก้ FIELDLIST เอง) · **ส่วนข้อมูลผู้ใช้ (createtime,createbyCode,user_owner,role_owner,user_destination,role_destination) คงที่ทุกเอกสาร รวมเข้า FIELDLIST เดียวกันเสมอ**

### ⛔⛔ ต้นเหตุจริงที่ field ไม่แสดง — config อยู่ที่เครื่อง gen (172) ไม่ใช่ปลายทาง!
**การแสดง field ของ business document คุมจากไฟล์** `businessdocumentextend\<module>\<Doc>.xml` **บนเครื่อง gen (192.168.24.172)**:
`D:\red\jboss3\server\product\deploy\red.ear\conf\red\workflow\businessdocumentextend\<module>\<Doc>.xml`
- ถ้าไฟล์นี้ **read-only** → gen เขียนทับไม่ได้ (เงียบๆ) → field config ค้างของเก่า → **จอไม่เปลี่ยนแม้ DB/webinterface.xml ปลายทางถูกครบ**
- ต้อง **เอา read-only ออก** (ทั้ง 2 ที่บนเครื่อง 172) + ตั้ง field เป็น **Show** ผ่าน admin: **`http://192.168.24.172:8080/admin/control/`** → จัดการ Business Document → **Bussiness Document Management** → เลือกเอกสาร → ช่อง field ตั้ง Not Use / Hide / **Show**
- **บทเรียน: field หายในจอ → เช็คไฟล์ businessdocumentextend บนเครื่อง gen (172) + สิทธิ์ read-only ก่อน** อย่าเสียเวลาไล่ DB/ไฟล์ปลายทาง (233) เพราะจอไม่ได้อ่านจากตรงนั้นเป็นหลัก

**BDNAME ไม่มีสูตรตายตัว** — Lead=`LD` · ContactActivity=`CAC` · PO=`PO` · PR=`PR` · Quotation=`quotation` → **ต้องถามหรือดูจากจอ (ช่องประเภทเอกสาร)**

---

## ⚠️ Gotchas — PowerShell / Excel COM บนเครื่องนี้

เจอครบทุกข้อในเซสชันเดียว เสียเวลารวมหลายชั่วโมง:

- **Python ใช้ไม่ได้** (Store stub) → อ่าน `.xls` ด้วย **Excel COM** เท่านั้น
- **export CSV ต้องใช้ format code `62` (UTF-8)** — code 6 = ANSI ทำภาษาไทยเป็น `????`
- **ข้อความไทยใน `{ }` block ของ command ยาว → PowerShell parser ค้างรอ input ทั้งสคริปต์ไม่รันเลย (ไม่มี output ใดๆ)**
  → เขียนเป็นไฟล์ `.ps1` แบบ **ASCII ล้วน** แล้วอ่านภาษาไทยจากไฟล์ข้อมูลแทน
- **⛔ กฎเข้มกว่าที่เคยเข้าใจ (เคส suninquiry 2026-07-31): Thai literal ห้ามอยู่ใน `.ps1` เด็ดขาด แม้เป็น string สั้นตัวเดียวในบรรทัดเดียว (ไม่ใช่แค่ `{ }` block ยาว)** — PowerShell 5.1 เดา encoding ไฟล์ `.ps1` จาก system codepage เมื่อไม่มี BOM ตรงกัน แม้ไฟล์เขียนผ่าน Write tool เป็น UTF-8 ก็พังได้เงียบๆ (ไม่ error แค่ตัวอักษรกลายเป็น `à¸‚à¹‰...`) → literal Thai (แม้สั้น) ต้องอ่านจากไฟล์ `.txt` ภายนอกเสมอ (`Get-Content -Encoding UTF8`) ไม่มีข้อยกเว้น
  - เวลาไฟล์ข้อมูลมีแค่ 1 บรรทัด `Get-Content` คืนค่าเป็น **string เดี่ยว ไม่ใช่ array** → `(...)[0]` จะ index ตัวอักษรตัวแรกแทนบรรทัดทั้งบรรทัด (บั๊กเงียบ ได้ผลลัพธ์สั้นผิดปกติ) ใช้ `Get-Content -Raw` หรือ `@(Get-Content ...)` แทนเสมอ
  - เขียน string สั้น 1 ตัวอักษรเข้า `.Value2` โดยไม่ตั้ง `NumberFormat="@"` ก่อน → Excel ตีความเป็นตัวเลข (เช่น "ข" กลายเป็น `3586`) ต้องตั้ง `NumberFormat="@"` ก่อนเขียนทุกครั้งที่ค่าอาจถูกตีความเป็นชนิดอื่น
- **`Copy-Item` ไฟล์ใหญ่ แล้ว `Workbooks.Open` ในสคริปต์เดียวกัน → ค้าง** ต้องแยกคนละคำสั่ง
- **assign array 2 มิติ `object[,]` เข้า `Range.Value2` → Excel ค้าง/OutOfMemory** ใช้เขียนทีละเซลล์หรือทีละแถว (1-D) แทน
- **PowerShell ตัวแปรไม่แยกพิมพ์เล็ก-ใหญ่** — `$n` ทับ `$N` เคยทำให้ loop ไม่รันแต่ `ClearContents` ไปแล้ว = ไฟล์พัง
- `$xl.Calculation=-4135` (manual) ตั้งได้**หลัง** Open เท่านั้น · `CutCopyMode` ตั้งไม่ได้ผ่าน interop · `$wb.CheckCompatibility=$false` ก่อน Save `.xls`
- **⛔ Boolean: ห้ามใช้ `.Formula='=TRUE'`** — จะได้ **สูตร** ไม่ใช่ค่า และ **redTools อ่านไม่เห็น** → `info_icon` ลง DB เป็นค่าว่าง ปุ่ม ⓘ ไม่ขึ้น (เคสจริง T-Formintent 2026-07-21)
  ต้นแบบ Lead/CAC เก็บเป็น **ค่า Boolean** (`.Formula` อ่านได้ `TRUE` ไม่มี `=`) → ใช้ **`.Value2 = $true`** (PowerShell boolean assign เข้า Value2 ได้ปกติ)
  ตรวจหลังเขียนเสมอ: `.Formula` ต้องเป็น `TRUE` ไม่ใช่ `=TRUE`
- **Excel ค้างจาก timeout จะล็อกไฟล์** ทำให้คำสั่งถัดไปค้างตามเป็นลูกโซ่ → `Stop-Process EXCEL -Force` ก่อนเสมอ
- **`Range.Copy` คัดลอกสูตรแบบ relative** → ย้ายแถวแล้วกลายเป็น `#REF!` (Value2 อ่านได้ `-2146826265`)
- **Excel แปลงข้อความ `true`/`TRUE` เป็น Boolean อัตโนมัติ** — ถ้าต้องการ text ต้องตั้ง `NumberFormat='@'` ก่อนเขียน
  (ต้นแบบ: `advance c29 #is-config-field#` = **Boolean TRUE** · `Sheet1 col9 #require#` = **String `"true"` ตัวเล็ก**)
- **network share ไป 233 ช้ามาก** — recursive grep timeout ให้ copy ไฟล์มาวิเคราะห์ในเครื่องแทน

---

## 🔍 Debug — item tab ไม่แสดง

ไล่ตามลำดับนี้ (เคสจริงใช้เวลานานเพราะไล่ผิดทาง):

1. **เทียบกับเอกสารอื่นที่ทำงานได้ก่อนอื่นใด** — "เอกสารที่มี item แบบเดียวกันแสดงยังไง" คำถามนี้ประหยัดที่สุด
2. เช็ค `webinterface.xml` บน **233** ว่ามี `<page name="...">` ของ item ไหม (+ ดู `LastWriteTime`)
3. เปิด DevTools → console หา `nitobi.initGrid ... Success: DeleteItemForm<X>` = grid สร้างสำเร็จ
4. ถ้า grid สร้างแล้วแต่ไม่เห็น → สแกน DOM ทุก frame หา element แล้วไล่ ancestor หาตัวที่ `display:none`/`visibility:hidden`

**ต้นเหตุที่เคยเจอ (2026-07-21)**: `header_master.jsp:4139-4146`
```js
var earlyFtList = d.getElementById('allFooterTabList');
if (earlyFtList && earlyFtList.querySelectorAll('td[onclick*="setSwapActiveTab"]').length === 0) {
  d.body.classList.add('no-footer-tab');
  // + display:none ทุก [id$="_footerTabDiv"]
}
```
ถ้าไม่มีปุ่มแท็บใน `allFooterTabList` เลย → ซ่อนพื้นที่แท็บ item ทั้งหมด → nitobi grid วัดขนาดตอนถูกซ่อนได้ `0×0` ค้าง
(อีกจุดที่ใส่ class เดียวกัน: `header_master.jsp` ~5475)

**ตาราง config ที่ตรวจแล้ว "ไม่ใช่สาเหตุ" — อย่าไล่ซ้ำ**: `wfdisplayitemdisplaytab` (ไม่มีแถวก็แสดงได้) · `wfdisplayitemsubtab` (0 แถวทั้ง DB) · `wfdisplayitemmode` (20 แถวทั้ง DB) · `wfdisplay_displaytabconf` · `displayoptionconf` · `displayattributeconf`

---

## Per-doc — ถามก่อนเริ่ม (ถ้า casebook ยังไม่มี)
- ชื่อไฟล์ใบงาน + layout spec (`ERP_*_Header_vN.xlsx`) ทั้งฝั่ง Header และ Item
- **BDNAME** (เดาไม่ได้)
- field ไหนต้องมีปุ่ม ⓘ (`#is-config-field#`)
- มี field ใหม่ที่ยังไม่มีในไฟล์เดิมไหม (เช่น `businessentity`)
- readonly field มีไหม (`wfdisplay_displayattributeconf`)

## Step สุดท้าย: บันทึกลง casebook (สำคัญ — นี่คือหัวใจ)
แปลงเสร็จ **append 1 แถวลง `casebook.md`** เสมอ: เอกสาร, module, BDNAME, item, quirk, สถานะ
เจอ pattern ระดับโมดูล → จดใน section "Module patterns"

## หมายเหตุ
- Skill นี้ **เฉพาะงาน Excel gen** — form ใช้ [[awaken-form]] · report ใช้ [[awaken-report]]
- ห้าม commit/push/restart server เอง (กฎ global) · ไม่แก้ DB จริงถ้าไม่ได้สั่ง
- **ต้นฉบับใน `Transaction\` ห้ามแก้ทับ** — แปลงลง `new_Transaction\` เสมอ
- ก่อนฟันธงสาเหตุใดๆ ให้ยืนยันกับ target จริง (233/137) ไม่ใช่ clone ในเครื่อง — ดู [[2026-07-21_reread-own-evidence-before-asserting]]

### Post-Generate item config

- Verify `wfdisplayitemdisplaytab` and `wfdisplayitemsubtab` independently after Generate.
- Query both the spec BDNAME and the runtime `requestName`; redTools can persist item rows under the runtime name rather than the short BDNAME.
- Do not add `wfdisplay_displayattributeconf` just to complete four config blocks. Add it only for fields the layout/requirement says must be readonly.
# Runtime BDNAME alias — ตรวจทุกครั้งก่อนสรุปว่า readonly ผิด

- `wfdisplay_displayattributeconf.BDNAME` ต้องตรงกับค่า `requestName`/`txType` ที่หน้า runtime ใช้จริง ไม่ใช่อาศัย BDNAME จาก spec หรือ workflow mapping อย่างเดียว
- ตรวจใน Browser Console ก่อนแก้ DB:
  ```javascript
  console.table(
    [...document.querySelectorAll('input')]
      .filter(x => ['requestName','txType','useWorkFlow'].includes(x.id))
      .map(x => ({ id:x.id, value:x.value }))
  );
  ```
- ถ้า create page ใช้ชื่อโมดูลเป็น `requestName` แต่ `txType` ยังว่าง ให้มี readonly row สำหรับ runtime request name เพิ่มจาก BDNAME ย่อ โดยใช้ FIELDLIST ชุดเดียวกัน
- ตัวอย่างที่ยืนยันจาก UI จริง: Change Doc POSOB ใช้ทั้ง `CPOSOB` และ alias `changeposoutbounddelivery`; ถ้ามีเฉพาะ `CPOSOB` readonly จะไม่ทำงานบนหน้า Create
- ห้ามแก้ `wfinputvalidation`/`wfinputvalidationitem` เพื่อเดาสาเหตุก่อนตรวจ `requestName`, `txType` และชื่อ input จริงจาก DOM
