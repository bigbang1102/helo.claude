# AC — บัญชี: บัญชีแยกประเภท (GL), ภาษีมูลค่าเพิ่ม/หัก ณ ที่จ่าย, งบการเงิน, ปิดงวด

AC เป็นปลายทางของทุกเอกสารที่มีผลทางบัญชี เอกสารต้นทางจะสร้าง **Gltx ใบบันทึกรายการลงบัญชี** อัตโนมัติ เช่น
- โมดูล MM: GR, GI
- โมดูล FI: AP, AR, PV, RV, PTX, STX, CLR, CAP, CAR, MTR, CQM
- โมดูล CO: QP, QR
- และเอกสารอื่น เช่น PRC, WIP, GS, ASD, PED

จากนั้น Gltx ทุกใบผ่าน BP เดียวกันคือ `GEN_AC_005` เพื่อ post ลง backend `Postgltx` พร้อมแตกไปยัง subledger, special ledger และ cost/profit center

ด้านภาษีมีลำดับดังนี้
- ภาษีซื้อ: PTX → `ITX` แบบภาษีซื้อ
- ภาษีขาย: STX → `OTX` แบบภาษีขาย
- ทั้งสองรวมเป็น `VF` ใบนำส่ง ภพ.30
- หัก ณ ที่จ่าย: WHT → `WF` ใบนำส่ง ภงด.

การปิดงวดใช้ `PED` (สร้าง GL ปิดงวด + lock period) และ `LCK` / `Lockdata`

ที่มาของข้อมูล: workflow XML จาก UAT 233 (2026-12-18) และไฟล์ใน `references/data/` (จำนวนแถวเป็นค่าของ UAT)

---

## Master data

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก | rows UAT | ใช้ทำอะไร |
|---|---|---|---|---|
| Glaccount | หมายเลขรายการลงบัญชี / ผังบัญชี (AC-GLAccount) | `glaccountglaccount` | 846 | ผังบัญชี |
| Glaccountgroup | GLAccountGroup | `glaccountgroupglaccountgroup` | 48 | กลุ่มบัญชี |
| Glaccounttype | ประเภทหมายเลขบัญชี (AC-GLAccountType) | `glaccounttypeglaccounttype` | 642 | ประเภทบัญชี (สินทรัพย์/หนี้สิน/…) — แถวเยอะผิดปกติ (อนุมาน: ผูกต่อบัญชี) |
| Gltype | ประเภทรายการบัญชี (GLType) | `gltypegltype` | 434 | ใช้เป็น gltypeCode ในแต่ละบรรทัด GLAccountItem / Glprocessformat.gltypeitem |
| Glprocessformat | รูปแบบการลงบัญชี (AC-GLProcessformat) | `glprocessformatglprocessformat` (+movementtypeitem, gltypeitem) | 103 | **กฎผูกบัญชี:** ต่อ txType/movementtype ว่าลง Dr/Cr บัญชีไหน, ใช้ journal อะไร, effectivedate |
| Journal | สมุดรายวัน (AC-Journal) | `journaljournal` | 8 | สมุดรายวัน (ซื้อ/ขาย/รับ/จ่าย/ทั่วไป — อนุมานจากจำนวน) |
| Accountingformular | สูตรการลงบัญชี / สูตรบัญชี | `accountingformularaccountingformular` | 12 | สูตรคำนวณยอดลงบัญชี (ไม่พบจุดใช้ใน BP) |
| Gltxtemplate | รายการลงบัญชีที่ใช้ประจำ | `gltxtemplategltxtemplate` | 3 | template ใบ GL manual |
| Movementtype / Movementtyperule | ประเภทรายการ / หลักเกณฑ์ประเภทรายการ | `movementtypemovementtype` / `movementtyperulemovementtyperule` | 685 / 206 | ประเภทรายการของทุกเอกสาร ใช้เลือก Glprocessformat และ flow |
| Fiscalyears | ปีบัญชี (CR-FiscalYear) | `fiscalyearsfiscalyears` | 18 | ปี/งวดบัญชี ใช้เติม fiscalyears/period ใน Gltx |
| Accountfiscalyear | ปีภาษี | ไม่มีตาราง | — | ไม่ได้ใช้ใน UAT |
| Lockdata | ล็อกห้ามแก้ไข (CR-Lockdata) | `lockdatalockdata` | 1 | งวดที่ล็อก ห้ามแก้เอกสาร |
| Periodendconfig | — | `periodendconfigperiodendconfig` | 1 | ค่าตั้งการปิดงวด |
| Specialledger | ชื่อรายการแยกประเภทพิเศษ (AC-SpecialLedger) | `specialledgerspecialledger` | 3 | มิติ special ledger |
| Specialledgergroup / Specialledgerkey | AC-SpecialLedgerGroup / specialledgerkey | ไม่มีตาราง | — | ไม่ได้ใช้ใน UAT |
| Glspecialledger | กำหนดบัญชีที่คุมแยกประเภทพิเศษ (AC-GLSpecialLedger) | `glspecialledgerglspecialledger` | 3 | บัญชีที่ต้องลง special ledger |
| Glsubledger | กำหนดบัญชีรายตัว | ไม่มีตาราง | — | ไม่ได้ใช้ (ใช้ Apsubledger/Arsubledger แทน — ดู FI) |
| Glcostcenter / Glprofitcenter | กำหนดบัญชีที่คุมศูนย์ต้นทุน / ศูนย์กำไร | `glcostcenterglcostcenter` / `glprofitcenterglprofitcenter` | 3 / 2 | บัญชีที่ต้องแตก cost/profit center (ดู CO) |
| Fistatement | Fistatement | `fistatementfistatement` | 1 | หัวงบการเงิน |
| Fistatementrep | ชื่องบการเงิน | `fistatementrepfistatementrep` | 6 | รายการงบ (เช่น FI002 งบดุล, FICON001 กำไรขาดทุน — จาก reportCode ในเมนู) |
| Fistatementrepfmt | รูปแบบงบการเงิน | `fistatementrepfmtfistatementrepfmt` | 6 | บรรทัด/สูตรของงบ |
| Incometax | ข้อมูลภาษี | `incometaxincometax` | 1 | ข้อมูลภาษีบริษัท (อนุมาน) |
| Taxtype / Witholdingtax / Witholdingtaxformat / Taxform | ภาษีหัก ณ ที่จ่าย | ดู `modules/FI-ap-ar-payment.md` | — | ใช้ใน WHT/WF |
| Cashflowconfig | — | ไม่มีตาราง | — | ไม่ได้ใช้ |

เมนูที่ไม่มี documenttype: `detail_fi_statement`, `fistatementadjust` (มีรายงาน `.rxml`) — ไม่พบ BP

Initial master (predefine ตั้งต้นข้อมูล):
- `GEN_AC_INITIAL_GLSPECIALLEDGER/GLTYPE/SPEICALLEDGER/SPEICALLEDGERUPDATE`
- `GEN_AD_INITIAL_APSUBLEDGER/ARSUBLEDGER/GLACCOUNT`
- ไม่พบผู้เรียกใน BP (อนุมาน: รันครั้งเดียวตอนติดตั้ง)

---

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Gltx | GL, GL_DRAFT, Gltx_Manual, Gltx_ManualN, Gltx_N, JV, QGL | ใบบันทึกรายการลงบัญชี (GLTX) | `gltxgltx` (+glaccountitem, adjustglitem, statusitem, subledgeritem, specialsubledgeritem, specialledgeritem, costcenteritem/glitem, profitcenteritem/glitem, materialitem, invoiceitem, paymentitem, witholdingtaxitem, salestaxinvoiceitem) | 151 | ใบลงบัญชีทุกชนิด (อัตโนมัติจากเอกสาร + manual JV) |
| Inputtax | ITX, IX | แบบภาษีซื้อ | `inputtaxinputtax` (+inputtaxitem) | 2 | รายการภาษีซื้อของงวด (สร้างจาก PTX) |
| Outputtax | OTX, OX | แบบภาษีขาย | `outputtaxoutputtax` (+outputtaxitem) | 2 | รายการภาษีขายของงวด (สร้างจาก STX) |
| Vatform | VF | ใบนำส่งภาษีมูลค่าเพิ่ม | `vatformvatform` | 1 | ใบนำส่ง VAT (ภพ.30) จาก IX/OX |
| Witholdingtaxform | WF, WHTForm, WHTForm03, WHTForm53 | ใบนำส่งภาษีหัก ณ ที่จ่าย | `witholdingtaxformwitholdingtaxform` (+witholdingtaxitem) | 1 | ใบนำส่ง ภงด.3/53 จาก WHT |
| Adjusttax | ATX | ใบปรับปรุงภาษี | `adjusttaxadjusttax` (+outputtaxitem, inputtaxitem) | 0 | ปรับปรุงรายการภาษีซื้อ/ขาย |
| Adjusttaxtx | AWF | ใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย | `adjusttaxtxadjusttaxtx` | 0 | ปรับปรุง WF |
| Periodend | PED, Periodend_Month, Periodend_Month_Cancel, Periodend_Year | ใบปิดสิ้นงวดข้อมูลสินค้า (PERIODEND) | `periodendperiodend` (+reconcilationitem, validatecreateitem, validateconfirmitem) | 0 | ปิดงวด (รายเดือน/ยกเลิก/รายปี) |
| Periodlock | LCK | Periodlock | `periodlockperiodlock` | 0 | ล็อกงวดห้ามแก้ไข |
| Specialledgerupdate | SLU | ใบบันทึกรายการแยกประเภทย่อย (SPL) | `specialledgerupdatespecialledgerupdate` | 2 | ลง special ledger |
| Chequemanagement | CQM | การจัดการเช็ค | `chequemanagementchequemanagement` | 0 | จัดการเช็ค + สร้าง GL (`FT_48_06_22_CreateGltx_CQM`) |
| Doccontrol | DC, DC1 | ใบงานเอกสารเป็นชุด | `doccontroldoccontrol` | 5 | ใช้ใน GEN_AC_011, CLT_001_GLTX |
| Gltxcenter | Gltxcenter_Manual, Gltxcenter_N | — | ไม่มีตาราง/0 | 0 | ไม่พบ BP (GLC จริงใช้ Gltxcostcenter — ดู CO) |

เอกสาร backend (ไม่มีหน้าจอ ไม่มีตาราง main) ที่ AC ใช้ post:

| Backend | สร้างจาก (documentmapping) | ข้อมูลหลัก |
|---|---|---|
| Postgltx | `GltxModel2PostgltxMovementModels` (+ `_AdjustGL`, `_AdjustDiff`), `Clearing→Postgltx` (CLGLItem) | txtype/txno = เอกสารต้นทาง (flow_ref), gltxtype/gltxno, fiscalyears, period, depstatus "01", glaccount, dr, cr |
| Postspecialledger | `Specialledgerupdate→Postspecialledger` | glaccount, specialledgerview, specialledger, dr/cr |
| Postapsubledger / Postarsubledger | `Apsubledgerupdate/Arsubledgerupdate→Post…` (GLAccountItem) | businesspartner, glaccount, internal_refdoc, dr/cr, fiscalyears/period |
| Postapspecialsubledger / Postarspecialsubledger | `Ap/Arspecialsubledgerupdate→Post…` | เหมือนกัน (special) |
| Arapsummary | Pv/Rv/Clearing/Invoice/Apopenitem/Aropenitem → Arapsummary | open item AP/AR (ดู FI) |
| Postspecialledgercostcenter / profitcenter, Postglcenter, Postgltxcostcenter, Postgltxprofitcenter, Postglprofitcenter, Postglinternalorder | ดู `modules/CO-cost-budget-bank.md` | มิติ center |

---

## Flow หลัก

### ภาพรวมการลงบัญชี

```
เอกสารต้นทาง (AP/AR/PV/RV/PTX/STX/CLR/CAP/CAR/MTR/QR/CQM/GR/GI/PRC/...)
   │ FT_48_06_NN_CreateGltx_<DOC>(_wildfly)      ← เรียกจาก flow ยืนยันของเอกสารต้นทาง
   │   ├─ GltxFacade.create (predefinemapping F_48_06_NN_..., ActionList.createGltxAll)
   │   ├─ WFControllerFacade.createDIPIByDocList  → Gltx เข้า workflow (อนุมาน: GEN_AC_005)
   │   └─ (VG) สร้าง APU/APSU/ARU/ARSU
   ▼
GEN_AC_005  Gltx: new ──[2]──► success | wait ──[4]──► success     ([5] แก้ไข wait)
   │ FT_48_04_GltxProcedurePost        → Postgltx (repost_None2Begin) + AdjustGL Dr/Cr
   │ FT_49_06_01_SpecialLedgerCreateSLU_Gltx → SLU → Postspecialledger
   │ FT_58_06_CreateGltxcostcenter / profitcenter → GLC/GLP → Postgltxcostcenter/profitcenter
   │ FT_48_06_13_CreateARU_APU_From_Gltx_Manual → ARU/APU (กรณี GL manual)
   │ FT_48_05_GltxProcedurePost_Undo   → กลับรายการ
   ▼
Postgltx ──► สมุดรายวัน / แยกประเภท / งบทดลอง / งบการเงิน (รายงาน AC-*)
```

### 1. ใบบันทึกรายการลงบัญชี (GEN_AC_005)

1. **[1] สร้างใบลงรายการบัญชี** มีสองทาง
   - สร้างเองจากหน้าจอ (JV/manual)
   - เอกสารต้นทางสร้างให้ผ่าน FT_48_06_* (`postingtype` น่าจะเป็น `A` = auto — อนุมานจากเงื่อนไข)
2. **[2] บันทึกรายการลงบัญชี**
   - ไป `success` เมื่อ `$VG GEN_AC_005_CONFIRM_GLTX = N` และ `postingtype = A` หรือเงื่อนไขอื่นใน OR (ข้อความถูกตัด)
   - นอกนั้นไป `wait`
   - flow นี้เรียก `FT_48_04_GltxProcedurePost` + FT ของ SLU/GLC/GLP/ARU-APU
3. **[5] แก้ไขรายการลงบัญชี** (wait→wait)
4. **[4] บันทึกรายการลงบัญชี** (wait→success)
   - ต้องมี `GlaccountItem` > 0 และ `round(totaldr) = round(totalcr)` คือยอดดุล
5. **การกลับรายการ:** ใช้ `FT_48_05_GltxProcedurePost_Undo` ภายใน flow เดียวกัน
   - เรียก predefine `F_48_05_01_LoadGltx` → `F_48_05_02_Create_Gltx_Reverse` → `F_48_05_03_Negative`
6. **after-create**
   - `F_48_06_Update_Gltx_AfterCreate_Manual`, `Update_Gltx_CreateBy`
   - `F_48_08_01_Update_Gltx_StatusItem` และ `F_48_08_0x_Update_Gltx_Status_SLU/GLC/GLP/ARU/APU` บันทึกว่าแตก ledger ใดแล้ว
7. **CLT_001_GLTX:** ดึง GL(wait)@GEN_AC_005 เข้า DC1 (new → wait ×3 → wait3 "รอยืนยัน")
   - (อนุมาน) ใช้ยืนยัน GL ที่ค้าง wait ทีละหลายใบ

### 2. ทางสร้าง GL อื่นๆ

| BP | Flow | หมายเหตุ |
|---|---|---|
| API_CREATE_GL | [1] CreateGL → new → [4] AfterCreate new→wait1 → [5] wait1→success/wait (เงื่อนไขเดียวกับ GEN_AC_005) → [3] แก้ไข / [6] wait→success | สร้าง GL ผ่าน API; เรียก `FT_48_06_24_CreateGltx_API`, `FT_48_04`, `FT_48_05`, SLU, GLC/GLP, ARU/APU |
| QUICK_AC_001_GLTX (QGL) [Test] | [1] บันทึกบัญชี → [6] auto: success ถ้า \|totaldr−totalcr\| ปัด 5 ตำแหน่งเท่ากัน มิฉะนั้น wait → [3] แก้ไข / [4] success / [5] **ยกเลิก → cancel** | เรียก `FT_48_04` / `FT_48_05` |
| GL_DRAFT | [1] create → new → [3] waitstate | ร่าง GL ไม่มีขั้นต่อ |
| Special_Create_GL | [1] GL([INITIAL]) → GR(success1)/GI(success1) → [3] create GL_GR / [4] create GL_GI → success | สร้าง GL ย้อนหลังให้ GR/GI (`FT_48_06_01/02_CreateGltx_GR/GI`) — (อนุมาน) เครื่องมือแก้ข้อมูล |
| Special_Create_GLC_GLP | GL(active1/active2) → create GLC / GLP → success | สร้าง center ย้อนหลัง (ดู CO) |
| Test_GL / Test_GL_AP / Test_GL_AR / Test_GL_AR2 | สร้าง AP3→PV→(APM→QP, CAP) หรือ AR3→RV→(ARM→QR, CAR) ทุกขั้นค้าง new; [5] "Confirm GL" GL(wait1)→wait1 | ชุดทดสอบ: เรียก `FT_48_06_03/04/05/06/07/09/10`, `FT_41_04_01_SubledgerProcedurePost_ARU_APU`, `FT_48_04`, `FT_48_05` และ `SpecialledgerupdateFacade.create` + `PostspecialledgerFacade.repost_None2Begin` |
| GEN_AC_011_UNDO_GLTX_STX | [1] DC "ยกเลิกใบตั้งเจ้าหนี้(AP1)" → [3] "สร้างเอกสารคุมอัตโนมัติ" → success | ชื่อ BP เป็นการยกเลิก GL ของ STX แต่ชื่อ flow บอก AP1 — ไม่ชัดว่าใช้จริงกับอะไร |
| GEN_AC_012_CHEQUE_MANAGEMENT (CQM) | [1] สร้าง → [3] auto → success (`changeStateWFDIList`) | GL `FT_48_06_22_CreateGltx_CQM` |

### 3. ภาษีซื้อ / ภาษีขาย / ใบนำส่ง VAT

```
PTX(activeT/activeTS/successT/successTS) ──► ITX (GEN_AC_001)  new ──[3]──► wait | active ──[5]──► active ; [6] waitstate
STX(activeT/activeTS/successT/successTS) ──► OTX (GEN_AC_002)  new ──[3]──► wait | active ──[5]──► active ; [7] waitstate
IX(success) + OX(success) ──► VF (GEN_AC_003)  [1] → success (VG=Y) | new ──[3]──► success
```

1. **GEN_AC_001 [1] รายการภาษีซื้อ:** สร้างจาก PTX สถานะ T
   - [3] auto: ไป `active` ถ้า `GEN_AC_001_CONFIRM_INPUTTAX=Y` มิฉะนั้น `wait`
   - [4] แก้ไข ; [5] ยืนยัน wait→active
   - GL: `FT_48_06_11_CreateGltx_ITX_wildfly`
   - (อนุมาน) โอนภาษีซื้อยังไม่ถึงกำหนดไปเป็นภาษีซื้อ
2. **GEN_AC_002 [1] รายการภาษีขาย:** สร้างจาก STX สถานะ T
   - [3] `GEN_AC_002_CONFIRM_OUTPUTTAX` ; [5] ยืนยัน
   - GL: `FT_48_06_12_CreateGltx_OTX_wildfly`
3. **GEN_AC_003 [1] สร้างใบนำส่งภาษีมูลค่าเพิ่ม:** source คือ `IX(success)` และ `OX(success)`
   - [1] ไป success ทันทีเมื่อ `GEN_AC_003_CONFIRM_VATFORM=Y` มิฉะนั้น new → [4] แก้ไข → [3] ยืนยัน → success
   - **ไม่พบ** flow ที่ทำให้ ITX/OTX ไปสถานะ `success` (GEN_AC_001/002 จบที่ active) และ variant IX/OX ไม่มี BP แยก — ช่องว่าง
4. **GEN_AC_009_AdjustTax (ATX) [1]:** ไป active (`GEN_AC_001_CONFIRM_ADJUSTTAX=Y`) หรือ new → [5] new→active ; [2] waitstate ที่ active ; [4] แก้ไข
   - มี item ทั้ง inputtax และ outputtax

### 4. ภาษีหัก ณ ที่จ่าย — ใบนำส่ง

1. **GEN_AC_004_WitholdingTaxForm [1]:** สร้าง WF จาก `WHT(activeT/active1T)@GEN_FI_015_Taxtx`
2. **[2]:** success (`GEN_AC_004_CONFIRM_WITHOLDINGTAXFORM=Y`) หรือ wait
   - มีเงื่อนไข flow_refdoctype = WHT
   - [6] แก้ไข ; [7] wait→success
3. **GEN_AC_004 (WF สร้างเอง):** [1] success/new ตาม VG เดียวกัน → [4] แก้ไข → [3] success
4. **GEN_AC_010_AdjustTaxtx (AWF):** แม่แบบเดียวกับ ATX (ใช้ VG `GEN_AC_001_CONFIRM_ADJUSTTAX`)
5. **ไม่พบ** FT สร้าง GL ใน GEN_AC_004 / GEN_AC_010 / GEN_AC_003
   - (อนุมาน) ใบนำส่งเป็นเอกสารรายงานต่อกรมสรรพากร
   - การล้างบัญชีภาษีอาจทำด้วย GL manual

### 5. ปิดงวดและล็อกงวด

```
PED (GEN_MM_009_PeriodEnd)  [1] → new ──[2] Auto ทันที──► … ──[4] ยืนยัน──► success ──[5] waitstate "รอบันทึกรายการบัญชี"
                            [2]/[4] เรียก GltxFacade.create + createDIPI:
                               F_53_01_Create_Gltx_From_PeriodEnd → Gltx ปิดงวด
                               F_53_02_PeriodEnd_RunMonthEnd      → ประมวลผลสิ้นเดือน
                               F_53_03_PeriodEnd_LockPeriod       → ล็อกงวด
PED (GEN_AC_006)            [1] → new ──[2]──► success | wait ──[4]──► success   (PeriodendFacade เท่านั้น ไม่พบ F_53_*)
LCK (GEN_CR_001_PeriodLock) [1] "Lock ห้ามแก้ไขข้อมูล" → new ──[2] Auto──► success
```

1. **GEN_MM_009_PeriodEnd** (อยู่ในกลุ่ม MM แต่เป็นงานปิดงวดของบัญชี)
   - เป็นตัวที่สร้าง GL ปิดงวดจริง
   - `GEN_AC_P_GL_Update_Gltx_AfterCreate` ถูกเรียกหลังสร้าง
   - `F_53_03_PeriodEnd_LockPeriod` ล็อกงวดโดย `FiscalyearsFacade.update` คือเก็บสถานะล็อกที่ปีบัญชี
2. **`FT_53_06_01_Confirm_PeriodEnd`** เป็นชุดที่ใหม่กว่า แต่ไม่พบผู้เรียกใน BP มีขั้นดังนี้
   - `F_53_06_PeriodEnd_update_ConfirmLog` และ `F_53_07_..._ReconcilationConfirmLog`
   - สร้าง GL ด้วย `F_48_06_20_CreateGltx_PED` — ไม่พบไฟล์ mapping นี้ใน `predefinemapping` (พบแค่ `F_48_06_20_CreateGltx_GS`)
   - ต่อด้วย `F_53_02` แล้ว `F_53_03`
3. **GEN_AC_006** ใช้ VG `GEN_AC_005_CONFIRM_GLTX` ตัดสิน
   - `=Y` ไป success ซึ่งกลับทางกับ GEN_AC_005 (อนุมาน: copy มา)
   - ไม่พบ predefine ปิดงวด
4. **ตั้งต้นการปิดงวด**
   - `F_53_04_Initial_PeriodEnd`
5. **Lockdata (1 แถว)**
   - predefine `GEN_AC_P_GL_023/024` ผ่าน `GEN_AC_M_GL_021_GL_MonthEnd(_Undo)`
   - **ไม่พบผู้เรียกใน BP**
6. **Variant ของ PED** `Periodend_Month`, `Periodend_Month_Cancel`, `Periodend_Year` แยกเดือน/ยกเลิก/ปี
   - แต่ไม่พบ BP แยกต่อ variant

### 6. Special ledger และ GL center

| BP | เอกสาร | Flow | Posting |
|---|---|---|---|
| GEN_AC_007_SpecialLedger | SLU | [1] → new → [2] success (`GEN_AC_007_CONFIRM_SLU=Y`) / wait → [5] แก้ไข → [4] success | `FT_49_04_01_SpecialLedgerProcedurePost_SLU` / `FT_49_05_01_..._Undo_SLU` → Postspecialledger |
| GEN_AC_008_GltxCenter | GLC (GltxcostcenterFacade) | [1] → new → [2] success (`GEN_AC_008_GltxCenter_CONFIRM_GltxCenter=Y`) / wait → [5] → [4] | ไม่พบ FT — ตัวที่ใช้จริงคือ GEN_CO_003 (ดู CO) |

นอกจาก BP ด้านบน SLU ยังถูกสร้างอัตโนมัติจาก GL:
- `FT_49_06_01_SpecialLedgerCreateSLU_Gltx` → predefine `F_49_04_01_CreateSLU_GL`
- อัปเดตกลับด้วย `F_49_06_Update_Gltx_SpecialLedgerItem`
- undo ด้วย `F_49_07_01/02`

---

## เชื่อมกับโมดูลอื่น

| ต้นทาง | → AC | หลักฐาน |
|---|---|---|
| FI: PTX (GEN_FI_004) | ITX (GEN_AC_001) และ PMR | process-graph |
| FI: STX (GEN_FI_008) | OTX (GEN_AC_002), CLR, CLT_013 | process-graph |
| FI: WHT (GEN_FI_015) | WF (GEN_AC_004_WitholdingTaxForm), CLT_024/037 | process-graph |
| GEN_AC_001 / GEN_AC_002 | VF (GEN_AC_003) | process-graph |
| GEN_AC_005 | CLT_001_GLTX | process-graph |
| ทุกโมดูลที่มีเอกสารเงิน/สต็อก | Gltx ผ่าน `FT_48_06_NN_CreateGltx_<DOC>` | 01 GR, 02 GI, 03 AP (+_ReferenceItem, _new, AP_PRC), 04 PV, 05 AR, 06 RV, 07 CE/ClearingAP/ClearingAR, 08 STM, 09 QP (+AdjustGLItem), 10 QR, 11 ITX, 12 OTX, 13 PTX, 14 STX, 15 PRC, 16 CLR, 17 GD, 18 WIP, 19 MTR, 20 GS/InventoryCalculate, 21 ASD/INC, 22 CQM (APM/ARM), 23 PEC, 24 API |
| CO | GL → GLC/GLP (FT_58_06), SLC/SLP (F_50_01_01 / F_51_01_01) | ดู `modules/CO-cost-budget-bank.md` |
| MM | GEN_MM_009_PeriodEnd สร้าง GL ปิดงวด | business-processes |
| API ภายนอก | API_CREATE_GL; MatchOrder_API_UPDATE_AP1/AR1_UNDO_GLTX ใช้ `GEN_AC_P_GL_Create_Gltx_Reverse/Negative/LoadGltx` | predefineaction |

---

## การลงบัญชี (Posting)

### 1. Gltx มาจากไหน

Gltx ได้จาก predefinemapping `F_48_06_NN_CreateGltx_<DOC>` (มีทั้งรุ่นปกติและ `_wildfly`)
- data-from-expression เป็น Java: `red.plugin.core.fi.ActionList.createGltxAll($M,$F)`
- ใช้ `ConditionList.checkCreateGLTX_new` กันสร้างซ้ำ

ฟิลด์ที่ map:
- **หัวเอกสาร:** `flow_refdoctype/flow_refdocno` (เอกสารต้นทาง), `fiscalyears`, `period`, `postingtype`, ยอดรวม และ claim/unclaim/prohibit VAT
- **บรรทัด `GLAccountItem`:** glaccountCode, dramount, cramount, costcenterCode, profitcenterCode, specialledgerCode, `movementtypeCode = "GL-01"`, gltypeCode

### 2. ระบบเลือกบัญชีอย่างไร

1. ใช้ SQL ใน mapping อ่าน business-document attribute **`GL_FORMATTYPE`** ตาม txType
2. หา **Glprocessformat** ชื่อนั้นที่ `effectivedate ≤ txDate` ล่าสุด
3. ได้ **journaljournal** และกฎ movementtypeitem/gltypeitem

ดังนั้น:
- การผูกบัญชีอยู่ใน master Glprocessformat (103 แถว) ร่วมกับ Gltype (434 แถว)
- ไม่ได้ hardcode ใน BP
- รายงาน `AC-A02-0 รายการผูกลงบัญชี` แสดงกฎนี้

### 3. Post จริง

`FT_48_04_GltxProcedurePost` (เรียกใน GEN_AC_005 / API_CREATE_GL / QUICK_AC_001) ทำตามลำดับ:
1. `F_48_07_Update_Gltx_AdjustGL_DR` / `_CR` — ถ้ายอดไม่ดุลจะเติมบรรทัด AdjustGL (ตรวจ sum dr/cr จาก `gltxgltxglaccountitem`)
2. `convert("GltxModel","PostgltxMovementModels")` → `PostgltxFacade.repost_None2Begin`
3. `convert("GltxModel","PostgltxMovementModels_AdjustGL")` → `PostgltxFacade.repost_None2Begin`

หลัง post มี:
- `F_48_06_Update_Gltx_AfterCreate` หลายแบบ: default, new, CostCenter, CostCenter_PV, ProfitCenter_By_MaterialGroup, CQM, AP_PRC
- `F_48_06_25 Sum0`

### 4. Ledger ย่อยที่แตกจาก GL

**Subledger AR/AP:**
- `F_41_04_01_CreateARU_<AP/AR/CAP/CAR/PV/RV/GL>` และ `F_41_04_02_CreateAPU_<…>` สร้างเอกสาร ARU/APU
- `F_41_04_0x_CreateARSU/APSU_<AP/AR/CAP/CAR/GI/GR/PV/RV/GL>` สร้างฝั่ง special subledger
- post ด้วย `FT_41_04_01_SubledgerProcedurePost_ARU_APU` → Postarsubledger/Postapsubledger
- GL ของ subledger: `FT_41_06_01/02_SubledgerCreateARU/APU_Gltx`
- undo: `FT_41_05_01` (`F_41_05_0x Revert_GL`)
- กรณี GL manual: `FT_48_06_13_CreateARU_APU_From_Gltx_Manual(_Undo)`

**Special ledger:**
- `F_49_04_01_CreateSLU_GL` → SLU → Postspecialledger ; undo `F_49_07_01/02` (`FT_49_05_01`)

**Cost/Profit center** (รายละเอียดใน CO):
- `F_58_06_CreateGltxcostcenter` / `CreateGltxprofitcenter` / `CreateGltxcenter`
- ใช้ assign key ตอน AP/AR: `FT_58_04_01_AssignCostcenterAP` / `AssignProfitcenterAR`
- reverse ด้วย `F_58_05_*` / `F_59_05_*`

### 5. กลับรายการ/ยกเลิก

**ผ่าน GEN_AC_005:** `FT_48_05_GltxProcedurePost_Undo` → `F_48_05_01 LoadGltx` → `F_48_05_02 Create_Gltx_Reverse` → `F_48_05_03 Negative`

**ชุด `GEN_AC_P_GL_Create_Gltx_Reverse/Negative/LoadGltx`** ถูกเรียกจาก:
- `GEN_AC_M_GL_Reverse(_AP3/_PRC_AJ)`
- `ATX_UPDATE_STX_UNDO_GLTX`
- `MatchOrder_API_UPDATE_AP1/AR1_UNDO_GLTX`
- `QGL_M_002_CreateGL_undo`

**Undo ต่อชนิดเอกสาร:** `FT_48_06_09_01_CreateGltx_QP_Undo`, `FT_48_06_10_01_CreateGltx_QR_Undo`

### 6. เส้นทางรุ่นเก่า

- `GEN_AC_P_GL_001..020` (GL ของ Inv/Rv/Sinv/Pv/Dpo ผ่าน `GEN_AC_M_GL_0xx`)
- `GEN_AC_M_AP_00x_Sinv/Pv/Rv`, `GEN_AC_M_AR_00x_Inv/Rv` (+_Undo) ที่ map ไป Arapsummary
- เป็นของเอกสารที่ไม่มี BP ปัจจุบัน (Sinv/Invoice/Dpo) — (อนุมาน) โค้ดรุ่นเก่า

---

## รายงาน

ตามเมนูมาตรฐาน role 5 กลุ่ม **รายงานบัญชี** (code `AC-<X><NN>-<N>`)

**ผังบัญชี และผูกลงบัญชี**
- AC-A01-0 ผังบัญชี
- AC-A02-0 รายการผูกลงบัญชี
- AC-A03-0 การบันทึกบัญชีตามกลุ่มสินค้า
- AC-A05-0 รายการผูกลูกหนี้/เจ้าหนี้รายตัว
- (แคตตาล็อก) AC-A04-0 การบันทึกบัญชีตามรายการสินค้า

**รายงานภาษี**
- AC-B02-0 ภาษีซื้อ (ITX)
- AC-B04-0 ภาษีขาย (OTX)
- AC-B06-0 หนังสือรับรองหัก ณ ที่จ่าย (WHT)
- AC-B05-0 ใบนำส่งภาษีหัก ณ ที่จ่าย (WF)
- AC-B11-0 ตรวจภาษีขาย (STX)
- AC-B12-0 ตรวจภาษีซื้อ (PTX)
- AC-B13-0 ตรวจภาษีหัก ณ ที่จ่าย ภงด.3
- AC-B15-0 ภาษีขาย (ฉบับร่าง)
- แคตตาล็อกมีเพิ่ม:
  - AC-B01-0 รายงานภาษีซื้อ
  - AC-B03-0 รายละเอียดใบกำกับภาษี
  - AC-B07-0 / AC-B08-0 WF/WHT
  - AC-B09-0 WHT ตามวันที่ PV
  - AC-B10-0 WF รูปแบบฟอร์ม
  - AC-B14-0 ตรวจ ภงด.53

**รายงานการบันทึกบัญชี**
- AC-C01-0 สมุดรายวัน
- AC-C06-0 สมุดรายวันตามบัญชีธนาคาร
- AC-C02-0 รายงานบันทึกบัญชีสร้างแบบ Manual
- AC-C03-0 ใบสำคัญที่ยอดไม่ดุลย์
- AC-C04-0 รายงานยกเลิกการบันทึกบัญชี
- (แคตตาล็อก) AC-C05-0 สมุดรายวันสรุปตามประเภทรายการ

**งบร่าง**
- AC-D01-0 สมุดรายวันแบบร่าง (+ AC-D01-1 แสดงเลขอ้างอิงฐาน)
- AC-D02-0 รายงานรอบันทึกการลงบัญชี
- AC-D03-0 บัญชีแยกประเภทแบบร่าง
- AC-D04-0 งบทดลองแบบร่าง
- AC-D05-0 กระดาษทำการบัญชีแบบร่าง
- AC-D06-0 งบดุลแบบร่าง
- AC-D07-0 งบกำไรขาดทุนแบบร่าง
- AC-D08-0 รายละเอียดประกอบงบ

**บัญชีแยกประเภท**
- AC-E01-0 บัญชีแยกประเภท
- AC-E04-0 บัญชีแยกประเภท CostCenter
- AC-E05-0 บัญชีแยกประเภท ProfitCenter
- (แคตตาล็อก) AC-E02-0 รายงานบัญชีแยกประเภทย่อย, AC-E03-0 รายการบัญชีแยกประเภทย่อยแบบแจกแจง

**งบทดลอง**
- AC-F01-0 งบทดลองแบบเต็ม
- (แคตตาล็อก) AC-F02-0 แยก 3 เดือน, AC-F03-0 แยก 12 เดือน, AC-F04-0 แบบย่อ BAL

**งบการเงิน**
- AC-G02-0 งบแสดงฐานะการเงิน
- AC-G01-0 กระดาษทำการบัญชี
- AC-G03-0 รายละเอียดประกอบงบ
- AC-G05-0 งบกำไรขาดทุน (เมนูส่ง reportCode=AC-G04-0) ; (แคตตาล็อก) AC-G04-0
- AC-G06-0 งบกำไรขาดทุนเทียบประมาณการ
- AC-H01-0 งบกำไรหน่วยธุรกิจเทียบเดือน (User Config)

**งบหน่วยธุรกิจ** — AC-I01..I10 อธิบายใน `modules/CO-cost-budget-bank.md`

**กระทบยอดบัญชีธนาคาร** — AC-J01-0, AC-J02-0 อธิบายใน CO

**Consignment Settlement**
- AC-K01-0 Consignment Status By GP
- AC-K02-0 ตรวจสอบ GP สินค้าฝาก
- AC-K03-0 Settlement Pivot
- AC-K04-0 Sellin/Sellout Pivot
- AC-K05-0 Settlement By Date
- AC-K07-0 Settle NonConform
- AC-K08-0 Settlement-RV
- (แคตตาล็อก) AC-K06-0 Settlement By Material

**ตรวจสอบต้นทุน**
- AC-L02-0 รายการต้นทุน GI
- AC-L04-0 รายการต้นทุน OB
- AC-L06-0 รายการต้นทุน OB5
- AC-L08-1 รายการต้นทุน GR
- AC-L10-0 รายการต้นทุน AR
- (แคตตาล็อก) AC-L01..L10 ฉบับ listing/summary

**เอกสารข้ามเดือน**
- AC-M01-0 ยอดส่งสินค้าข้ามเดือน
- AC-M02-0 ยอดรับสินค้าข้ามเดือน

**ตรวจสอบงบ**
- AC-P01-0 ตรวจกระทบการลงบัญชี
- AC-P03-0 รายงานตรวจงบตั้งลูกหนี้รวมทุก AR
- (แคตตาล็อก) AC-P02-0

**ไม่รวมเอกสารยกเลิก (แคตตาล็อกเท่านั้น)**
- AC-N01-0 ถึง AC-N10-0: สมุดรายวัน / บัญชีแยกประเภท / งบทดลอง แบบปกติ / ร่าง / ตามประเภท / ตามบัญชีธนาคาร

**แสดง GL ของเอกสาร (แคตตาล็อก)**
- AC-O01-0 GI, AC-O02-0 GR, AC-O03-0 PRC, AC-O04-0 PTX
- AC-O05-0 AP, AC-O06-0 PV, AC-O07-0 สรุปการจ่ายเงิน
- AC-O08/O09-0 QP
- AC-O10-0 AR, AC-O11-0 RV, AC-O12-0 สรุปการรับเงิน
- AC-O13/O14-0 QR

**รายงานรุ่นเก่า `.rxml`**
- `gl/gl_listing` รายงานบัญชีรายวัน
- `gl/gl_movement` รายงานบัญชีแยกประเภท
- `gl/gl_summary` รายงานงบทดลอง
- `gl/gl_fi_statement` งบดุล (fiReportCode=FI002) / งบกำไรขาดทุน (FICON001) / เทียบเดือนก่อน
- ชื่อเอกสาร: gltx, glaccount, glspecialledger, fistatement, fistatementrep, fistatementrepfmt, fistatementadjust, fiscalyears, accountfiscalyear

---

## ข้อสังเกตสำหรับ ERP ใหม่

ส่วนนี้เป็น **ความเห็น**

1. **ควรคงแนวคิดที่ดีของระบบเดิมไว้**
   - การผูกบัญชีขับเคลื่อนด้วย master: `Glprocessformat` + `Gltype` + `Movementtype` + effectivedate
   - เอกสารต้นทางทุกชนิดสร้าง GL ผ่าน "posting engine" เดียว
2. **ควรรวมทาง post ให้เหลือทางเดียว** ระบบเดิมมีหลายทาง: FT_48_06_* ราว 24 ชนิด × (ปกติ/_wildfly), GEN_AC_P_GL_* รุ่นเก่า, Special_Create_* และ Test_*
   - ERP ใหม่ควรมี interface `PostingRule(docType, movementType) → JournalLines`
   - posting ควรเป็น transaction เดียวกับการยืนยันเอกสาร
3. **Subledger, special ledger, cost/profit center ควรเป็นมิติ (dimension) บนบรรทัด journal เดียวกัน**
   - ไม่ควรเป็นเอกสาร ARU/APU/SLU/GLC/GLP แยกที่ต้อง sync สถานะ (Gltx statusitem)
4. **การกลับรายการควรเป็น reversing entry ที่ผูกเอกสารต้นทาง**
   - ระบบเดิมทำแบบนี้อยู่แล้ว (Create_Gltx_Reverse/Negative)
   - แต่มีทั้ง "reverse" และ "negative" ควรเลือกแบบเดียว
5. **การปิดงวดกระจายอยู่หลายที่** (GEN_MM_009_PeriodEnd สร้าง GL + lock, GEN_AC_006 ไม่มี logic, LCK, Lockdata, predefine MonthEnd ที่ไม่มีผู้เรียก)
   - ควรมี period status ต่อ fiscal period ที่ตรวจทุกครั้งที่ post
6. **ภาษี:** ควรแยกงวดภาษี (tax period) ออกจากงวดบัญชี
   - ITX/OTX/VF ควรสร้างจาก tax line ของ PTX/STX อัตโนมัติตามวันที่ใบกำกับ
   - ไม่ควรพึ่งสถานะพิเศษ `T` ที่หาผู้ตั้งไม่เจอ
7. **งบการเงินใช้ master Fistatementrep/fmt** ซึ่งเป็นแนวทางที่ยืดหยุ่น ควรคงไว้
   - ควรเพิ่ม version และ mapping บัญชี→บรรทัดงบที่ตรวจสอบได้

---

## ช่องว่าง/ยังไม่ยืนยัน

- **Gltx ที่สร้างจาก FT_48_06_* เข้า GEN_AC_005 หรือไม่** — ยังไม่ยืนยัน
  - อนุมานจาก `createDIPIByDocList`
  - ยังไม่ได้ดูว่า DI/PI ผูกกับ BP ใด
  - เงื่อนไข [2] ของ GEN_AC_005 ถูกตัดในข้อมูลที่ดึงมา (ส่วนหลัง OR)
- **ITX/OTX → VF:**
  - VF ใช้ source `IX(success)/OX(success)` แต่ GEN_AC_001/002 ไม่มีสถานะ success และไม่พบ BP ของ variant IX/OX
  - PTX/STX สถานะ `T` ที่ใช้สร้าง ITX/OTX ไม่พบผู้ตั้งใน BP
- **การลงบัญชีของ VF/WF/ATX/AWF/PED (GEN_AC_006)/LCK:** ไม่พบใน BP
- **`FT_53_06_01_Confirm_PeriodEnd`, `GEN_AC_M_GL_021_GL_MonthEnd(_Undo)`, Initial masters:** ไม่พบผู้เรียกใน BP
  - `FT_53_06_01` อ้าง mapping `F_48_06_20_CreateGltx_PED` ซึ่งไม่มีไฟล์ใน `predefinemapping`
- **GEN_AC_006 กับ GEN_MM_009_PeriodEnd** ใช้เอกสาร PED เดียวกัน ไม่รู้ว่าระบบใช้ตัวไหนเป็นหลัก (UAT มี 0 แถว)
- **GEN_AC_011_UNDO_GLTX_STX** ชื่อไม่ตรงกับ flow ("ยกเลิกใบตั้งเจ้าหนี้(AP1)") — วัตถุประสงค์จริงไม่ชัด
- **GEN_AC_008_GltxCenter กับ GEN_CO_003** ใช้รหัส GLC/GltxcostcenterFacade ซ้ำกัน — ไม่รู้ว่าใช้ตัวไหน
- **การใช้ `postingtype`** (A = auto?) และ Gltx variant (Gltx_Manual/ManualN/Gltx_N/JV) ไม่พบนิยาม
- **Glaccounttype 642 แถว** มากกว่าบัญชีเกือบเท่าตัว — ความหมายยังไม่ตรวจ
- **รายงาน AC-*:** ชื่อจากเมนู/แคตตาล็อก ไม่ได้เปิด jsp ตรวจ query
