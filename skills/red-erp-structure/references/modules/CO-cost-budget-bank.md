# CO — ควบคุม: ศูนย์ต้นทุน/ศูนย์กำไร งบประมาณ เงินฝาก/ถอน (QP/QR) และกระทบยอดธนาคาร

CO ในระบบ red ERP รวมงานสี่กลุ่มที่อยู่ใต้ prefix `GEN_CO_*`

1. **มิติศูนย์ต้นทุน/ศูนย์กำไร**
   - GL ทุกใบแตกเป็น `GLC` (Gltxcostcenter) และ `GLP` (Gltxprofitcenter) แล้ว post ลง backend `Postgltxcostcenter/Postgltxprofitcenter`
   - AP กระจาย cost center และ AR กระจาย profit center ก่อนสร้าง GL
2. **งบประมาณ**
   - `BGU` ใบบันทึกงบประมาณ
   - PR/PO/IB/AP กันงบหรือตัดงบลง `Postbudget` ผ่าน `doPostingProcess`
3. **เงินฝาก/ถอนและกระทบยอดธนาคาร**
   - `QP` รายการถอน (จาก PV), `QR` รายการนำฝาก
   - `BST` bank statement → `BSR` bank reconcile
4. **อื่นๆ**
   - `CDU` ใบปรับปรุงวงเงินเครดิต
   - `GLI` internal order
   - `SLC/SLP` special ledger ของ center

ที่มาของข้อมูล: workflow XML UAT 233 (2026-12-18) และ `references/data/` (rows = UAT red2)

---

## Master data

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก | rows UAT | ใช้ทำอะไร |
|---|---|---|---|---|
| Costcenter | ศูนย์ต้นทุน / ศูนย์ค่าใช้จ่าย (CO-CostCenter) | `costcentercostcenter` | 10 | ศูนย์ต้นทุน |
| Costcenterview | ประเภทศูนย์ต้นทุน (CO-CostCenterView) | `costcenterviewcostcenterview` | 4 | มุมมอง/ประเภทศูนย์ต้นทุน (เก็บใน Postgltxcostcenter.costcenterview) |
| Costcenterkey | หลักเกณฑ์ที่ใช้ตรวจสอบศูนย์ต้นทุน (CO-CostCenterKey) | `costcenterkeycostcenterkey` | 6 | กฎเลือก cost center อัตโนมัติ (ใช้ใน `F_58_06_01_AssignCostcenterkeyValueAP`) |
| Costcenterhierarchy | โครงสร้างศูนย์ต้นทุน (CO-CostCenterHierarchy) | `costcenterhierarchycostcenterhierarchy` | 10 | ลำดับชั้น (Postgltxcostcenter เก็บ costcenterhierarchy1..15) |
| Costcenterallocation | การปันส่วนศูนย์ต้นทุน | `costcenterallocationcostcenterallocation` | 3 | สัดส่วนปันส่วน |
| Costallocation | CostAllocation | `costallocationcostallocation` | 1 | ปันส่วนต้นทุน (เอกสาร Costallocationupdate/CAL **ไม่พบ BP**) |
| Costcentergroup | — | ไม่มีตาราง | — | ไม่ได้ใช้ |
| Profitcenter | ศูนย์กำไร (CO-ProfitCenter) | `profitcenterprofitcenter` | 8 | ศูนย์กำไร |
| Profitcenterview / Profitcenterkey / Profitcenterhierarchy | ประเภท / หลักเกณฑ์ / โครงสร้างศูนย์กำไร | `profitcenterview…`, `profitcenterkey…`, `profitcenterhierarchy…` | 4 / 8 / 8 | เหมือนฝั่ง cost center (ใช้ใน AssignProfitcenterAR) |
| Businessunit | หน่วยธุรกิจ | `businessunitbusinessunit` | 8 | หน่วยธุรกิจ (รายงาน AC-I08-0 งบกำไร BusinessUnit) |
| Centerplan | ศูนย์ต้นทุน/กำไร (แผน) | `centerplancenterplan` | 3 | ประมาณการต่อ center (อนุมาน: ใช้ในรายงาน "เทียบประมาณการ") |
| Glcostcenter / Glprofitcenter | กำหนดบัญชีที่คุมศูนย์ต้นทุน / ศูนย์กำไร (AC-GltxCostCenter/ProfitCenter) | `glcostcenterglcostcenter` / `glprofitcenterglprofitcenter` | 3 / 2 | บัญชีที่ต้องแตก center |
| Internalorder | InternalOrder | `internalorderinternalorder` | 1 | ใบสั่งงานภายใน (มิติ GLI) |
| Budgetmaster | กำหนดงบประมาณ (CO-งบประมาณ) | `budgetmasterbudgetmaster` | 20 | หัวงบประมาณ |
| Bankreconcileconfig | ตั้งค่าระบบ (BankreconcileConfig) | `bankreconcileconfigbankreconcileconfig` | 5 | กฎจับคู่ auto reconcile (อนุมาน) |
| Bank / Bankbook / Chequebook | ธนาคาร / บัญชีเงินฝาก / สมุดเช็ค | ดู `modules/FI-ap-ar-payment.md` | 18 / 9 / 3 | ใช้ใน QP/QR/BST |

เมนูที่ไม่มี documenttype:
- **งบประมาณ:** `budget`, `budgetgroup`, `budgetsource`, `budgetyear`
- **ผังศูนย์:** `centerchart`, เมนู "โครงสร้าง CostCenter/ProfitCenter" (`centerhierarchy.jsp`, hierarchyCode=BTNC)
- ไม่พบ BP สำหรับเมนูเหล่านี้

---

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Gltxcostcenter | GLC | ใบปรับปรุงศูนย์ต้นทุน (CostCenter) | `gltxcostcentergltxcostcenter` (+glaccountitem) | 27 | บันทึก/ปรับปรุงยอดราย cost center (อัตโนมัติจาก GL หรือ manual GLC-02) |
| Gltxprofitcenter | GLP | ใบปรับปรุงศูนย์กำไร (ProfitCenter) | `gltxprofitcentergltxprofitcenter` (+glaccountitem) | 7 | แบบเดียวกันฝั่ง profit center (manual GLP-02) |
| Gltxinternalorder | GLI | (gltxinternalorder) | `gltxinternalordergltxinternalorder` (+centeritem, internalordermanualitem) | 0 | บันทึกตาม internal order |
| Specialledgercostcenterupdate | SLC | ใบบันทึกรายการแยกประเภทศูนย์ต้นทุนย่อย | `specialledgercostcenterupdate…` | 0 | special ledger ราย cost center |
| Specialledgerprofitcenterupdate | SLP | ใบบันทึกรายการแยกประเภทศูนย์กำไรย่อย | ไม่มีตาราง | — | special ledger ราย profit center |
| Budgetupdate | BGU | ใบบันทึกงบประมาณ / ใบปรับปรุงงบประมาณ | `budgetupdatebudgetupdate` (+budgetitem, attachitem) | 170 | ตั้ง/ปรับงบ |
| Creditupdate | CDU | ใบปรับปรุงวงเงิน | `creditupdatecreditupdate` | 0 | ปรับวงเงินเครดิตลูกค้า |
| Qp | (ไม่มี variant) | รายการถอน (QP) / ac-QP (Wdo) | `qpqp` (+withdrawitem, feeitem, otheritem, adjustglitem) | 8 | เงินออกจากบัญชีธนาคาร (จาก PV) |
| Qr | (ไม่มี variant) | รายการนำฝาก (QR) | `qrqr` (+deposititem, feeitem, otheritem, adjustglitem) | 34 | เงินเข้าบัญชีธนาคาร |
| Bankstatement | BST | รายการเคลื่อนไหวบัญชีเงินฝาก | `bankstatementbankstatement` (+bankstatementitem, referenceitem) | 4 | นำเข้า statement ธนาคาร |
| Bankreconcile | BSR | CO-Bankreconcile | `bankreconcilebankreconcile` | 0 | จับคู่ statement กับรายการในระบบ |
| Autoreconcile | BSR | autoreconcile | `autoreconcileautoreconcile` | 0 | ใช้รหัส BSR ซ้ำกับ Bankreconcile — **ไม่พบ BP แยก** |
| Costallocationupdate | CAL | — | — | 0 | **ไม่พบ BP** |
| Cashflowdata | — | — | — | — | **ไม่พบ BP** |

Backend ที่ CO post ลง (ไม่มีตาราง main):
- `Postgltxcostcenter` (glaccount, dr/cr, costcenter, costcenterview, costcenterhierarchy1..15)
- `Postgltxprofitcenter`, `Postglprofitcenter` (จาก Gltxprofit), `Postglcenter` (จาก Gltxcenter/Gltxinternalorder), `Postglinternalorder`
- `Postspecialledgercostcenter`, `Postspecialledgerprofitcenter`
- `Postbudget` (department, materialgroup, budgetyear/month, dr/cr)
- `Postcredit`, `Postreserve`, `Postoutstanding`

---

## Flow หลัก

### 1. ศูนย์ต้นทุน/ศูนย์กำไร (GLC/GLP)

```
AP confirm ──FT_58_04_01_AssignCostcenterAP──► (กระจาย cost center ลงบรรทัด AP) ──► Gltx
AR confirm ──FT_58_04_01_AssignProfitcenterAR──► (กระจาย profit center ลงบรรทัด AR) ──► Gltx
Gltx (GEN_AC_005 [2]/[4]) ──FT_58_06_CreateGltxcostcenter──► GLC ──createDIPI──► GEN_CO_003
                           ──FT_58_06_CreateGltxprofitcenter──► GLP ──createDIPI──► GEN_CO_004_GLProfitCenter
GEN_CO_003: [1] new ──[2]──► success | wait ──[5]──► success   ([4] แก้ไข wait)
            [2]/[5] FT_58_04_GltxcostcenterProcedurePost → Postgltxcostcenter ; undo FT_58_05_GltxCostcenterProcedurePost_Undo
GEN_CO_004: เหมือนกัน (FT_59_04_ProfitCenterProcedurePost / FT_59_05_..._Undo → Postgltxprofitcenter)
```

1. **AP1–AP7** ทุก flow ยืนยันเรียก `FT_58_04_01_AssignCostcenterAP`
   - `F_58_06_01_AssignCostcenterkeyValueAP` เลือก center ตาม Costcenterkey
   - `F_58_06_02_AssignDistributecostcenterAP` กระจายลง `apapdistributecostcenteritem`
   - บันทึกด้วย `ApFacade.update`
2. **AR1–AR7** ใช้ `FT_58_04_01_AssignProfitcenterAR` แบบเดียวกัน (`arardistributeprofitcenteritem`)
   - GI/GR/PV มี predefine กระจาย profit center ด้วย
3. **สร้าง GLC/GLP อัตโนมัติจาก GL:** GEN_AC_005 / API_CREATE_GL เรียก `FT_58_06_CreateGltxcostcenter` ซึ่งทำตามลำดับ
   - `F_48_06_Update_Gltx_AfterCreate_default`
   - `F_58_06_CreateGltxcostcenter` (`GltxcostcenterFacade.create`)
   - `F_58_06_UpdatePathGltxcostcenter` (อนุมาน: เติม path ของ hierarchy)
   - `createDIPI`
4. **GEN_CO_003 [1] สร้างใบบันทึกรายการลงบัญชี Center**
   - เงื่อนไขของ newFrom: `movementtypeCode = GLC-02`
   - (อนุมาน) GLC-02 คือใบปรับปรุงแบบ manual และ GLC อัตโนมัติจาก GL ใช้ movementtype อื่น
5. **GEN_CO_003 [2] บันทึกรายการลงบัญชี Center**
   - ไป success เมื่อ `GEN_CO_003_GEN_CONFIRM_GLC = N` มิฉะนั้นไป wait → [5] success
   - [2]/[5] post ด้วย `FT_58_04_GltxcostcenterProcedurePost` (`convert GltxcostcenterModel → PostgltxcostcenterMovementModels`)
6. **GEN_CO_004_GLProfitCenter** ใช้ VG `GEN_CO_003_GEN_CONFIRM_GLP` และ movementtype `GLP-02`
7. **Special_Create_GLC_GLP** (เครื่องมือสร้างย้อนหลัง)
   - GL([INITIAL]) → GL(active1/active2)
   - [3] create GLC: `F_58_05_01_LoadGltxCostcenter` → `F_58_06_CreateGltxcostcenter` → `UpdatePath` (ตรวจ SQL ว่ายังไม่มี GLC ของ flow_refdocno) → success
   - [4] create GLP ทำแบบเดียวกัน
8. **GEN_AC_008_GltxCenter** ใช้ GltxcostcenterFacade/GLC เหมือนกัน แต่ไม่มี FT post (ดู AC)
   - (อนุมาน) เป็นรุ่นเก่าของ GEN_CO_003

### 2. Special ledger ของ center (SLC/SLP) และ Internal order (GLI)

| BP | เอกสาร | Flow | Posting |
|---|---|---|---|
| GEN_CO_009_SpecialLedger_CostCenter | SLC | [1] → new → [2] success (`GEN_AC_007_CONFIRM_SLU=Y`) / wait → [5] แก้ไข → [4] success | ใช้ `FT_49_04_01_SpecialLedgerProcedurePost_SLU` / `FT_49_05_01_..._Undo_SLU` ตัวเดียวกับ SLU |
| GEN_CO_010_SpecialLedger_ProfitCenter | SLP | แม่แบบเดียวกัน | เหมือน SLC (SLP ไม่มีตารางใน UAT) |
| GEN_CO_006_GLInternalOrder | GLI | [1] → new → [2] success/wait → [4] แก้ไข → [5] success | ไม่พบ FT ใน BP |

ข้อสังเกต:
- predefine `FT_50_01_01_CreateSLC` (`F_50_01_01_CreateSLC_From_GLC`) และ `FT_51_01_01_CreateSLP` สร้าง SLC/SLP จาก GLC/GLP แต่ **ไม่มี BP เรียก**
- predefine `FT_60_04_0x_GlInterOrderProcedurePost_<PO/RV/IB/GR/GI/AP/PV/AR>` และ undo `FT_60_05_0x` ก็ **ไม่มี BP เรียก**
- documentmapping `Gltxinternalorder→Postglinternalorder/Postglcenter` มีอยู่

### 3. งบประมาณ (BGU + Postbudget)

```
Budgetmaster (หัวงบ) ──► BGU ใบบันทึกงบประมาณ (GEN_CO_002_BudgetUpdate)
                          [1] new ──[2]──► success | wait ──[5]──► success   ([4] แก้ไข)
PR  (GEN_PC_001) ──GEN_CO_FTM_002_POSTBG_PR──────────► Postbudget (กันงบ)
PO  (GEN_PC_003) ──GEN_CO_FTM_002_POSTBG / 004_REVERT_REF──► Postbudget (โอนจาก PR)
IB  (GEN_PC_005) ──GEN_CO_FTM_002_POSTBG / 004_REVERT_REF──► Postbudget
AP1–AP7         ──GEN_CO_FTM_002_POSTBG_AP / 004_REVERT_REF──► Postbudget (ตัดงบจริง)
ยกเลิก           ──GEN_CO_FTM_003_CANCEL_POSTBG / 004_UNREVERT_REF_POSTBG
QUICK_PC: QPR_M_001_PostBudget, QPO_M_005_postBudgetQPO, QAP_M_006_PostBudgetPO, QAP_M_003_updateBudgetAP, QAP_M_007_unPostBG_AP ...
```

1. **GEN_CO_002_BudgetUpdate [2]**
   - ไป success เมื่อ `GEN_CO_002_BudgetUpdate_Auto_Confirm = Y` มิฉะนั้นไป wait
   - BP มีแค่ `BudgetupdateFacade.create/update` ไม่มี FT
2. **การ post งบ** ทำใน predefineaction:
   - `GEN_CO_FTM_002_POSTBG*` เรียก `PluginControllerFacade.doPostingProcess`
   - `GEN_CO_FTM_004_REVERT_REF_POSTBG` เรียก `doRevertRefPostingProcess`
   - ทั้งสองข้าม movementtype ที่อยู่ใน `$VG MOVEMENTTYPE_NOT_DO_BUDGET`
   - `GEN_CO_FTM_005_POST_CN/DN` ใช้ `doPostingProcess` เช่นกัน แต่ไม่พบ BP เรียก
3. **documentmapping**
   - `Budgetupdate→Postbudget`: department, materialgroup, budgetyear/budgetmonth จาก `BudgetItem.budgetdate`, dr/cr
   - `Pr→Postbudget` และ `Pr→Postbudget_revert`: ปี/เดือนจาก txDate
4. **GEN_CO_FTM_001** ถูกเรียกใน GEN_PC_003 และทำแค่ `PoFacade.update`
   - (อนุมาน) อัปเดตผลการเช็คงบบน PO

ข้อสังเกต:
- มิติงบประมาณคือ **แผนก × กลุ่มสินค้า × ปี/เดือน** ไม่ใช่ cost center
- ส่วน `GEN_CO_FTM_002_POST_BUDGETUPDATE` / `GEN_CO_FTM_003_CANCEL_BGU` มีแค่ใน predefinestringlist ไม่มีไฟล์ action จริง จึงไม่รู้ว่า BGU post ลง Postbudget ทางไหน

### 4. รายการถอน QP และรายการนำฝาก QR

```
PV(success) ──► QP (GEN_CO_007_QP)
   [1] → new | new2
   new  ──[2] Auto confirm──► active      (FT_62_02_Update_Cheque_Payment_Status(+_MTR) → ปรับสถานะ PaymentItem ของ PV/APM)
   new2 ──[6] confirm──► active1
   active ──[4] Reconcile QP──► success   (F_48_06_09_CreateGltx_QP_wildfly → Gltx ; มี _Undo)
   active/active1 ──[7] ปิดรายการ(ไม่จับคู่ Bankreconcile)──► success1
   success: [5] waitstate "Auto Create Gltx"
QR (GEN_CO_008_QR)  โครงเดียวกัน: [2] FT_62_03_Update_Cheque_Receive_Status(+_MTR) ; [4] Reconcile QR → FT_48_06_10_CreateGltx_QR_wildfly
```

1. **QP [1]**
   - source คือ `QP([INITIAL])` และ `PV(success)@GEN_FI_002_PV`
   - ไปได้สอง destination คือ new และ new2 (ใน XML มีเงื่อนไข `(false)` จึงอนุมานว่าปกติไป new)
2. **QP [2] Auto confirm**
   - `FT_62_02_Update_Cheque_Payment_Status` เรียก `GEN_FI_M_QP_Update_PV_PaymentItem_Status` (`PvFacade.update`) และ `changeStateWFDIList`
   - (อนุมาน) ทำให้ APM/PV เปลี่ยนสถานะเป็น "จ่ายแล้ว"
3. **QP [4] Reconcile QP**
   - สร้าง GL ของ QP (mapping 09 รวม `AdjustGLItem` ค่าธรรมเนียม/ปรับปรุง)
   - `FT_48_06_09_01_CreateGltx_QP_Undo` ที่เรียกใน flow เดียวกันเป็นการ undo สถานะ PaymentItem ของ PV (`GEN_FI_M_QP_Update_PV_PaymentItem_Status_undo`) ไม่ได้กลับ GL ตามชื่อ
4. **QP [7] ปิดรายการโดยไม่จับคู่ statement** → success1 (ไม่สร้าง GL ใน flow นี้)
5. **QR** มี source แค่ `QR([INITIAL])`
   - ใน Test_GL_AR พบ ARM(new) → QR
   - (อนุมาน) ระบบจริงสร้าง QR จาก ARM/RV ด้วยโค้ดหรือ DC
6. **CO_QP / CO_QR (รุ่นเก่า)**
   - Qp/Qr: [1] new → [2] success → [4] waitstate
   - [5] "PostGL QP/QR": Gltx(wait)→success
   - ไม่มี FT

### 5. Bank statement และ Bank reconcile (GEN_CO_001)

```
BST: [1] สร้าง Bankstatement → new ──[2] ยืนยัน──► active
BST(active) ──[4] สร้างรายการ Reconcile──► BSR new ──[5] Auto Reconcile──► success
                                               └─[6] ยกเลิกรายการ Reconcile──► cancel
```

1. **BST** เก็บรายการจาก statement ธนาคาร (bankstatementitem) และรายการอ้างอิง (referenceitem)
2. **BSR [5] Auto Reconcile** มีแค่ `BankreconcileFacade.getWFDIReferenceList` ในระดับ BP
   - ตรรกะการจับคู่น่าจะอยู่ใน Facade/Java ตาม config `Bankreconcileconfig` (อนุมาน)
3. **เอกสารที่รอ reconcile**
   - APM/ARM (waitstate "รอ Bank Reconcile")
   - PV/MTR (waitstate "Reconcileครบ")
   - QP/QR (สถานะ active → "Reconcile QP/QR")
   - **ไม่พบ** flow ที่ BSR สั่งเปลี่ยนสถานะเอกสารเหล่านี้โดยตรง

### 6. ใบปรับปรุงวงเงิน CDU (GEN_CO_005)

1. **[1]** สร้างจาก SO(active1/2/3)@GEN_SD_001, OB(active1)@GEN_SD_002, AR(active1)@GEN_FI_005_AR, RV(active1)@GEN_FI_006_RV หรือสร้างเอง
2. **[2]** ไป success เมื่อ `GEN_CO_002_BudgetUpdate_Auto_Confirm = Y` มิฉะนั้น wait → [4] แก้ไข → [5] success
   - VG ที่ใช้เป็นตัวเดียวกับงบประมาณ (อนุมาน: copy มา)
3. **backend `Postcredit`** มีอยู่ แต่ **ไม่พบ** mapping/FT ที่ CDU ใช้ post
4. CDU ใน UAT มี 0 แถว

---

## เชื่อมกับโมดูลอื่น

| ต้นทาง | → ปลายทาง | หลักฐาน |
|---|---|---|
| FI: PV (GEN_FI_002_PV) success | QP (GEN_CO_007_QP, CO_QP) | process-graph + BP source |
| FI: RV (GEN_FI_006_RV) | CDU (GEN_CO_005) | process-graph |
| SD: SO (GEN_SD_001), OB (GEN_SD_002), FI: AR (GEN_FI_005_AR) | CDU | process-graph |
| FI: AP1–AP7 / AR1–AR7 | ผ่าน AssignCostcenterAP / AssignProfitcenterAR ก่อนสร้าง GL | BP AP/AR |
| AC: Gltx (GEN_AC_005, API_CREATE_GL) | GLC / GLP | FT_58_06_* |
| PC: PR/PO/IB (GEN_PC_001/003/005), QUICK_PC_001/002/003 | Postbudget | GEN_CO_FTM_*, QPR/QPO/QAP_M_* |
| FI: APM/ARM, MTR | QP/QR ปรับสถานะเช็ค (`FT_62_02/03_*`, `_MTR`) | predefineaction |
| CO → AC | QP/QR → Gltx (mapping 09/10), GLC/GLP → SLC/SLP (predefine ที่ไม่มี BP เรียก) | |

---

## การลงบัญชี (Posting)

| เอกสาร | จุดที่ post | ปลายทาง | หลักฐาน/สถานะ |
|---|---|---|---|
| AP (ก่อน GL) | flow ยืนยัน AP1–AP7 | กระจาย cost center ลง AP | `FT_58_04_01_AssignCostcenterAP` (F_58_06_01/02) |
| AR (ก่อน GL) | flow ยืนยัน AR1–AR7 | กระจาย profit center | `FT_58_04_01_AssignProfitcenterAR` |
| Gltx → GLC/GLP | GEN_AC_005 [2]/[4], API_CREATE_GL | สร้างเอกสาร GLC/GLP | `FT_58_06_CreateGltxcostcenter/profitcenter` |
| GLC | GEN_CO_003 [2]/[5] | Postgltxcostcenter | `FT_58_04_GltxcostcenterProcedurePost`; undo `FT_58_05_GltxCostcenterProcedurePost_Undo`; `FT_58_05_GlcenterProcedurePost_Undo` (ไม่พบ BP เรียก) |
| GLP | GEN_CO_004 [2]/[5] | Postgltxprofitcenter | `FT_59_04_ProfitCenterProcedurePost` / `FT_59_05_..._Undo` |
| SLC/SLP | GEN_CO_009/010 | Postspecialledger* | `FT_49_04_01_SpecialLedgerProcedurePost_SLU` (ใช้ร่วมกับ SLU) |
| GLI | GEN_CO_006 | Postglinternalorder / Postglcenter | documentmapping มี; **ไม่พบ FT ใน BP** |
| BGU | GEN_CO_002 | Postbudget | documentmapping `Budgetupdate→Postbudget`; **ไม่พบผู้เรียก** |
| PR/PO/IB/AP | ตามข้อ 3 | Postbudget | `PluginControllerFacade.doPostingProcess` / `doRevertRefPostingProcess` |
| QP | GEN_CO_007_QP [4] Reconcile | Gltx (ไป GEN_AC_005 ต่อ — อนุมาน) | `F_48_06_09_CreateGltx_QP_wildfly` (+ `_AdjustGLItem`) |
| QR | GEN_CO_008_QR [4] Reconcile | Gltx | `FT_48_06_10_CreateGltx_QR_wildfly` |
| BST/BSR | GEN_CO_001 | — | **ไม่พบการลงบัญชี** |
| CDU | GEN_CO_005 | (Postcredit?) | **ไม่พบ** |

---

## รายงาน

**งบหน่วยธุรกิจ** (เมนูรายงานบัญชี)
- AC-I01-0 งบทดลอง CostCenter
- AC-I02-0 งบทดลอง ProfitCenter
- AC-I03-0 Costcenter Excel
- AC-I04-0 Profitcenter Excel
- AC-I05-0 งบกำไรหน่วยธุรกิจเทียบประมาณการ (เมนูมีสองรายการชี้ไฟล์เดียวกัน รวมชื่อ "…ต่อปี")
- AC-I06-0 งบกำไรหน่วยธุรกิจเทียบเดือน
- AC-I08-0 งบกำไร BusinessUnit (excel, fiReportCode=FICON001)
- AC-I09-0 บัญชีรายละเอียด CostCenter
- AC-I10-0 บัญชีรายละเอียด ProfitCenter
- (แคตตาล็อก) AC-I07-0 งบกำไรหน่วยธุรกิจเทียบประมาณการต่อปี

**บัญชีแยกประเภท / งบการเงินที่เกี่ยวกับ center และแผน**
- AC-E04-0 บัญชีแยกประเภท CostCenter
- AC-E05-0 บัญชีแยกประเภท ProfitCenter
- AC-G06-0 งบกำไรขาดทุนเทียบประมาณการ
- AC-H01-0 งบกำไรหน่วยธุรกิจเทียบเดือน (User Config)

**กระทบยอดบัญชีธนาคาร**
- AC-J01-0 กระทบยอดบัญชีธนาคาร
- AC-J02-0 bank statement

**QP / QR และรายการรอ reconcile**
- AC-O08-0 รายงานถอน (QP) (อยู่ในเมนูการเงินจ่าย)
- AR-E04-0 รายงานนำฝาก (QR)
- AR-E05-0 รายงานนำฝาก (QR) ตามบัญชีธนาคาร
- AR-A12-0 QR ยังไม่ผ่านบัญชี
- AP-A11-0 APM ยังไม่ reconcile
- AR-A11-0 ARM ยังไม่ผ่านบัญชี
- AR-B11-0 รายงานรับรอ reconcile
- AC-C06-0 สมุดรายวันตามบัญชีธนาคาร
- (แคตตาล็อก) AC-O09-0 QP ตามบัญชีธนาคาร, AC-O13-0 / AC-O14-0 QR, AP-E04-0 / AP-E05-0 QP, AP-B11-0 จ่ายรอ reconcile, AC-N10-0 สมุดรายวันไม่รวมเอกสารยกเลิกตามบัญชีธนาคาร

**งบประมาณ (รายงานรุ่นเก่า `budget/budget/*.rxml`)**
- งบประมาณคงเหลือ
- รายงานเปรียบเทียบงบประมาณ
- งบประมาณ (แผน)
- งบประมาณ (แยกประเภท)
- รายงานจ่ายเหลื่อมปี
- งบประมาณคงเหลือ (รายงวด)
- งบกองทุนคงเหลือ / เปรียบเทียบงบกองทุน / งบกองทุน (แผน) / งบกองทุน (แยกประเภท) / กองทุนจ่ายเหลื่อมปี / งบกองทุนคงเหลือ (รายงวด)
- รวม 13 ไฟล์
- **ไม่พบ** รายงานงบประมาณในชุดมาตรฐาน `<MOD>-<X><NN>-<N>`

**รายงานรุ่นเก่า `.rxml` (ชื่อเอกสาร)**
- costcenter, costcenterhierarchy, costcenterkey, costcenterview
- glc, glcostcenter, glprofitcenter, gltxcostcenter, gltxcenter, gltxinternalorder
- centerchart
- budgetmaster, budgetupdate, budgetgroup, budgetsource, budgetyear
- bankstatement, bankreconcile, bankreconcileconfig, bankbook, chequebook
- creditupdate

---

## ข้อสังเกตสำหรับ ERP ใหม่

ส่วนนี้เป็น **ความเห็น**

1. **ควรเป็น dimension บนบรรทัด journal**
   - Cost center / profit center / internal order / business unit ควรอยู่บนบรรทัด journal เดียวกัน พร้อมกฎ default (Costcenterkey/Profitcenterkey) ตอนสร้างเอกสาร
   - ระบบเดิมสร้างเอกสาร GLC/GLP แยกจาก GL แล้ว post แยกอีกรอบ ทำให้ต้องมีเครื่องมือ "Special_Create_GLC_GLP" สำหรับซ่อมข้อมูลที่ขาด
2. **ควรรักษาลำดับชั้นที่เปลี่ยนตามเวลาได้**
   - ระบบเดิม denormalize hierarchy 15 ชั้นลง Postgltxcostcenter
   - ERP ใหม่ควรเก็บ hierarchy แบบมี effective date และคำนวณตอนออกรายงาน
3. **งบประมาณควรมี commitment ledger ชัดเจน**
   - ระบบเดิม PR → PO → IB → AP ทำ revert/unrevert ต่อทอดกันผ่าน `doPostingProcess`/`doRevertRefPostingProcess` ซึ่งเป็นแนวคิดที่ถูก (pre-commitment → commitment → actual)
   - ERP ใหม่ควรแยกสถานะ reserved/committed/actual ใน ledger เดียว
   - ควรเลือกมิติงบ (แผนก × กลุ่มสินค้า หรือ cost center × บัญชี) ให้ชัด
4. **ควรรวมเอกสารเงินเข้า/ออกธนาคารเป็นแบบเดียว**
   - QP/QR/APM/ARM/MTR ควรเป็น "bank transaction" ที่ reconcile กับ bank statement แบบ 1:N/N:1
   - ควรกำหนดว่า GL ถูกสร้างตอนจ่าย/รับจริง ไม่ใช่ตอน reconcile
   - ระบบเดิมสร้าง GL ของ QP/QR ตอน "Reconcile" (ความเห็น: ควรทบทวนกับฝ่ายบัญชี)
5. **ล้าง BP ที่ไม่ได้ใช้**
   - ไม่มีผู้เรียก: GLI, SLC/SLP, FT_50/51/60, Autoreconcile
   - ซ้ำซ้อน: GEN_AC_008 vs GEN_CO_003, CO_QP vs GEN_CO_007_QP
   - ควรตัดออกก่อนย้ายระบบ
6. **วงเงินเครดิต (CDU)** เป็นงานของฝ่ายขาย/สินเชื่อ ควรย้ายไปอยู่กับ credit management ของ SD และให้ใช้ VG ของตัวเอง

---

## ช่องว่าง/ยังไม่ยืนยัน

- **การ post ของ BGU → Postbudget:** มี documentmapping แต่ไม่พบ predefineaction/BP ที่เรียก
  - `GEN_CO_FTM_002_POST_BUDGETUPDATE` มีแค่ใน predefinestringlist
- **GLI, SLC/SLP จาก GLC/GLP (FT_50/51), internal order per document (FT_60_*):** predefine มีแต่ไม่มี BP เรียก — ไม่รู้ว่าใช้งานจริงไหม
- **ตรรกะ Auto Reconcile ของ BSR** และการเชื่อมกลับไปเปลี่ยนสถานะ APM/ARM/QP/QR — ไม่พบใน BP (อนุมาน: อยู่ในโค้ด Java)
  - UAT มี BSR 0 แถว
- **QR สร้างจากอะไรในระบบจริง:** source มีแค่ INITIAL ; ARM → QR พบเฉพาะใน Test_GL_AR
- **QP [1]** มีเงื่อนไข `(false)` — ไม่แน่ใจว่าเงื่อนไขผูกกับ destination ใด
- **GLC-02 / GLP-02:** ความหมายของ movementtype และเหตุที่ GEN_CO_003 [1] รับเฉพาะ GLC-02 — ยังไม่ได้ตรวจ master movementtype
- **CDU ใช้ VG ของงบประมาณ** (`GEN_CO_002_BudgetUpdate_Auto_Confirm`) และไม่พบการ post ลง Postcredit
- **Centerplan ↔ รายงาน "เทียบประมาณการ"** (AC-G06, AC-I05/I07): อนุมานจากชื่อ ยังไม่ได้เปิด jsp
- **เมนู budget/budgetgroup/budgetsource/budgetyear** ไม่มี documenttype และรายงาน "งบกองทุน" อาจเป็นของลูกค้าเฉพาะราย (ยังไม่ยืนยัน)
