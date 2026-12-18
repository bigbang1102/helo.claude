# AS — สินทรัพย์ถาวร (Fixed Assets)

โมดูลทะเบียนสินทรัพย์: รับสินทรัพย์เข้า (มักต่อจากใบรับสินค้า IB ของจัดซื้อ), โอนย้าย, ขาย, ตัดจำหน่าย/ยกเลิก, แจ้งซ่อม/ซ่อม, นำออกนอกสถานที่, ตรวจนับ, ปรับปรุง และคำนวณค่าเสื่อมรายงวดที่สร้างใบบันทึกบัญชี (Gltx) อัตโนมัติ
ทุกเอกสารเดินด้วย workflow BP กลุ่ม `GEN_AS_*` (รุ่นปัจจุบัน) มี BP รุ่นเก่า `AA_*` และงานซ่อมแบบ PM (`PM_Repair_ASSET*`) อยู่คู่กัน
บน UAT 233 มีข้อมูลจริงน้อยมาก (Assets 18 แถว, ใบรับสินทรัพย์ 1, ใบคำนวณค่าเสื่อม 1) จึงยืนยันได้แค่ "flow ที่ตั้งไว้" ไม่ใช่การใช้งานจริง

ที่มา: `data/business-processes.md`, `data/document-types.md`, `data/process-graph.md`, `data/menu-master-transaction.md`, `data/screens-and-menu-pages.md`, `data/reports-catalog.md`, `data/menu-reports-standard.md` และ XML ดิบของ BP/predefineaction (ดึงจาก 233 วันที่ 2026-12-18)

---

## Master data

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก | rows UAT | ใช้ทำอะไร |
|---|---|---|---|---|
| Assets | AS- สินทรัพย์ / สินทรัพย์ | assetsassets | 18 | ทะเบียนสินทรัพย์รายตัว ลูก: depreciationitem, outofareaitem, transferitem, repairitem, attach, distributeprofitcenter, distributecostcenter (กระจาย PC/CC) |
| Assetsclass | AS- กลุ่มสินทรัพย์ / ข้อมูลกลุ่มสินทรัพย์ | assetsclassassetsclass | 22 | กลุ่ม/คลาสสินทรัพย์ (ตัวกำหนดบัญชีและค่าเสื่อม — อนุมาน) ลูก: assetvalueitem, branchitem; ค่าเสื่อมสะสมระดับคลาสถูกอัปเดตตอนยืนยัน ASD |
| Assetsgroup | Assets group / กลุ่มสินทรัพย์ | assetsgroupassetsgroup | 13 | กลุ่มสินทรัพย์ ถูกสร้างอัตโนมัติตอนยืนยัน IB (FT_66_01_01) |
| Assetgroup | assetgroup | assetgroupassetgroup | 0 | ไม่พบการใช้ใน BP (น่าจะรุ่นเก่า/ซ้ำกับ Assetsgroup) |
| Assettype | AssetType / ประเภทสินทรัพย์ | assettypeassettype | 0 | ประเภทสินทรัพย์ |
| Assetsbom | assetsbom | assetsbomassetsbom | 0 | ไม่พบการใช้ใน BP |
| Matgroupasasset | AS- กลุ่มวัสดุของกลุ่มสินทรัพย์ / กลุ่มสินค้าที่เป็นสินทรัพย์ | matgroupasassetmatgroupasasset | 21 | map กลุ่มสินค้า (materialgroup) → Assetsclass ใช้ตัดสินว่าบรรทัดใน IB เป็นสินทรัพย์หรือไม่ (FT_66_01_01) |
| Depreciationkey | AS- ค่าเสื่อม / ประเภทการคิดค่าเสื่อม | depreciationkeydepreciationkey | 4 | คีย์ค่าเสื่อม |
| Depreciationmethod | AS-วิธีคำนวณค่าเสื่อม / วิธีการคิดค่าเสื่อมราคา | depreciationmethoddepreciationmethod | 2 | วิธีคิดค่าเสื่อม (เช่น เส้นตรง — ไม่ได้เปิดดูค่าในตาราง) |
| Depreciationarea | DepreciationArea / ขอบเขตการคำนวณค่าเสื่อม | depreciationareadepreciationarea | 0 | ขอบเขตค่าเสื่อม (แนว SAP depreciation area) ยังไม่มีข้อมูล |

Backend document ที่ไม่มีตาราง/ไม่มี BP อ้างถึง: `Assetdepreciation`, `Postdepreciation` (มีแค่ใน businessdocument/documenttype/loader) — ไม่พบ posting ค่าเสื่อมลง ledger แยก

เมนู Master ใน role 285: Assets, AssetsClass, MatGroupAsAsset, Depreciationkey, DepreciationMethod (Assetsgroup/Assettype/Depreciationarea มีหน้าจอแต่อยู่ role อื่น 2–3 role)

---

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย (txtype) | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Grassets | ASP (ใช้ใน BP), GA (ไม่พบ BP) | ใบรับสินทรัพย์ (as-GRAsset) | grassetsgrassets | 1 | รับสินทรัพย์เข้า → สร้าง Assets master อัตโนมัติ; ลูก materialitem, inbouddeliveryitem |
| Transferassets | AST (ใช้ใน BP), TA (ไม่พบ BP) | ใบโอนย้ายทรัพย์สิน | transferassetstransferassets | 0 | โอนย้ายสินทรัพย์ → แตกเป็น ASS (ออก) + ASP (เข้า); ลูก giassetsitem, grassetsitem |
| Giassets | ASS | ใบขายสินทรัพย์ / ใบเบิกทรัพย์สิน (as-GIAsset) | giassetsgiassets | 0 | ขาย/เบิกสินทรัพย์ออก อัปเดต Assets |
| Retirementassets | ASR | ใบยกเลิกสินทรัพย์ | retirementassetsretirementassets | 0 | ตัดจำหน่าย/ยกเลิกสินทรัพย์ |
| Repairrequestassets | ASQ | ใบแจ้งซ่อมสินทรัพย์ | repairrequestassetsrepairrequestassets | 0 | แจ้งซ่อม (ต้นทางของ ASW) |
| Repairassets | ASW | ใบซ่อมสินทรัพย์ | repairassetsrepairassets | 0 | บันทึกการซ่อม มี status_repair / repair_result |
| Requestoutareaassets | ASO | ใบนำสินทรัพย์ออกนอกสถานที่ | requestoutareaassetsrequestoutareaassets | 0 | ขออนุมัตินำออก → ยืนยันรับคืน |
| Countingassets | ASC | ใบตรวจนับสินทรัพย์ | countingassetscountingassets | 0 | ตรวจนับสินทรัพย์ |
| Adjustassets | ASJ | ใบปรับปรุงปริมาณทรัพย์สิน (AS- Adjust Asset) | adjustassetsadjustassets | 0 | ปรับปรุงข้อมูล/มูลค่าสินทรัพย์; ลูก assetitem |
| Depreciationrun | ASD | ใบคำนวณค่าเสื่อมราคาทรัพย์สิน (AS-DepreciationRun) | depreciationrundepreciationrun | 1 | คำนวณค่าเสื่อมรายงวด → อัปเดต Assets/Assetsclass + สร้าง Gltx; ลูก drepreciationglitem, assetsclassitem, depreciationassetitem, attachitem |
| Calculatedepreciation | (ใช้ชื่อเต็ม) | ประมวลผลคำนวณค่าเสื่อม | calculatedepreciationcalculatedepreciation | 0 | รุ่นเก่า (AA_005) คำนวณตามกลุ่มสินทรัพย์ |
| Depreciationupdate | — | — | depreciationupdatedepreciationupdate | 0 | ไม่พบ BP |
| Personnelasset | — | แบบฟอร์มส่งมอบ/รับมอบทรัพย์สิน | personnelassetpersonnelasset | 0 | มีหน้าจอ (1 role) ไม่พบ BP |
| Workorder | WO, WOA | ใบแจ้งซ่อม (PM) | workorderworkorder | 0 | WOA ใช้ใน PM_Repair_ASSET |
| Jobticket | JT, JTA | ใบงานซ่อม (PM) | jobticketjobticket | 0 | JTA ใช้ใน PM_Repair_ASSET |
| Pmschedule | — | ตารางซ่อมบำรุง | pmschedulepmschedule | 0 | มีหน้า `pm_viewCalendar.jsp` ไม่พบ BP |
| Countingstock | — | ใบตรวจนับสต็อก | countingstockcountingstock | 0 | อยู่ใน AA_010 (เป็นงาน MM ไม่ใช่สินทรัพย์) |

หน้าจอ (จำนวนเมนู/role ที่ชี้มา): grassets 30/28, depreciationrun 24/22, assets 21/20, giassets 15/14, transferassets 11/10, countingassets 8/8, adjustassets 8/8, repairrequestassets 8/7, requestoutareaassets 8/7, repairassets 7/7, retirementassets 5/4, calculatedepreciation 3/2 — ใบรับสินทรัพย์และใบคำนวณค่าเสื่อมเป็นสองหน้าที่ลูกค้าเปิดใช้มากที่สุด

---

## Flow หลัก

### ภาพรวมวงจรชีวิตสินทรัพย์

```
 PO ─► IB (GEN_PC_005, ยืนยัน) ──FT_66_01_01──► ASP ใบรับสินทรัพย์ (GEN_AS_001_grassets)
                                                    │ active ─(auto)─ FT_52_01 ─► Assets (master ใหม่)
                                                    ▼
                                                 ASP success
 Assets ─┬─► AST โอนย้าย (GEN_AS_002_transferassets) ─► ASS (ออก) + ASP (เข้า) + อัปเดต Assets
         ├─► ASQ แจ้งซ่อม (GEN_AS_005*) ─► ASW ซ่อม (GEN_AS_006*) ─► ปิดงาน
         ├─► ASO นำออกนอกสถานที่ (GEN_AS_007*) ─► ยืนยันรับคืน
         ├─► ASC ตรวจนับ (GEN_AS_008*)
         ├─► ASJ ปรับปรุง (GEN_AS_010*) ─► อัปเดต Assets
         ├─► ASD ค่าเสื่อมรายงวด (GEN_AS_009_depreciationrun) ─► อัปเดต Assets/Assetsclass + Gltx ─► GEN_AC_005
         ├─► ASS ขาย (GEN_AS_003*)   ◄── OB ขาย (GEN_SD_002_Outbound) ─FT_66_02_01─ สร้าง ASS อัตโนมัติ
         └─► ASR ยกเลิก/ตัดจำหน่าย (GEN_AS_004*)
```

### รูปแบบอนุมัติหลายระดับ (ใช้ซ้ำทุก BP `GEN_AS_0xx_<doc>`)

ทุก BP รุ่นใหม่มี flow auto (`autoactiontype=timenow`) หลังสร้าง แล้วแยกตามตัวแปรระบบ (VG):
1. `<FLAG>` ≠ Y (หรือ `_AUTO_Approve` = Y) → ไปสถานะสุดท้ายทันที (success/active)
2. ไม่เช่นนั้นเทียบยอดกับเกณฑ์ `<FLAG>_01` / `<FLAG>_02`:
   - ยอด ≤ `_01` → `wait` (ระดับ 1)
   - `_01` < ยอด ≤ `_02` → `wait1` (ระดับ 2)
   - ยอด > `_02` → `wait2` (ระดับ 3)
3. แต่ละระดับมี flow "แก้ไข ระดับที่ n" (วนอยู่สถานะเดิม) และ "ยืนยัน/อนุมัติ ระดับที่ n" → สถานะสุดท้าย
4. BP ที่ใช้ `ApproveFacade` (สถานะ `approvestate`): approveStatus Y → สถานะสุดท้าย, U → `unapprove`
5. ยอดที่ใช้เทียบ: `netamount_after_vat` (ASP, ASS, ASW), `price_assets_gi` (AST) หรือสลับด้วยธง `*_PRICE_ASSETS`: Y → `price_assets`, N → `price_depreciation` (ASR, ASQ, ASO, ASC, ASD, ASJ)

| BP | เอกสาร | VG ธง / เกณฑ์ | สถานะสุดท้าย |
|---|---|---|---|
| GEN_AS_001 / GEN_AS_001_grassets | ASP | GEN_AS_001_CONFIRM_ASP (+_01/_02) | success (001) / active→success (grassets) |
| GEN_AS_002 / _transferassets | AST | GEN_AS_002_AST_AUTO_Approve (+_01/_02) | success / unapprove |
| GEN_AS_003 / _giassets | ASS | GEN_AS_003_ASS_AUTO_Approve (+_01/_02) | success / unapprove |
| GEN_AS_004 / _retirementassets | ASR | GEN_AS_004_ASR_AUTO_Approve (+_01/_02, _PRICE_ASSETS) | success / unapprove |
| GEN_AS_005 / _repairrequestassets | ASQ | GEN_AS_005_ASQ_AUTO_Approve (+_01/_02, _PRICE_ASSETS) | active / unapprove |
| GEN_AS_006_repairassets | ASW | GEN_AS_006_CONFIRM_ASW (+_01/_02) | active → success |
| GEN_AS_007 / _requestoutareaassets | ASO | GEN_AS_007_ASO_AUTO_Approve (+_01/_02, _PRICE_ASSETS) | active → success |
| GEN_AS_008_countingassets | ASC | GEN_AS_008_CONFIRM_ASC (+_01/_02), GEN_AS_008_CONFIRM_PRICE_ASSETS | success |
| GEN_AS_009_depreciationrun | ASD | GEN_AS_009_CONFIRM_ASD (+_01/_02), GEN_AS_009_CONFIRM_PRICE_ASSETS | success (undo → cancel) |
| GEN_AS_010 / _adjustassets | ASJ | GEN_AS_010_CONFIRM_ASJ (+_01/_02), GEN_AS_010_CONFIRM_PRICE_ASSETS | success |

หมายเหตุ: ใน `GEN_AS_007_requestoutareaassets.xml` พบชื่อ VG สะกดสองแบบ `GEN_AS_007_ASO_AUTO_Approve_PRICE_ASSETS` และ `GEN_AS_007_ASo_AUTO_Approve_PRICE_ASSETS` (ตัว o เล็ก) — น่าจะเป็นบั๊กที่ทำให้บางเงื่อนไขไม่เคยจริง (อนุมาน)

### 1) รับสินทรัพย์ — GEN_AS_001 / GEN_AS_001_grassets (ASP)

```
IB(active1)@GEN_PC_005 ──► ASP new ─auto─► success | wait | wait1 | wait2      (GEN_AS_001: จบที่ success)
                                       └─► active | wait.. ─► active ─auto[6]─► success   (grassets)
```
1. ต้นทาง: สร้างเองจากหน้าจอ หรือถูกสร้างอัตโนมัติจาก IB ของจัดซื้อ (GEN_PC_005 flow 4/6/10 เรียก predefine `FT_66_01_01_Create_Grassets_From_IB`)
   - `FT_66_01_01`: อัปเดต IB.is_asset, สร้าง Assetsgroup, สร้าง Grassets เมื่อ movementtype ของ IB อยู่ใน VG `GEN_PC_005_AUTO_CREATE_GRASSETS_MOVEMENTTYPE` และกลุ่มสินค้า map ผ่าน Matgroupasasset → Assetsclass (สถานะ release) แล้ว `createDIPI` เข้า BP `GEN_AS_001_grassets`
2. flow 2 (auto) แยกระดับอนุมัติตาม `GEN_AS_001_CONFIRM_ASP` และ `netamount_after_vat`
3. flow 3/4, 7/8, 9/10 = แก้ไข/ยืนยัน ระดับ 1–3
4. (grassets เท่านั้น) flow 6 auto จาก active: predefine `FT_52_01_Create_Assets_From_Grassets` → `AssetsFacade.create` ทีละ MaterialItem (ข้ามถ้า flow_refdoctype = AST) + อัปเดตสถานะสินทรัพย์ใน IB (AA_P_003) → ASP success
5. BP `GEN_AS_001` (ไม่มี _grassets) ไม่มีขั้นสร้าง Assets — จบที่ success เลย

### 2) โอนย้าย — GEN_AS_002 / GEN_AS_002_transferassets (AST)

1. GEN_AS_002: flow 1 ถ้า `GEN_AS_002_AST_AUTO_Approve`=Y → success ทันที (เรียก TransferassetsFacade.update + AssetsFacade.update) ไม่เช่นนั้น new + ApproveFacade; flow 2 อนุมัติ Y→success, U→unapprove
2. GEN_AS_002_transferassets: flow 3 auto แยกระดับตาม `price_assets_gi`; flow 5/7/9 อนุมัติระดับ 1–3 (Y→success, U→unapprove)
3. เมื่อ success เรียก predefine 3 ตัว:
   - `FT_66_02_02_Create_Giassets_From_AST` → สร้าง ASS เข้า `GEN_AS_003_giassets` (ฝั่งโอนออก)
   - `FT_66_02_02_Create_Grassets_From_AST` → สร้าง ASP เข้า `GEN_AS_001_grassets` (ฝั่งรับเข้า; FT_52_01 จะไม่สร้าง Assets ซ้ำเพราะ refdoctype = AST)
   - `AS_M_001_Update_Assets_GR_By_AST` → อัปเดต Assets ตามการโอน (ข้ามเมื่อ movementtypeCode = AST-03 — ความหมาย AST-03 ไม่พบข้อมูล)

### 3) ขาย/เบิกสินทรัพย์ — GEN_AS_003 / GEN_AS_003_giassets (ASS)

1. GEN_AS_003: สร้าง → success หรือ new+Approve; อนุมัติ Y→success, U→unapprove (AssetsFacade.update)
2. GEN_AS_003_giassets: flow 4 auto แยกระดับตาม `GEN_AS_003_ASS_AUTO_Approve` + `netamount_after_vat`; ทุกขั้นยืนยันเรียก GiassetsFacade.update + AssetsFacade.update
3. ต้นทางอัตโนมัติ: OB ขาย (`GEN_SD_002_Outbound`) เรียก `FT_66_02_01_Create_Giassets_From_OB` เมื่อมี AssetItem > 0 และ movementtype อยู่ใน VG `GEN_SD_002_AUTO_CREATE_GIASSETS_MOVEMENTTYPE` → อัปเดต OB.is_asset + สร้าง ASS เข้า GEN_AS_003_giassets; และจาก AST (ข้อ 2)

### 4) ยกเลิก/ตัดจำหน่าย — GEN_AS_004 / GEN_AS_004_retirementassets (ASR)

1. GEN_AS_004: เหมือนแบบ ApproveFacade (Y→success, U→unapprove) เรียก AssetsFacade.update
2. GEN_AS_004_retirementassets: flow 1 สร้างแล้วเป็น **success ทันที** แล้ว flow 3 (auto) เริ่มจาก ASR(success) แยกไป success/wait/wait1/wait2 → อนุมัติระดับ 1–3 (flow 5/8/10) → success/unapprove
   - ข้อสังเกต: เอกสารเป็น success ก่อนอนุมัติ และ BP นี้ไม่เรียก AssetsFacade.update — ไม่แน่ใจว่าสินทรัพย์ถูกปิดสถานะที่ไหน (ดูช่องว่าง)

### 5) แจ้งซ่อม → ซ่อม — GEN_AS_005* (ASQ) → GEN_AS_006* (ASW)

```
ASQ new ─(auto/approve)─► ASQ active ──► ASW new ─► (ดำเนินการซ่อม) ─► wait ↺ / active ─► success
```
1. ASQ: `GEN_AS_005_ASQ_AUTO_Approve` (+_PRICE_ASSETS) → active หรือรออนุมัติระดับ 1–3 (Y→active, U→unapprove)
2. ASW สร้างจาก ASQ(active) (edge ใน process-graph: GEN_AS_005→GEN_AS_006, _repairrequestassets→_repairassets)
3. GEN_AS_006: flow 2 "ดำเนินการซ่อมสินทรัพย์" — status_repair = Close หรือ Cancel → active, อื่น ๆ → wait (วนทำต่อได้); flow 3 "ปิดงานซ่อม" active→success (เงื่อนไข repair_result = F)
4. GEN_AS_006_repairassets: flow 3 auto แยกระดับตาม `GEN_AS_006_CONFIRM_ASW` + netamount_after_vat → active; แก้ไขได้ในสถานะ active (flow 4); flow 5 ยืนยัน → success

### 6) นำออกนอกสถานที่ — GEN_AS_007* (ASO)

1. สร้าง → อนุมัติ (`GEN_AS_007_ASO_AUTO_Approve` +_PRICE_ASSETS, ระดับ 1–3) → active (U→unapprove)
2. "ยืนยันรับสินทรัพย์คืน" active → success (GEN_AS_007 เรียก RequestoutareaassetsFacade.update + AssetsFacade.update ทั้งตอนอนุมัติและตอนรับคืน — น่าจะบันทึก outofareaitem ใน Assets, อนุมาน)

### 7) ตรวจนับ — GEN_AS_008 / GEN_AS_008_countingassets (ASC)

1. GEN_AS_008: สร้าง → แก้ไข (วน new) → ยืนยัน success
2. _countingassets: auto แยกระดับ (`GEN_AS_008_CONFIRM_ASC`, `GEN_AS_008_CONFIRM_PRICE_ASSETS`) → ยืนยันระดับ 1–3 → success
3. ไม่พบ predefine ปรับปรุงทะเบียนจากผลนับ (ต้องทำ ASJ แยก — อนุมาน)

### 8) คำนวณค่าเสื่อม — GEN_AS_009 / GEN_AS_009_depreciationrun (ASD)

```
ASD new [FT_67_Update_Asset] ─auto[3]─► success | wait | wait1 | wait2 ─(ยืนยันระดับ n)─► success
         success: FT_67_01_01_Update_Asset_Depreciation + FT_48_06_21_CreateGltx_ASD_wildfly
         undo: GEN_AC_M_GL_Reverse + เปลี่ยน ASD เป็น cancel
```
1. flow 1 สร้าง + predefine `FT_67_Update_Asset` (DepreciationrunFacade.update ผ่าน F_67_01_01_Update_AssetsItem, F_68_Update_Asset — เติม/คำนวณรายการสินทรัพย์ในเอกสาร, อนุมานจากชื่อฟังก์ชัน); แก้ไขระดับ n ก็เรียกซ้ำ
2. flow 3 auto แยกระดับ (`GEN_AS_009_CONFIRM_ASD`, `_01/_02`, `GEN_AS_009_CONFIRM_PRICE_ASSETS` เลือก price_assets/price_depreciation)
3. เมื่อ success (flow 3/5/7/9):
   - `FT_67_01_01_Update_Asset_Depreciation`: F_67_01_02 อัปเดตค่าเสื่อมรายงวดใน Assets, F_67_01_03 อัปเดตยอดสรุปค่าเสื่อมใน Assets, F_67_01_04 อัปเดตค่าเสื่อมระดับ Assetsclass — เฉพาะบรรทัด depreciation_amount > 0
   - `FT_48_06_21_CreateGltx_ASD_wildfly`: สร้าง Gltx แล้วเริ่ม BP `GEN_AC_005`
4. undo-action ของ flow ยืนยัน: predefine `GEN_AC_M_GL_Reverse` (กลับรายการ GL) + `changeStateWFDIList` → ASD cancel
5. GEN_AS_009 (รุ่นง่าย): new → แก้ไข → success ไม่มี predefine (ไม่สร้าง GL)

### 9) ปรับปรุงสินทรัพย์ — GEN_AS_010 / GEN_AS_010_adjustassets (ASJ)

1. GEN_AS_010: `GEN_AS_010_CONFIRM_ASJ` ≠ Y → success ทันที; = Y → new → ยืนยัน success (ไม่มี predefine)
2. _adjustassets: auto แยกระดับ → ยืนยันระดับ 1–3 → success; ทุกขั้น success เรียก `FT_67_Update_Assets_Adjust` (AssetsFacade.update ผ่าน AS_P_003_Update_Assets_Adjust)

### 10) BP รุ่นเก่า AA_* (ใช้ชื่อเอกสารเต็มเป็น txtype)

| BP | [industry] | Flow |
|---|---|---|
| AA_001_CreateAssets, AA_002_transferAssets | — | ไฟล์ว่าง (name="null" ไม่มี flow) = รายการ `null` ในกลุ่ม อื่นๆ |
| AA_003_SaleAssets | Restaurant | Giassets new → success (AssetsFacade.update) |
| AA_004_RetireAssets | — | Retirementassets new → success (AssetsFacade.update) |
| AA_005_CalculateDepreciation | GEN | Calculatedepreciation new → success "คำนวณค่าเสื่อมราคาสินทรัพย์" (AssetsFacade.update) ไม่สร้าง GL |
| AA_006_RepairRequestAssets | GEN | Repairrequestassets new → active |
| AA_007_RepairOrderAssets | GEN | สร้างจาก Repairrequestassets(active) → new → active (AssetsFacade.update) → success |
| AA_008_RequestOutAreaAssets | SIIT | new+Approve → Y: active / U: cancel → ยืนยันรับคืน success |
| AA_009_CountingAssets | SIIT | new → (1001 Edit Job) → success |
| AA_010_CountingStock | SIIT | Countingstock new → success (งานตรวจนับสต็อก ไม่ใช่สินทรัพย์) |

### 11) ซ่อมแบบ PM — PM_Repair_ASSET / PM_Repair_ASSET_TMP

ทั้งสอง BP เหมือนกันทุก flow:
1. สร้าง WOA (Workorder) + สร้าง Jobticket (เงื่อนไข assign_employee = N)
2. "นัดหมายซ่อมสินทรัพย์" WOA new → JTA new
3. "ดำเนินการซ่อม" JTA: status_repair Close/Cancel → active, อื่น ๆ → wait
4. "ปิดงานซ่อม" JTA active → success (repair_result = F)
- ไม่ผูกกับ Assets/ASQ ใน BP (ไม่พบ edge ใน process-graph)

---

## เชื่อมกับโมดูลอื่น

| ทิศทาง | จาก → ไป | กลไก | หลักฐาน |
|---|---|---|---|
| PC → AS | IB (GEN_PC_005) → ASP (GEN_AS_001_grassets) | predefine FT_66_01_01 + createDIPI; คุมด้วย VG `GEN_PC_005_AUTO_CREATE_GRASSETS_MOVEMENTTYPE` | process-graph `GEN_PC_005 -> GEN_AS_001_grassets (IB)` |
| SD → AS | OB (GEN_SD_002_Outbound) → ASS (GEN_AS_003_giassets) | predefine FT_66_02_01; VG `GEN_SD_002_AUTO_CREATE_GIASSETS_MOVEMENTTYPE` | predefineaction |
| AS → AS | AST → ASS + ASP | FT_66_02_02 ×2 | predefineaction |
| AS → AS | ASQ → ASW | newFrom ASQ(active) | process-graph |
| AS → AC | ASD → Gltx (GEN_AC_005) | FT_48_06_21_CreateGltx_ASD_wildfly; undo GEN_AC_M_GL_Reverse | BP XML |
| MM | Matgroupasasset ผูก materialgroup ↔ Assetsclass | master | document-types |
| CO | Assets.distributeprofitcenter / distributecostcenter | child table กระจายค่าเสื่อม (อนุมาน) | document-types |

ไม่พบการเชื่อมกับ AP/AR โดยตรง (ขายสินทรัพย์ไม่สร้าง AR ใน BP ของ AS)

---

## ผลต่อสต็อก/บัญชี

- **สต็อก**: เอกสาร AS ไม่เรียก posting สต็อก (ไม่พบ FT_19_* ใน GEN_AS) — การเคลื่อนไหวของสินค้าจริงเกิดที่ IB/OB ฝั่ง PC/SD ก่อนถูกแปลงเป็นเอกสาร AS
- **ทะเบียนสินทรัพย์**: อัปเดตผ่าน `AssetsFacade.create/update` ใน ASP(grassets), AST, ASS, ASR(GEN_AS_004), ASO(GEN_AS_007), ASJ(_adjustassets), ASD และ AA_* ทุกตัวที่มี AssetsFacade.update
- **บัญชี GL**: พบการสร้าง GL อัตโนมัติ **เฉพาะ ASD** (ค่าเสื่อม) ผ่าน FT_48_06_21 → Gltx → BP GEN_AC_005; ยกเลิกด้วย GL reverse
- ราคาทุนตอนรับสินทรัพย์น่าจะลงบัญชีไปแล้วที่ IB/AP ฝั่งจัดซื้อ (อนุมาน — ไม่พบ GL ใน ASP)
- ขาย (ASS) / ตัดจำหน่าย (ASR) / ปรับปรุง (ASJ) / โอน (AST): **ไม่พบการสร้าง GL** ใน BP — กำไร/ขาดทุนจากการขาย, การตัดค่าเสื่อมสะสม ต้องบันทึกที่อื่น (OB/AR ฝั่ง SD หรือ manual GL — อนุมาน)
- Backend `Postdepreciation`/`Assetdepreciation` ไม่ถูกใช้ — ไม่มี sub-ledger ค่าเสื่อมแยก ค่าเสื่อมสะสมเก็บอยู่ในตารางลูกของ Assets/Assetsclass

---

## รายงาน

**ชุดมาตรฐาน (เมนู "รายงานสินทรัพย์" role 5)**
- AS-A01-0 รายการสินทรัพย์ (`AS/A/01/0/filter_assets_listing.jsp`)
- AS-A02-0 ชื่อในเมนู "กระดาษทำการบัญชีแบบร่าง" แต่ reportName ใน URL = "รายการค่าเสื่อมราคาสะสม" (`AS/A/02/0/filter_assets_listing.jsp`) — ชื่อเมนูไม่ตรงเนื้อหา

**รุ่นเก่า/เฉพาะลูกค้า**
- `report_assets/filter_assets_listing.jsp` — AS10 รายการสินทรัพย์ / BT16 รายงานทรัพย์สิน
- `report_assets/assets_listing/filter_assets_listing.jsp` — AS11 รายการค่าเสื่อมราคาสะสม
- `assetdepreciation/…/assetdepreciationmovement.rxml`, `assetdepreciationsummary.rxml` — ความเคลื่อนไหว/สรุปค่าเสื่อม
- `form/countingassets/countingassets/countingassets.jsp` — รายงานการตรวจนับสินทรัพย์

**ฟอร์มพิมพ์ต่อเอกสาร (.rxml)**: assets, assetsclass, assetgroup, assetsbom, assettype, matgroupasasset, depreciationarea, depreciationkey, depreciationmethod, depreciationrun, calculatedepreciation, grassets, giassets, transferassets, retirementassets, repairrequestassets, repairassets, requestoutareaassets, countingassets, adjustassets, workorder, jobticket, repairorder

**ระวังชื่อหลอก**: `form/assets/gistock`, `inventorylastprice`, `inventorybalance`, `stock_listing` อยู่ใต้โฟลเดอร์ assets แต่เป็นรายงาน **วัสดุ** (เบิกจ่าย/ราคาซื้อล่าสุด/คงเหลือ/ทะเบียนวัสดุ) ไม่ใช่สินทรัพย์ถาวร

---

## ข้อสังเกตสำหรับ ERP ใหม่ (ความเห็น)

1. **เป็น core module** — ทุกลูกค้าต้องมีทะเบียนสินทรัพย์+ค่าเสื่อม แต่ของเดิมเบาเกินไปสำหรับมาตรฐานบัญชี: ควรออกแบบใหม่ให้ครบ
   - GL อัตโนมัติสำหรับ ขาย (กำไร/ขาดทุน, ล้างค่าเสื่อมสะสม), ตัดจำหน่าย, ปรับปรุงมูลค่า, โอนข้ามศูนย์ต้นทุน — ของเดิมมีแค่ค่าเสื่อม
   - sub-ledger ค่าเสื่อมรายงวดต่อสินทรัพย์ (แทน `Postdepreciation` ที่ประกาศไว้แต่ไม่ใช้) เพื่อ reverse/คำนวณย้อนหลังได้
   - รองรับ depreciation area/หลายสมุด (บัญชี vs ภาษี) — ของเดิมมี master `Depreciationarea` แต่ว่าง
2. **ยุบ BP ซ้ำ 3 รุ่น** (AA_*, GEN_AS_00x, GEN_AS_00x_<doc>) เหลือรุ่นเดียว และใช้ approval engine กลางแทนการ copy flow ระดับ 1–3 ทุกเอกสาร (ของเดิมมีชื่อ VG สะกดผิดที่ ASO แล้วไม่มีใครเห็น)
3. **เก็บไว้**: การสร้างสินทรัพย์อัตโนมัติจากใบรับสินค้า (IB) โดย map กลุ่มสินค้า → คลาสสินทรัพย์ และการสร้างใบขายสินทรัพย์จาก OB — เป็นจุดที่ช่วยผู้ใช้จริง
4. การโอนย้าย = GI ฝั่งต้นทาง + GR ฝั่งปลายทาง เป็นแบบ document-pair ที่ซับซ้อนเกินจำเป็นถ้าโอนภายในบริษัท — พิจารณาให้เป็นเอกสารเดียวที่ปรับ location/CC ของสินทรัพย์ เว้นแต่ต้องโอนข้ามนิติบุคคล
5. งานซ่อม: ของเดิมมีสองชุดแยกกัน (ASQ/ASW ของ AS กับ WOA/JTA ของ PM) และไม่ผูกถึงกัน — ควรมีชุดเดียวที่ผูกกับสินทรัพย์และต้นทุนซ่อม (capitalize vs expense)
6. Personnelasset (ส่งมอบ/รับมอบทรัพย์สินให้พนักงาน), Pmschedule, Assetsbom มีโครงแต่ไม่มี flow — ทำเป็น phase 2 ถ้าลูกค้าต้องการ

---

## ช่องว่าง/ยังไม่ยืนยัน

- ไม่รู้ว่าลูกค้าแต่ละรายผูก txtype ASP/AST/… เข้ากับ BP รุ่นไหน (GEN_AS_001 vs GEN_AS_001_grassets ฯลฯ) — ต้องดูตาราง mapping documenttype→BP ใน DB ต่อลูกค้า
- ค่าจริงของ VG (`GEN_AS_*_CONFIRM_*`, `_AUTO_Approve`, เกณฑ์ `_01/_02`) บน 233 ไม่ได้เปิดดู — ไม่รู้ว่า default อนุมัติกี่ระดับ
- สูตรคำนวณค่าเสื่อมจริง (เส้นตรง/ลดลง, ปัดเศษ, pro-rata วันแรก) อยู่ใน plugin Java (F_67_*, F_68_*) ไม่ได้อ่านโค้ด
- ASR (GEN_AS_004_retirementassets) ไม่เรียก AssetsFacade.update — ไม่พบว่าสถานะสินทรัพย์ถูกปิดที่ไหน (อาจอยู่ใน facade ของ Retirementassets เอง)
- ความหมาย movementtype `AST-03` (ที่ข้ามการอัปเดต Assets ตอนโอน) — ไม่พบข้อมูล
- txtype GA (Grassets) และ TA (Transferassets) ประกาศไว้แต่ไม่พบ BP ที่ใช้
- ข้อมูล UAT แทบว่าง (ASP 1, ASD 1) จึงยืนยันพฤติกรรมจริงไม่ได้ — ทั้งหมดในไฟล์นี้คือ "flow ที่ตั้งค่าไว้"
- AS-A02-0: ชื่อเมนูกับ reportName ไม่ตรงกัน ยังไม่ได้เปิดดูว่ารายงานแสดงอะไรจริง
