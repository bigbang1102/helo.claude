# MM — คลังสินค้าและต้นทุน (Inventory & Costing)

โมดูลคลังสินค้าครอบคลุม: **GR รับเข้าคลัง, GI เบิกออก, AJ ปรับจำนวน, PRC ปรับมูลค่า, TSR/TSR2 → TSO โอนย้าย, RGR/RGI จองรับ/จองเบิก, CST/ACD/Countingstock ตรวจนับ, PED ปิดงวด, STU/MCU/SCU ปรับยอดสต็อก/ต้นทุน, WIP แปรรูป, INC/PEC ปิดต้นทุนวัตถุดิบ, MRP, Serial (SNU/SCL)** และ GD/GI ของสายเทรด (ฝาก-ค้ำประกัน)
GR/GI เป็นปลายทางของเกือบทุกโมดูล: PC (IB/IB5), SD (OB), WIP, TSO, Reserve และ GoldX — ดังนั้นขั้นยืนยัน GR/GI จึงมี predefine ของโมดูลอื่นปนอยู่มาก
การลงสต็อก/ต้นทุนทำผ่านเอกสาร backend `Poststock*`, `Macost*` (ต้นทุนเฉลี่ย), `Stcost*` (ต้นทุนมาตรฐาน) แยก 3 มิติ คือ ปกติ / Company / Transit — ส่วน GL เกิดจาก predefine `FT_48_06_*`
ที่มา: workflow XML บน UAT 233 (snapshot 2026-12-18) และไฟล์ใน `references/data/` — จำนวนแถวที่อ้างเป็นจำนวน **UAT DB red2**

---

## Master data

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก | rows UAT | ใช้ทำอะไร |
|---|---|---|---|---|
| Storagelocation | CR- คลังสินค้า | `storagelocationstoragelocation` | 10 | คลังสินค้า (ต้นทาง/ปลายทางของทุก movement) |
| Stocktype | MM-วิธีการจัดการสต๊อก | `stocktypestocktype` | 5 | ประเภทสต็อก — มี field `sign` ที่ใช้คูณจำนวน/มูลค่าตอน post (`GrModel2PoststockMovementModels`) |
| Stockstatus | MM-สภาพสินค้า | `stockstatusstockstatus` | 4 | สภาพสินค้า — ถูกเช็คด้วย `F16_01_CheckStockStausByModels` ก่อนเบิก/คืน/โอน |
| Standardcost | MM-ราคามาตรฐาน | `standardcoststandardcost` | 55 | ต้นทุนมาตรฐานต่อสินค้า (ฐานของ Stcost) |
| Batchnumber | MM-Batch Number / ล็อตสินค้า | `batchnumberbatchnumber` | 2 | lot/batch |
| Serialnumber | serialnumber / หมายเลขประจำสินค้า (SN) | `serialnumberserialnumber` (+partner, tracking …) | 1 | serial รายชิ้น (อัปเดตด้วย `updateSerialMaster` / `undoSerialMaster`) |
| Serialprofile | ประเภทหมายเลขประจำสินค้า (SPF) | `serialprofileserialprofile` | 4 | กติกา serial ต่อประเภท |
| Materialmovingtype | MaterialMovingType | `materialmovingtypematerialmovingtype` | 7 | ประเภทการเคลื่อนไหวของสินค้า |
| Movementtype | CR- ประเภทการเคลื่อนไหวสินค้า | `movementtypemovementtype` | 685 | **ตัวขับหลัก** ของ flow (เช่น GR-35, GI-34, TSO-01, TSO-02, TSR-02) ใช้ใน condition ของ BP และ `getWFBPFlowValue` |
| Movementtyperule | C-MovementTypeRule / หลักเกณฑ์ประเภทรายการ | `movementtyperulemovementtyperule` (+ruleitem) | 206 | กฎของ movement type |
| Movementtypegroup | MovementTypeGroup | `movementtypegroupmovementtypegroup` | 3 | กลุ่ม movement type |
| Workinprocesslist | สูตรการแปรรูป | `workinprocesslistworkinprocesslist` (+materiallistitem) | 3 | BOM/สูตรของ WIP |
| Periodendconfig | — | `periodendconfigperiodendconfig` (+doctypeitem) | 1 | ตั้งค่าปิดงวด (เอกสารที่ต้องเช็ค) |
| Mrpview | MRPView | `mrpviewmrpview` (+procurementitem) | 1 | มุมมองวางแผน MRP ของสินค้า |
| Reservetype | — | `reservetypereservetype` | 0 | ประเภทการจอง |
| Materialset | MaterialSet | `materialsetmaterialset` | 1 | ชุดสินค้า |
| Location | Location | `locationlocation` | 0 | ไม่พบการใช้งานใน BP |
| Warehouse, Mps, Serialmaster, Valuationarea/format/class | — | ไม่มีตาราง | — | มี documenttype แต่ไม่มีตาราง — ทั้งที่ mapping GR→Poststock อ้าง `WarehouseFacade` (ดูช่องว่าง) |

Master กลางที่ใช้ร่วม (อธิบายเต็มใน `modules/CR-master-admin.md`): **Material** (1,460), Materialgroup (472), Materialtype (95), Materialcategory, Materialview, Unitofmeasure (83), Unitconvert (8), Deliveryplace, **Businesspartner**

---

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย/variant | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Gr | (GR), QGR | ใบรับสินค้าเข้าคลัง | `grgr` (+materialitem, serialnumber, distributecostcenter/profitcenter …) | 46 | รับเข้า → post stock/ต้นทุน/GL |
| Gi | (GI), QGI | ใบเบิกสินค้าออกจากคลัง | `gigi` (+materialitem, serialnumber, distributecostcenter …) | 35 | เบิกออก → post stock/ต้นทุน/GL |
| Gd | — | ใบรับสินค้า ฝาก-ค้ำประกัน | `gdgd` (+materialitem, attach, distribute*) | 0 | รับสินค้าฝาก/ค้ำประกัน (สายเทรด) |
| Adjuststock | AJ | ใบปรับปรุงจำนวนสินค้า | `adjuststockadjuststock` | 13 | ปรับจำนวน (+ สร้าง PRC อัตโนมัติ) |
| Pricechange | PRC | ใบปรับปรุงมูลค่าสินค้า | `pricechangepricechange` | 9 | ปรับมูลค่า/ต้นทุน |
| Transferstockrequest | TSR, TSR2 | ใบขอโอนย้ายสินค้า | `transferstockrequesttransferstockrequest` | 12 | ขอโอน → สร้าง TSO/OB/OB5 |
| Transferstock | TSO | ใบโอนย้ายสินค้า | `transferstocktransferstock` (+skuitem) | 18 | โอนออก (GI) / รับเข้า (GR) |
| Reservestock | RGR, RGI | ใบจองรับ/เบิกสินค้า | `reservestockreservestock` | 0 | จองรับ → GR / จองเบิก → GI |
| Reserveupdate | — | — | `reserveupdatereserveupdate` | 0 | ไม่พบ BP |
| Periodend | PED, Periodend_Month, Periodend_Month_Cancel, Periodend_Year | ใบปิดสิ้นงวดข้อมูลสินค้า | `periodendperiodend` | 0 | ปิดงวด/ล็อกงวด (+GL กำไรสะสมเมื่อ type 2) |
| Countingstock | — | MM-CountStock | `countingstockcountingstock` | 0 | ตรวจนับ (BP `AA_010_CountingStock` [SIIT]) |
| Countstockdata | CST | ใบตรวจนับ stock | `countstockdatacountstockdata` | 0 | ใบนับสต็อก |
| Actualstockdata | ACD | ใบตรวจนับ stock จริง | `actualstockdataactualstockdata` | 0 | ผลนับจริง |
| Stockupdate | STU | ใบบันทึกสต๊อก | `stockupdatestockupdate` | 0 | ปรับยอดสต็อกตรง (→ Poststock) |
| Macostupdate | MCU | ใบปรับปรุงต้นทุนสินค้า (Moving Average) | `macostupdatemacostupdate` | 0 | ปรับต้นทุนเฉลี่ย (→ Macost) |
| Stcostupdate | SCU | ใบบันทึก Standard Cost | `stcostupdatestcostupdate` | 0 | ปรับต้นทุนมาตรฐาน (→ Stcost) |
| Macostcompanyupdate / Macosttransitupdate | MCCU / MCTU | — | `*update*` ตามชื่อ | 0 | ต้นทุนเฉลี่ยมิติ Company / Transit |
| Stcostcompanyupdate / Stcosttransitupdate | SCCU / SCTU | — | ตามชื่อ | 0 | ต้นทุนมาตรฐานมิติ Company / Transit |
| Stockcompanyupdate / Stocktransitupdate | STCU / STTU | — | ตามชื่อ | 0 | สต็อกมิติ Company / Transit |
| Serialnumberupdate | SNU | ใบปรับปรุงสถานะ Serial | `serialnumberupdateserialnumberupdate` | 1 | ปรับสถานะ serial |
| Serialcontrol | SCL | — | `serialcontrolserialcontrol` | 0 | คุม serial (BP `SCL_001_CREATE`) |
| Workinprocess | WIP, WIP2 | ใบสั่งการแปรรูป | `workinprocessworkinprocess` (+issue/receive/actual/outsource/overhead items) | 0 | แปรรูป: เบิก R/M → รับ F/G |
| Inventorycalculate | INC | ใบปิดต้นทุนวัตถุดิบสิ้นงวด | `inventorycalculateinventorycalculate` | 0 | ปิดต้นทุนวัตถุดิบแบบ periodic (+GL +GI) |
| Perpetualcalculate | PEC | ใบปิดต้นทุนวัตถุดิบสิ้นงวด (Perpetual) | `perpetualcalculateperpetualcalculate` | 0 | เอกสารต้นทุนแบบ perpetual (+GL) |
| Mrprun | MRP | — | `mrprunmrprun` (+pritem, pdotem, tsritem) | 0 | รัน MRP แล้วสร้างเอกสารตามผล |
| Mrpinit | — | — | ไม่มีตาราง | — | — |
| Materialrequisition | MR | — | `materialrequisitionmaterialrequisition` | 0 | **ไม่พบ BP** |
| Doccontrol | DC, DC1, DC2 | ใบงานเอกสารเป็นชุด | `doccontroldoccontrol` | 5 | เอกสารคุม (CLT_*, WIP standard_FG) |

**เอกสาร backend (posting — ไม่มีหน้าจอ และไม่มีตารางชื่อ `<doc><doc>` ใน DB)**: Poststock, Poststockcompany, Poststocktransit, Poststockreserve, Postreserve, Postissuecosting, Postreceivecosting, Macost, Macostcompany, Macosttransit, Stcost, Stcostcompany, Stcosttransit
documentmapping ที่เกี่ยวข้อง: `GrModel2PoststockMovementModels` (+`_Credit`/`_Debit`), `GiModel2PoststockMovementModels`, `GrModel2MacostMovementModels` (+`_Credit`/`_Debit`), `StockupdateModel2Poststock…`, `MacostupdateModel2Macost…`, `StcostupdateModel2Stcost…` และตัว company/transit ของแต่ละชุด

**สถานะ GR** (จาก `businessdocument/gr/Gr.xml`): new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1

---

## Flow หลัก

### ภาพรวม

```
             PC: IB ──GEN_PC_CREATE_GR──┐        ┌──GEN_PC_CREATE_GI── IB5 (PC)
             SD: OB ────────────────────┼──┐  ┌──┼───────────────────── OB (SD: GEN_SD_CREATE_GI)
                                        ▼  │  │  ▼
TSR/TSR2 ─FT_65─> TSO ─FT_19_10─> GI ◄────┘  └──► GR <─FT_19_11─ TSO (รับเข้า)
RGI ─[2]─> GI                       │              │         RGR ─[2]─> GR
WIP ─FT_19_14/16─> GI               │              │         WIP ─FT_19_15/17─> GR
INC ─BTNC_01_03_02─> GI             ▼              ▼
                        Poststock / Macost / Stcost (+Company/+Transit)  +  GL (FT_48_06_01/02)
AJ ─GEN_MM_FTM_003_AUTO_PRC_BY_AJ─> PRC ─> GL (FT_48_06_15)
```

### 1) GR — ใบรับสินค้าเข้าคลัง

| BP | ใช้ทำอะไร |
|---|---|
| GEN_MM_001_GR_NEW | ตัวหลัก — post ผ่าน Java `PluginControllerFacade.confirmGR/cancelGR` + `Update_Macost_from_GR` |
| GEN_MM_001_GR_loadtest | สำเนาของ _NEW (ชื่อบอกว่าใช้ทดสอบโหลด) |
| GEN_MM_001_GR_Colleteral | ตัวที่ post ผ่าน predefine `FT_19_04_01_*` ตรงๆ + `check_gr_tso` + `TransferstockFacade.update` |
| GEN_MM_001_GR | BP ว่าง (`name="null"` — แสดงเป็น `### null` ใน business-processes.md) |

1. [1] สร้าง GR → new (สร้างได้เมื่อ `flow_refdocno` ว่าง หรือถูกสร้างจาก IB/TSO/RGR/WIP; มี `Update_Macost_from_GR`)
2. [2] Auto ทันที: → `wait` ถ้า VG `GEN_MM_001_GR_CONFIRM_GR`="Y" และ movement type ไม่อยู่ใน `GEN_MM_001_GR_NOT_CONFIRM_FLOW_MOVEMENTTYPE` (มีเงื่อนไขพิเศษกรณีมาจาก TSO ผ่าน `checkMovementGIGR_Adjust`) — ถ้าไม่เข้าเงื่อนไข → `success` ทันทีพร้อม posting
3. [5] ยืนยัน wait → success: เช็ค `SerialNumberFunction.checkSerial_post` และ `CoreFunction.validateConfirmTransfer`
4. predefine ตอนเข้า success ([2]/[5]): `FT_48_06_01_CreateGltx_GR` (GL), `Update_Cost_From_GR_GI_NEW` (ต้นทุนกลับไปที่ IB/OB/TSO/WIP), `Update_TSR_issue_receive`, `change_state_TSO_GR`, `changestate_for_GR_success`, `FT_19_18_WIP_ReturnRM_UpdateWIP`, `GEN_GGW_M_GR_UpdateCustomerTrader`, `FT_19_09_01_CreateGolddepGDSProcess` / `CreateGoldavaGASProcess` (ทอง), `updateSerialMaster`
5. [6] waitstate "รอบันทึกรายการบัญชี" (success); [7] แก้ไข (wait) + `GEN_MM_FTM_002_Update_Handling_Quantity`

### 2) GI — ใบเบิกสินค้าออกจากคลัง

| BP | ใช้ทำอะไร |
|---|---|
| GEN_MM_002_GI [General] | [2] auto (ไม่เรียก confirmGI) / [3] ยืนยันเรียก `confirmGI` |
| GEN_MM_002_GI_NEW / _loadtest | เหมือนกัน; _NEW ใช้ `FT_48_06_02_CreateGltx_GI` (ตัวอื่นใช้ `_wildfly`) |
| GEN_MM_002_GI_Colleteral | post ผ่าน `FT_19_04_01_*` ตรง + `check_gi_tso` + `GEN_MM_FTM_002_Update_Handling_Quantity_GI` |
| GEN_MM_002_GI_2LEVEL | อนุมัติ 2 ระดับ |

1. [1] สร้าง GI → new
2. [2] Auto: → `wait` ถ้า VG `GEN_MM_002_GI_CONFIRM_GI`="Y" และ movement type ไม่อยู่ใน `GEN_MM_002_GI_NOT_CONFIRM_FLOW_REFDOCTYPE`; ไม่เข้าเงื่อนไข → `success` (เงื่อนไขไป `wait1` เป็น `false` ใน GEN_MM_002_GI)
3. [3] ยืนยัน (wait/wait1) → success: `PluginControllerFacade.cancelGI` + `confirmGI`
4. predefine ตอน success: `FT_48_06_02_CreateGltx_GI(_wildfly)`, `Update_Cost_From_GR_GI(_NEW)` (+`_undo`), `Update_TSR_issue_receive`, `changestate_for_GI_success`, `GEN_GGW_M_GI_UpdateCustomerTrader`, `GOLDX_TRADE_M_004_GI_Webhook_UpdatePortGoldPaid`, `FT_19_09_01_CreateGolddepGDSProcessGI` / `CreateGoldavaGASProcessGI`, `GEN_AC_M_GL_Reverse` (กลับ GL เก่าก่อนสร้างใหม่)
5. **_2LEVEL**: [3] อนุมัติระดับ 1 (wait → wait2) → [6] อนุมัติระดับ 2 (wait1/wait2 → success + posting); [9]/[10] ไม่อนุมัติระดับ 1/2 → unapprove1/unapprove2 (`GEN_GGW_M_Margin_004_UnApprove_PV_GI`); VG `GEN_MM_002_GI_2LEVEL_CONFIRM_GI`
6. [5] waitstate "รอบันทึกรายการบัญชี"; [7] แก้ไข (wait)

### 3) CANCEL_GR / CANCEL_GI / Special_Create_GL

| BP | flow |
|---|---|
| CANCEL_GR | [1] create → GR success; [4] cancel GR(success) → cancel **เฉพาะ GR ที่ `flow_refdoctype`=TSO** — undo posting `FT_19_05_01_StockProcedurePost_Undo_GR_GI` + Company, `GEN_MM_GR_ChangestateGR_From_TSO`, `GEN_AC_M_GL_Reverse`, `undoSerialMaster` |
| CANCEL_GI | [1] create → GI success; [4] cancel GI(success) → cancel — undo posting + GL reverse + `Update_Cost_From_GR_GI_undo` + `GEN_MM_GI_ChangestateGR_From_TSO` |
| Special_Create_GL | [1] GL(INITIAL) → GR success1 / GI success1; [3] GR success1 → success (`FT_48_06_01_CreateGltx_GR`); [4] GI success1 → success (`FT_48_06_02_CreateGltx_GI`) — น่าจะใช้สร้าง GL ย้อนหลังให้ GR/GI (อนุมาน) |

### 4) GEN_MM_003_AdjustStock / _NEW — ใบปรับปรุงจำนวนสินค้า (AJ)

1. [1] สร้าง → new (`FT_19_01_Update_AdjustStock_Tag_price`, `GEN_MM_FTM_002_Update_Handling_Quantity_AdjustStock`)
2. [2] Auto → wait / success / wait1 (VG `GEN_MM_003_AdjustStock_CONFIRM_AJ`)
3. [4] ยืนยัน (wait/wait1) → success
4. predefine ตอน success: `GEN_MM_FTM_003_AUTO_PRC_BY_AJ` (**สร้าง PRC อัตโนมัติ** — EJB เรียก `PricechangeFacade.update`), `FT_19_21_01_Update_TSO_From_AJ` (+Undo), `GEN_AC_M_GL_Reverse`; EJB เรียก `PluginControllerFacade.cancelAdjuststock`, `cancelPRC` (ไม่พบการเรียก `confirmAdjuststock`)
5. [5] waitstate "รอบันทึกรายการบัญชี"; [7] แก้ไข (wait)
6. _NEW เหมือนตัวเดิมทุก flow

### 5) GEN_MM_004_PriceChange / _NEW — ใบปรับปรุงมูลค่าสินค้า (PRC)

1. [1] สร้าง → new
2. [2] Auto → wait / success (VG `GEN_MM_004_PriceChange_CONFIRM_PRC` + ยกเว้น movement type ใน `GEN_MM_004_PRC_NOT_CONFIRM_FLOW_MOVEMENTTYPE`) — `PluginControllerFacade.confirmPRC`, `F_17_12_sumPricechange_header`, `FT_48_06_15_CreateGltx_PRC_wildfly`
3. [4] ยืนยัน (wait) → success (`cancelPRC` + `confirmPRC` + GL)
4. [5] waitstate; [7] แก้ไข
5. ต้นทางของ PRC: สร้างเอง, จาก AJ (`GEN_MM_FTM_003_AUTO_PRC_BY_AJ`), จาก IB (`GEN_PC_CREATE_PRC`, `CLT_007_IB_TO_PRC`)

### 6) การโอนย้าย: TSR → TSO

```
TSR (GEN_MM_005)  new ─[5]─> wait ─[6]─> active ─[7]─> active1 ─[8] FT_65_01_CreateTSO_From_TSR─> success
TSR2 (GEN_MM_013) new ─[2]─> wait/active ─[3] getWFBPFlowValue("confirmTSR")─> active1 | active2 | active3
                  active1 ─[5] FT_65_01 สร้าง TSO─> success
                  active2 ─[6] FT_65_02_CreateOB_From_TSR (โอนออกสินค้าฝาก)─> success1 ─[9]─> success | active3
                  active3 ─[7] FT_65_02_CreateOB5_From_TSR (ส่งสินค้าฝาก)─> success
TSO (GEN_MM_006)  new ─[2]─> wait2|wait3 ─[4]─> wait | active1 | wait1
                  wait ─[5] ยืนยันโอนออก + FT_19_10_CreateGI_From_Transfer─> active1
                  active1 ─[7] ยืนยันรับโอนเข้า + FT_19_11_CreateGR_From_Transfer─> active2 | active3
                  active2 ─[9]─> active3 ;  consignment: [16] [18] [19] [20] [21] ─> ... success
```
**GEN_MM_005_TransferStockRequest (TSR)**
1. [1] สร้าง → new (`GEN_MM_TSR_AfterCreate`)
2. [5] เลือกการยืนยัน: VG `GEN_MM_005_Transferstockrequest_Approve`="Y" → wait ไม่ใช่ → active
3. [6] ยืนยัน wait → active; [7] ยืนยันอัตโนมัติ active → active1
4. [8] ยืนยันการโอน active1 → success + `FT_65_01_CreateTSO_From_TSR`; [9] waitstate "สร้างใบโอนสินค้าอัตโนมัติ"

**GEN_MM_013_MovingRequest (TSR2)** — TSR ฉบับรองรับสินค้าฝาก
1. [1] สร้าง → [2] VG `GEN_MM_013_MovingRequest_Approve` → wait / active (TSR-02 มีเงื่อนไขเฉพาะ); [12] ยืนยัน wait → active; [13] แก้ไข
2. [3] auto active → active1 / active2 / active3 ตาม `getWFBPFlowValue("GEN_MM_013_MovingRequest","confirmTSR", …)`
3. [5] active1 → success (สร้าง TSO); [6] active2 → success1 (สร้าง OB); [7] active3 → success (สร้าง OB5)
4. [9] ตรวจสอบใบโอนสินค้าฝาก success1 → success / active3; waitstate [8] (สร้าง TSO อัตโนมัติ), [10] (โอนออกสินค้าฝาก), [11] (รับโอนสินค้าฝาก)
5. ส่งต่อเอกสารคุม `CLT_002_TSR` (DC1 จาก TSR2(wait))

**GEN_MM_006_TransferStock (TSO)**
1. [1] สร้าง → new; [2] อนุบัติ → wait2 / wait3 (VG `GEN_MM_006_AUTO_CONFIRM_05`)
2. [4] ยืนยัน → wait / active1 / wait1 — เงื่อนไขใช้ movement type `TSO-02`, การมี OB อ้างถึง, VG `GEN_MM_006_Transfer_Auto_Confirm` และกรณี `flow_refdoctype`=OB ที่ parent เป็น IB; สร้าง GI โอนออก (`FT_19_10_CreateGI_From_Transfer`, undo ด้วย `FT_19_05_01_*_Undo` + `GEN_AC_M_GL_Reverse`)
3. [5] ยืนยันโอนออก wait → active1 (สร้าง GI); [14] แก้ไขยอดโอน (wait); [15] waitstate "ปรับปรุงสินค้าออก"
4. [7] ยืนยันรับโอนเข้า active1 → active2 / active3 (เทียบ sum issue_quantity = receive_quantity, movement type `TSO-01`) + `FT_19_11_CreateGR_From_Transfer`, `F_09_09_updateTSO_wait`
5. [9] ยืนยันรับโอนสินค้า active2 → active3 (สร้าง GR); [10] แก้ไขยอดรับ (active2); [11]/[12] waitstate ปรับปรุงรายการรับ/สินค้าจากการโอน (active3)
6. สายสินค้าฝาก (consignment): [16] wait1 → active3/active1, [18] active3 → active1, [19] active1 → active2/active3, [20] active2 → success, [21] active1 → active1/success
7. ส่งต่อเอกสารคุม `CLT_003_TSO` (DC จาก TSO(wait))

**GEN_MM_006_TransferStock_SKU (TSO แบบระบุ SKU)**
[1] สร้าง → [3] ยืนยัน new → new1 (ยังไม่มี SkuItem และคลังต้นทางเป็น VG `GOLDX_STORAGELOCATION_B`) / new2 / wait2 (VG `GEN_MM_006_TransferStock_SKU_Auto_Confirm`) → [4] ระบุ SKUitem (new1 → new2/wait2/new1) → [5] new2 → wait2 → [6] สร้างเอกสารโอนออก (เช็ค `F16_01_CheckStockStausByModels_TSO`, `FT_19_10_CreateGI_From_Transfer`) → active1 / wait → [7] waitstate รอโอนออก → [8] wait → wait1 / [10] ยกเลิก wait → cancel → [9] สร้างเอกสารรับเข้า active2 → active3 (`FT_19_11_CreateGR_From_Transfer_SKU`)

### 7) Reserve — จองรับ/จองเบิก

| BP | flow |
|---|---|
| GEN_MM_007_ReserveGR (RGR) | [1] สร้างใบจองรับ → new; [2] รับสินค้าจากการจอง: newFrom RGR(new) → **GR success**; [3] ปิดใบจองรับ new → success; [4] waitstate ปิดอัตโนมัติเมื่อ GR(success) |
| GEN_MM_008_ReserveGI (RGI) | [1] สร้างใบจองเบิก → **active**; [2] เบิกสินค้าจากการจอง: newFrom RGI(active) → **GI success**; [3] ปิด active → success; [4] waitstate ปิดอัตโนมัติเมื่อ GI(success) |

### 8) ตรวจนับสต็อก

| BP | เอกสาร | flow |
|---|---|---|
| GEN_MM_014_CountStock | CST (Countstockdata) | [1] สร้าง → new; [2] เช็คเงื่อนไขยืนยัน → active (เงื่อนไขไป wait เป็น `false` = auto เสมอ); [4] ยืนยัน wait → active; [6] แก้ไข (wait); [5] เริ่มนับ active → active1; [7] แก้ไขยอดนับ (active1); [8] นับเสร็จ active1 → active2 |
| GEN_MM_017_ActualCountStock | ACD (Actualstockdata) | [1] สร้าง (เมื่อ `flow_refdocno` ว่าง) → new; [2] VG `GEN_MM_017_CONFIRM_ACD`="Y" → wait ไม่ใช่ → active; [5] ยืนยัน wait → active; [7] แก้ไข (wait); [4] ปิดใบ active → success |
| AA_010_CountingStock [SIIT] | Countingstock | [1] สร้าง, [2] ยืนยันการตรวจนับ (อยู่กลุ่ม AA ของลูกค้า SIIT) |

ไม่พบ flow ที่สร้าง AJ จากผลนับ CST/ACD โดยตรงใน BP (อาจทำในหน้าจอ/predefine — ยังไม่ยืนยัน)

### 9) ปิดงวดและต้นทุน

| BP | เอกสาร | flow |
|---|---|---|
| GEN_MM_009_PeriodEnd | PED | [1] สร้าง → new; [2] auto: VG `GEN_MM_009_PeriodEnd_CONFIRM_PED`="Y" → wait ไม่ใช่ → success — ถ้า `periodend_type`==2 สร้าง GL กำไรสะสม (`Create_Gltx_RetainEarning`) และใช้ `period_lock`="Y"; [4] ยืนยัน wait → success; [5] waitstate "รอบันทึกรายการบัญชี" (EJB `GltxFacade.create/update`, `createDIPI`) |
| GEN_MM_010_StockUpdate | STU | [1] สร้าง → [2] VG `GEN_MM_010_StockUpdate_Auto_Confirm`="Y" → success ไม่ใช่ → wait; [5] แก้ไข (wait); [6] ยืนยัน wait → success |
| GEN_MM_011_MACostUpdate | MCU | แม่แบบเดียวกับ STU (VG `GEN_MM_011_MACostUpdate_Auto_Confirm`) — "ใบบันทึก Moving Average Cost" |
| GEN_MM_012_STCostUpdate | SCU | แม่แบบเดียวกับ STU (VG `GEN_MM_012_STCostUpdate_Auto_Confirm`) — "ใบบันทึก Standard Cost" |
| GEN_MM_018_PeriodicInventoryCalculate | INC | [1] สร้าง → [3] VG `GEN_MM_018_CONFIRM_INC`="Y" → wait ไม่ใช่ → active พร้อม `FT_48_06_20_CreateGltx_InventoryCalculate` (GL) + `BTNC_01_03_02_CreateGI_From_INC` (สร้าง GI); [4] ยืนยัน wait → active |
| GEN_MM_019_PerpetualCalculate | PEC | [1] สร้าง → [3] auto → active (เงื่อนไขไป wait เป็น `false`) + `FT_48_06_23_CreateGltx_PEC`; [4] ยืนยัน wait → success |

### 10) WIP — แปรรูป/ผลิต

| BP | เอกสาร | สรุป |
|---|---|---|
| GEN_MM_016_Work_In_Process | WIP | แบบง่าย: [1] สร้าง → [3] auto (VG `GEN_PMS_001_AUTO_CONFIRM_PTU` — ใช้ key ของ PMS) → success/wait → [5] ยืนยัน → success; [7] แก้ไข |
| GEN_MM_016_Work_In_Process_standard | WIP2 | Plan → โอน R/M ออก → รับ R/M เข้า → ตัด R/M → รับ F/G → ปิด WIP (ด้านล่าง) |
| GEN_MM_016_Work_In_Process_customize | WIP | เหมือน standard + เส้นทาง manual (activeM…) + รอ GR-35 |
| GEN_MM_016_Work_In_Process_standard_FG | DC | เอกสารคุมร้อย WIP แบบจ้างผลิต (สร้าง IB+AP7 ของ R/M → ตัด R/M → รับ F/G) |

**WIP2 standard (ลำดับหลัก)**
1. [1] สร้าง → new; [3] VG `GEN_MM_016_WIP_CONFIRM_PlanRM`="Y" → wait1 (ต้องยืนยัน Plan) ไม่ใช่ → wait; [4] ยืนยัน Plan → wait; [6] แก้ไข Plan
2. [5] โอน R/M ออก (wait → active1 ถ้ามี ActualIssueItem) — `FT_19_14__CreateGI_From_WIP_standard` สร้าง GI; [7] waitstate
3. [8] รับ R/M เข้า (success_gi1 → active2) — `FT_19_15__CreateGR_From_WIP_standard` สร้าง GR; [9] waitstate
4. [10] ตัด Stock R/M (success_gr1 → activeA) — `FT_19_16__CreateGI_From_WIP2_standard` (VG `GEN_MM_016_WIP_AUTO_GI34` + เช็คสภาพสต็อก); [11] waitstate
5. [12] ยืนยันตัด R/M (success_gi2 → activeAGI / activeAGIGR) — `FT_19_17__CreateGR2_From_WIP` (รับ F/G; VG `GEN_MM_016_Work_In_Process_customize_AUTO_GR35`)
6. [13] รับ F/G (activeAGI → success); [16] ปิด WIP (activeAGIGR/wait_success → success/success1) — `GEN_MM_016_WIP_CloseWIP_Manual` + **`FT_48_06_18_CreateGltx_WIP_wildfly` (GL ของ WIP)**; [15] ปิด WIP (success2 → success) + `GEN_MM_016_Work_In_Process_M_Update_ActualReceiveItem`; [14]/[17] waitstate

**WIP customize (ส่วนที่ต่าง)**: [3] เช็คสภาพสต็อก IssueItem + VG `GEN_MM_016_Work_In_Process_customize_CONFIRM_PlanRM`; [10] → activeA / **activeM** (manual) → [21] แก้ไข Actual → [19] ปิด WIP activeM → activeMGI → [20] ตัด Stock R/M → activeMGIGR → [22] waitstate; [17] รอ GR-35 (success1 → success เมื่อ GR movement `GR-35` ครบ) + GL WIP; [25] รับ FG (success_gi3 → active3) → [26] waitstate → [27] ปิด WIP (success_gr2 → success) + GL WIP; [18] แก้ไข F/G

**WIP standard_FG (DC)**: [1] สร้างเอกสารคุม → [3] สร้างใบรับ R/M (`GEN_MM_016_WIP_RM_CreateIB_AP7`; mapping `GEN_MM_CreateIB_Outsource`, `GEN_MM_CreateAP7_Outsource`) → wait → [4] waitstate → [5] ตัด R/M (`GEN_MM_016_WIP_CreateGI2_IBItem`) → [6] waitstate → [7] รับ F/G (`GEN_MM_016_WIP_CreateGR2_standard`) → [8] waitstate → [11] รับ F/G สำเร็จ (`GEN_MM_016_WIP_Update_FromGR2`) → success1

### 11) Serial และ MRP

| BP | flow |
|---|---|
| GEN_MM_015_SerialUpdate (SNU) | [1] สร้าง → [2] → wait ถ้า VG `GEN_MM_015_SNU_CONFIRM_SNU`="Y" **หรือ** serial มีอยู่แล้ว (`checkExistSerialByModels`) ไม่งั้น → success; [5] ยืนยัน wait → success (เมื่อไม่มี serial ซ้ำ); [7] แก้ไข |
| SCL_001_CREATE (SCL) | create, confirm, confirmbyuser (Serialcontrol) |
| runMRP | [1] MRP Run: สร้าง Mrprun → MRP new; [2] สร้างเอกสารตาม MRP: MRP(new) → Mrprun success — ตาราง item ของ Mrprun มี pritem, pdotem, tsritem จึงน่าจะสร้าง PR / ใบสั่งผลิต / TSR (อนุมาน) |

### 12) สายเทรด: TRADE_MM_001_GD → TRADE_MM_001_GI

**TRADE_MM_001_GD (ใบรับสินค้า ฝาก-ค้ำประกัน)**
1. [1] สร้าง (เมื่อ `flow_refdocno` ว่าง) → new
2. [2] auto: VG `TRADE_MM_001_GD_CONFIRM_1`="Y" → wait ไม่ใช่ → active1 (`GEN_MM_FTM_003_Update_Handling_Quantity_GD`); [6] ยืนยัน wait → active2; [7] แก้ไข
3. [4] อนุมัติอัตโนมัติ (active1/active2): VG `TRADE_MM_001_GI_CONFIRM_2`="Y" → active (รออนุมัติ) ไม่ใช่ → success พร้อม posting `FT_19_04_01_StockProcedurePost_GR_GI` + Company + GL `FT_48_06_17_CreateGltx_GD_wildfly`
4. [5] อนุมัติ active → success (posting ชุดเดียวกัน); [8] ไม่อนุมัติ → unapprove; [9] upload file เพิ่ม (success)

**TRADE_MM_001_GI (ใบเบิกสินค้า สายเทรด)**
1. [1] สร้างจาก GD(success) → new
2. [2] auto: VG `TRADE_MM_001_GI_CONFIRM_1` + ยกเว้น `TRADE_MM_001_GI_NOT_CONFIRM1_MOVEMENTTYPE` → wait / active1; [7] ยืนยัน wait → active2; [8] แก้ไข
3. [4] ยืนยัน active1/active2 → active (ถ้าต้องอนุมัติชั้น 2: `TRADE_MM_001_GI_CONFIRM_2`) หรือ success พร้อม `FT_48_06_02_CreateGltx_GI`, `Update_Cost_From_GR_GI_Trade`, `changestate_for_GI_success_Trade`, `Update_GD_By_GI`
4. [10] อนุมัติ active → success (+`GEN_GGW_WEBHOOK_DOCUMENT`); [11] ไม่อนุมัติ → unapprove; [5] แนบไฟล์เพิ่ม (success)

### 13) BP อื่นที่สร้าง/ใช้ GR-GI (อยู่โมดูลอื่น — อ้างถึงเท่านั้น)

| BP | โมดูล | ความเกี่ยวข้อง |
|---|---|---|
| QUICK_PC_009_GR (QGR) | PC สาย QUICK | GR แบบย่อ: `Update_Macost_from_GR`, `confirmGR`, `QGL_M_001_CreateGL` |
| QUICK_SD_006_GI (QGI) | SD สาย QUICK | GI แบบย่อ |
| GEN_GOLDX_002_TransferStock | GOLD | โอนสต็อกทองของ GoldX |
| GEN_GGW_SellStock | GOLD | ขายสต็อก (GGW) |
| CLT_001_TSR | — | DC เปล่า (ไม่มี source จาก TSR) |
| CLT_002_TSR / CLT_003_TSO | — | DC1 จาก TSR2(wait)@GEN_MM_013 / DC จาก TSO(wait)@GEN_MM_006 |

### GEN_ vs QUICK_ vs ตัวแปร _NEW / _Colleteral / _loadtest (ตามหลักฐาน)

- **_NEW / _loadtest**: post stock/ต้นทุนผ่าน Java (`PluginControllerFacade.confirmGR/confirmGI/confirmPRC`, `Update_Macost_from_GR`) และ predefine เหลือแค่ GL + อัปเดตเอกสารที่เกี่ยวข้อง — การ post อยู่ใน Java (อนุมาน จากชื่อ method; ยังไม่ได้อ่านโค้ด)
- **_Colleteral**: post ผ่าน predefine `FT_19_04_01_StockProcedurePost_GR_GI` + `StockCompanyProcedurePost` (และตัว `_Undo`) ใน XML ตรงๆ — เป็นแบบที่เห็นกลไก posting ชัดที่สุด
- **QUICK_**: (QGR/QGI) post ตอน auto ทันที แก้ไขได้ (ระบบ unpost/post ซ้ำ) — รายละเอียดดู `PC-purchasing.md` หัวข้อ QUICK
- ไม่พบ BP ตระกูล `API_MM_*`

---

## เชื่อมกับโมดูลอื่น

| ทิศทาง | จาก → ไป | กลไก |
|---|---|---|
| PC → MM | IB → GR, IB5 → GI | `GEN_PC_CREATE_GR` / `GEN_PC_CREATE_GI` (mapping `GEN_PC_Create_GR_BY_IB` (+NonStock/SKU), `GEN_PC_Create_GI_BY_IB`) |
| PC → MM | IB → PRC | `GEN_PC_CREATE_PRC`, `CLT_007_IB_TO_PRC` |
| SD → MM | OB → GI | `GEN_SD_CREATE_GI`, mapping `GEN_PC_Create_GI_BY_OB` (ดู `SD-sales.md`) |
| MM → PC/SD | GR/GI success → IB/OB/TSO/WIP | `changestate_for_GR_success` / `changestate_for_GI_success`, `Update_Cost_From_GR_GI(_NEW)` (`Update_Cost_IBMat_from_SkuItem`, `Update_Cost_OBMat_from_SkuItem`) |
| MM → SD | TSR2 → OB / OB5 | `FT_65_02_CreateOB_From_TSR`, `FT_65_02_CreateOB5_From_TSR` |
| SD → MM | OB → TSO | `FT_19_13_CreateTSO_From_Outbound` (เช่นใน API_PC_001_INB) |
| MM → AC | GR/GI/PRC/WIP/INC/PEC/PED → GL | `FT_48_06_01/02/15/18/20/23`, `Create_Gltx_RetainEarning`; กลับด้วย `GEN_AC_M_GL_Reverse` (ดู `AC-gl-tax-closing.md`) |
| MM → FI | WIP standard_FG → IB + AP7 | `GEN_MM_016_WIP_RM_CreateIB_AP7` |
| MM ↔ GOLD | GR/GI → ทองฝาก/ทองพร้อมขาย/พอร์ต GoldX | `FT_19_09_01_CreateGolddep*/Goldava*`, `GEN_GGW_M_GR/GI_UpdateCustomerTrader`, `GOLDX_TRADE_M_004_GI_Webhook_UpdatePortGoldPaid`, `GOLDX_TRADE_M_006_CreateTSO_From_IB` |
| MM → AS | (ผ่าน IB) | `FT_66_01_01_Create_Grassets_From_IB` |
| process-graph | GEN_MM_006_TransferStock → CLT_003_TSO; GEN_MM_013_MovingRequest → CLT_002_TSR; TRADE_MM_001_GD → TRADE_MM_001_GI | |

---

## ผลต่อสต็อก/บัญชี

**หลักฐานจาก predefine `FT_19_04_01_StockProcedurePost_GR_GI`** (ใช้ตรงใน _Colleteral และ TRADE_MM_001_GD): เรียก `PluginControllerFacade.doPostingProcess` 3 ขา
1. `MacostupdateFacade` (MCU) → `MacostFacade` = ต้นทุนเฉลี่ย
2. `StcostupdateFacade` (SCU) → `StcostFacade` = ต้นทุนมาตรฐาน
3. `StockupdateFacade` (STU) → `PoststockFacade` = จำนวน/มูลค่าสต็อก
- ขาต้นทุน (1–2) ทำเฉพาะเมื่อ VG `CALCULATE_COST` ไม่ว่างและไม่ใช่ "COMPANY"; ขาสต็อก (3) ทำเมื่อสถานะไม่ใช่ unsuccess
- `FT_19_04_01_StockCompanyProcedurePost_GR_GI`: Macostcompanyupdate→Macostcompany, Stcostcompanyupdate→Stcostcompany, Stockcompanyupdate→Poststockcompany — ทำเมื่อ `checkPostStockCompanyByMovementtype` ผ่าน และ `CALCULATE_COST` ว่างหรือ "COMPANY"
- ตัว Transit: Macosttransit*, Stcosttransit*, Poststocktransit
- undo: `FT_19_05_01_StockProcedurePost_Undo_GR_GI` / `StockCompanyProcedurePost_Undo_GR_GI`
- predefine อื่นในชุด: `FT_19_04_02` (Adjuststock: STU→Poststock, STCU→Poststockcompany), `FT_19_04_03` (Transferstock: STU→Poststock), `FT_19_04_04` (Pricechange: MCU→Macost, SCU→Stcost + Company) — **grep แล้วไม่พบ BP XML ใดเรียกใช้ตรง**

**การคำนวณจำนวน/มูลค่า (documentmapping `GrModel2PoststockMovementModels`)**: ต่อรายการสินค้า `quantity = handling_quantity × Stocktype.sign`, `amount = after_exchange_amount × Stocktype.sign` คีย์ที่ส่งเข้า Poststock: material, materialtype, stocktype, batchno, serialno, warehouse, movementtype, dep="01", txno/txdate/detailorderno — (ยังไม่ยืนยันว่าเส้นทาง Java ของ _NEW ใช้ mapping นี้หรือไม่)

**ต่อเอกสาร (สรุป)**

| เอกสาร | สต็อก | ต้นทุน | GL |
|---|---|---|---|
| GR | + (Poststock/Company) | Macost/Stcost; `Update_Macost_from_GR`; ส่งต้นทุนกลับไปเอกสารต้นทาง | `FT_48_06_01_CreateGltx_GR` |
| GI | − | `Update_Cost_From_GR_GI(_NEW)` | `FT_48_06_02_CreateGltx_GI(_wildfly)` |
| AJ | ± (อนุมาน — ไม่พบ predefine posting ใน BP พบแค่ `cancelAdjuststock`) | สร้าง PRC อัตโนมัติ | ผ่าน PRC (อนุมาน) |
| PRC | — | `confirmPRC` (อนุมานว่า post Macost/Stcost) | `FT_48_06_15_CreateGltx_PRC_wildfly` |
| TSO | โอนออก = GI, รับเข้า = GR (ใช้ posting ของ GR/GI) | ตาม GR/GI | ตาม GR/GI |
| RGR/RGI | ผ่าน GR/GI ที่สร้าง | — | — |
| WIP | ผ่าน GI (R/M) และ GR (F/G) | — | `FT_48_06_18_CreateGltx_WIP_wildfly` ตอนปิด WIP |
| INC | สร้าง GI (`BTNC_01_03_02_CreateGI_From_INC`) | ปิดต้นทุนวัตถุดิบ | `FT_48_06_20_CreateGltx_InventoryCalculate` |
| PEC | — | — | `FT_48_06_23_CreateGltx_PEC` |
| PED | ล็อกงวด (`period_lock`) | — | `Create_Gltx_RetainEarning` เมื่อ `periodend_type`=2 |
| STU/MCU/SCU | ปรับ Poststock/Macost/Stcost โดยตรง (mapping `*update*Model2*Movement*`) | ✓ | ไม่พบ predefine GL |
| CANCEL_GR/GI | undo posting | undo cost | `GEN_AC_M_GL_Reverse` |

- เอกสารทุกตัวที่ post GL มี `GEN_AC_M_GL_Reverse` นำหน้าในขั้นยืนยัน (ลบ/กลับ GL เดิมก่อนสร้างใหม่ เพื่อให้ยืนยันซ้ำได้ — อนุมาน)
- เกือบทุกเอกสารมี waitstate "รอบันทึกรายการบัญชี" ที่สถานะ success (ไม่พบ flow ต่อจาก waitstate นี้ใน BP เดียวกัน)

---

## รายงาน

**Transaction (A — รายการเอกสาร)**
- MM-A01-0 ใบรับสินค้าเข้าคลัง
- MM-A02-0 ใบเบิกสินค้าออกจากคลัง
- MM-A03-0 ใบขอโอนย้ายสินค้า
- MM-A04-0 ใบโอนย้ายสินค้า
- MM-A05-0 ใบปรับปรุงจำนวนสินค้า
- MM-A06-0 ใบปรับปรุงมูลค่าสินค้า
- MM-A07-0 ใบสั่งการแปรรูป
- MM-A08-0 รายงานการผลิตตามจำนวนและมูลค่า
- MM-A09-0 รายงานการผลิตตามจำนวน
- MM-A10-0 ใบสั่งการแปรรูปแสดงต้นทุน (ตรวจ Variance)
- MM-I09-0 สรุปผลการตรวจนับ STOCK

**Summary (B, C)**
- MM-B01-0 สรุปรับสินค้าเข้าคลัง
- MM-B02-0 สรุปเบิกสินค้าออกจากคลัง
- MM-B03-0 สรุปขอโอนย้ายสินค้า
- MM-B04-0 สรุปโอนย้ายสินค้า
- MM-B05-0 สรุปใบปรับปรุงจำนวนสินค้า
- MM-B06-0 สรุปใบปรับปรุงมูลค่าสินค้า
- MM-B07-0 สรุปใบสั่งการแปรรูป
- MM-C01-0 สรุปยอดรับสินค้าเข้าคลัง
- MM-C02-0 สรุปยอดเบิกสินค้าออกจากคลัง

**Analysis — สถานะ/ต้นทุนสต็อก (D–H)**
- D: MM-D01-0 Inventory Status (+new), D01-1 By Weight, D02-0 Status By Summary, D03-0 Status By Location, D04-0 Movement By Date, D05-0 Product Available, D06-0 Transaction By Warehouse
- E (ฝากขาย/consign): E01-0 Consign Status, E01-1, E02-0, E02-1, E03-0, E04-0
- F (serial): F01-0 Inventory Serial, F02-0 By location, F03-0 Consign Serial, F04-0, F05-0 Serial Movement, F06-0 ตรวจสอบ serial แยกตามคลัง
- G (ต้นทุน): G01-0 ต้นทุนสินค้าคงคลัง, G01-1 สรุปต้นทุนตามน้ำหนัก(คลัง), G01-2 ค่ากำเหน็จรอตัดจ่าย, G01-3 ต้นทุนตามกลุ่มสินค้า, G02-0 สรุปต้นทุน, G03/G04 ต้นทุนสินค้าขายฝาก, G05/G06 ต้นทุนตามคลัง, G07-0 Status Standard Cost, G08-0 Consign Status Standard Cost
- H (ตามคลัง): H01-0, H02-0 Consign, H03/H04 สินค้าคงคลัง(คลัง), H05-0 แยกตามสภาพสินค้า, H06-0 ยอดรวม stock แต่ละคลัง (check poststock), H07-0, H08-0 น้ำหนัก

**ตรวจสอบ (I, J)**
- MM-I01-0 ตรวจเอกสาร TSR-OB-TSO, I02-0 ตรวจ Stock Status ไม่ถูกต้อง, I03-0 ค้นหาราคา/ส่วนลดสินค้า, I04-0 ตรวจยอดค้างโอน, I05-0 กระทบยอดสต๊อก, I06-0 Stock Aging, I07-0 สินค้าและกลุ่มวัตถุดิบ, I08-0 ตรวจนับ stock จริง, I09-0/I09-1 ตรวจนับ STOCK (แสดง Serial)
- J (Company stock): J01 Product-finder, J02 Stock overview, J03 Inventory Tracking, J04 ต้นทุน, J05 สินค้าพร้อมใช้, J06 ต้นทุนตาม serial, J07 รายงาน serial; เมนูยังมี GOX/GW/01 และ "MM35 Product Available"

**อื่นๆ**
- รายงานรุ่นเก่า `report_erp_mm` (178 ตัว): MM12–MM120, MM201, BT17–BT22, ชุดต้นทุน AC50/51/56–59 (kuncherry), inventory_movement/status หลายแบบ
- โฟลเดอร์ `mm/` (11): recipe/ingredient, inventory_status, MK movement/transaction, material_listing, rawmat_lastprice, inbounddelivery_listing
- เฉพาะลูกค้า: TDX-MM-01..04, NGG-MM-01..03, NGG-CR-08/09, NGT-MM-01, GT34 (GD), CIE-MM-01, TTN-MM-01, MAL-MM-A01 รายงานสต็อคสินค้า (Photo)
- ฟอร์มพิมพ์ `.rxml`: gr, gi, adjuststock, pricechange, transferstock, transferstockrequest, reservestock, periodend, countingstock, stockupdate, macostupdate, stcostupdate + master (standardcost, stockstatus, stocktype, storagelocation, batchnumber, serialnumber); backend: macost/stcost/poststock movement & summary

---

## ข้อสังเกตสำหรับ ERP ใหม่ (ความเห็น ไม่ใช่ข้อเท็จจริงของระบบเดิม)

1. **Stock ledger เดียว**: ระบบเดิมแยก posting 3 มิติ (ปกติ/Company/Transit) × 3 ชนิด (stock/MA cost/ST cost) = 9 ชุดเอกสาร backend และสลับด้วย VG `CALCULATE_COST` — ระบบใหม่ควรมีตาราง stock movement ตารางเดียว (มี dimension company/transit/valuation) แล้วคำนวณยอดคงเหลือ/ต้นทุนจากตารางนั้น
2. **ทำให้ posting มองเห็นได้ใน config เดียว** — ตอนนี้บางตัว post ใน predefine XML (_Colleteral) บางตัวอยู่ใน Java (`confirmGR/GI/PRC`) และ AJ ไม่เห็น posting เลย ทำให้ไล่ยาก ควรมี posting engine กลางที่ทุกเอกสารเรียกเหมือนกัน
3. **GR/GI เป็นเอกสารกลางที่ดี** (ทุกโมดูลสร้าง GR/GI แล้วให้ MM post) ควรเก็บแนวคิดนี้ แต่ย้าย logic ของลูกค้า (GoldX/GGW webhook, ทองฝาก) ออกจากขั้นยืนยันมาตรฐานไปเป็น event subscriber
4. **Movement type เป็นตัวขับ flow** (GR-35, GI-34, TSO-01/02, TSR-02 และค่า `NOT_CONFIRM_*_MOVEMENTTYPE` แบบ string "(code)") — ควรเป็นตาราง config ที่มี flag ชัดเจน (ต้องยืนยันไหม/ต้องอนุมัติไหม/สร้างเอกสารอะไรต่อ) แทนการค้นใน string
5. **ยกเลิก GR ได้เฉพาะที่มาจาก TSO** (CANCEL_GR) — ระบบใหม่ควรมี reversal มาตรฐานของทุก movement
6. **WIP มี 4 BP ที่ซ้อนกัน** และ state มากกว่า 20 ตัว (activeAGIGR …) ควรออกแบบเป็น production order + material issue/receipt ที่แยกเอกสารชัดเจน
7. **ตรวจนับ**: มี Countingstock / Countstockdata / Actualstockdata 3 เอกสาร ไม่พบ flow ที่ปิดผลนับเป็น AJ อัตโนมัติ ควรออกแบบ count → variance → adjustment ให้ครบวง
8. **ปิดงวด**: PED + INC + PEC + MCU/SCU แยกกัน ควรรวมเป็น "period close" เดียวที่ทำครบทุกขั้นตามลำดับ

---

## ช่องว่าง/ยังไม่ยืนยัน

- **ตาราง posting จริง**: Poststock/Macost/Stcost ไม่มีตารางชื่อ `<doc><doc>` ใน DB — ยังไม่ได้หาว่าเก็บยอดคงเหลือ/ต้นทุนในตารางไหน (รายงาน MM-H06-0 `filter_check_poststock` น่าจะชี้ได้)
- STU/MCU/SCU มี 0 แถวใน UAT ขณะที่ GR มี 46 แถว — posting ไม่ได้เก็บเอกสาร update ลง DB หรือเส้นทาง _NEW post ผ่าน Java โดยไม่สร้าง STU/MCU/SCU — **ยังไม่ยืนยัน**
- เนื้อ Java ของ `PluginControllerFacade.confirmGR/confirmGI/confirmPRC/cancelAdjuststock` และ `Update_Macost_from_GR` — ยังไม่ได้อ่าน (การ post ของ _NEW/AJ/PRC เป็นการอนุมาน)
- BP ไหนเปิดใช้จริงสำหรับ GR/GI (GR_NEW vs _Colleteral vs _loadtest; GI vs GI_NEW vs GI_2LEVEL) — ยังไม่ได้เทียบกับ `wfbprolelist`/การตั้งค่า doc type
- documenttype GR/GI ระบุรหัสย่อยไว้แค่ QGR/QGI แต่ BP ใช้ชื่อเอกสาร "GR"/"GI" — การ map ชื่อนี้ยังไม่ได้ไล่
- Warehouse ไม่มีตาราง แต่ mapping GR→Poststock อ้าง `WarehouseFacade`/`warehouseCode`
- ค่าจริงของ VG (`CALCULATE_COST`, `*_CONFIRM_*`, `*_NOT_CONFIRM_*`) และตาราง `getWFBPFlowValue` (confirmTSR) — ยังไม่ได้อ่าน
- `bpbdview` มีชื่อที่ไม่มี BP XML: GEN_MM_002_GI_loadtest1, GEN_MM_006_TransferStock_Test, GEN_MM_007_OTBD205_IssueReturn, GEN_MM_008_OTBD206_IssueFree, GEN_MM_009_OTBD207_IssueOther — น่าจะเป็นของเก่า/ลูกค้า (ยังไม่ยืนยัน)
- ชื่อเอกสาร **ACD** ถูกใช้ซ้ำโดย `AD_004_Activity` (กิจกรรม CRM) ซึ่งเรียก `ActualstockdataFacade` ด้วย — ชนกับ GEN_MM_017_ActualCountStock
- Materialrequisition (MR), Reserveupdate, Mrpinit: มีเอกสาร/ตาราง แต่ไม่พบ BP
- PEC: [3] ไป active เสมอ แต่ [4] รับเฉพาะ wait → ไม่พบ flow ออกจาก active (อาจค้าง หรือปิดด้วยวิธีอื่น)
