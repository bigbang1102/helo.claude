# PC — จัดซื้อ (Purchasing)

โมดูลจัดซื้อดูแลวงจรตั้งแต่ขอซื้อจนรับสินค้า/คืนสินค้า: **PR ใบขอซื้อ → PRI (PIA–PIE) แยกอนุมัติตามกลุ่ม → PO ใบสั่งซื้อ → IB ใบรับสินค้า / IB5 ใบส่งคืนสินค้า** และมี **Contract (CO)** ไว้ปรับปรุง Source list
ตัว PC เองไม่ลงสต็อก: IB สั่งสร้าง **GR** และ IB5 สั่งสร้าง **GI** ของโมดูล MM (`modules/MM-inventory.md`) จากนั้นจึงตั้งเจ้าหนี้ AP อัตโนมัติ (โมดูล FI)
มี BP 3 สาย ได้แก่ `GEN_PC_*` (สายมาตรฐาน), `QUICK_PC_*` (สายย่อ: แก้ไขได้และ system unpost/post ซ้ำได้) และ `API_PC_*` (สร้างผ่าน API ของลูกค้า BTNC)
ที่มา: workflow XML บน UAT 233 (snapshot 2026-12-18) และไฟล์ใน `references/data/` — จำนวนแถวที่อ้างเป็นจำนวน **UAT DB red2** ไม่ใช่ production

---

## Master data

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก | rows UAT | ใช้ทำอะไร |
|---|---|---|---|---|
| Purchasegroup | PC-ข้อมูลกลุ่มการซื้อ / กลุ่มจัดซื้อ | `purchasegrouppurchasegroup` (+item materialgroup, purchaseperson, branch) | 6 | ผูกกลุ่มสินค้า + ผู้จัดซื้อ + สาขาเข้ากลุ่มจัดซื้อ |
| Purchaseperson | PC-ข้อมูลพนักงานผู้จัดซื้อ | `purchasepersonpurchaseperson` | 5 | พนักงานจัดซื้อ |
| Vendorgroup | PC-ข้อมูลกลุ่มผู้ขาย | `vendorgroupvendorgroup` | 20 | จัดกลุ่มผู้ขาย |
| Vendortype | PC-ประเภทผู้ขาย | `vendortypevendortype` | 14 | ประเภทผู้ขาย |
| Sourcelist | PC-ข้อมูลรายการผู้ขาย / แหล่งจัดซื้อ | `sourcelistsourcelist` (+materialitem) | 3 | ระบุว่าสินค้าไหนซื้อจากผู้ขายรายไหน — **ถูกอัปเดตอัตโนมัติจาก Contract** (`F_05_Update_Sourcelist_By_Contract`) |
| Prospectvendor | PC-ข้อมูลผู้ขายภายหน้า | `prospectvendorprospectvendor` (+materialitem) | 0 | ผู้ขายที่คาดว่าจะใช้ (ยังไม่เป็นคู่ค้า) |
| Marketlist | PC-ข้อมูลสินค้าซื้อประจำวัน / รายการซื้อประจำ | `marketlistmarketlist` (+materiallistitem) | 4 | รายการสินค้าซื้อประจำ |
| Marketprice | PC-ข้อมูลราคาตลาด / ราคาซื้อประจำ | `marketpricemarketprice` (+pricelistitem) | 4 | ราคาซื้อประจำ/ราคาตลาด |
| Tolerance | Tolerance | `tolerancetolerance` (+toleranceitem) | 2 | ค่าเผื่อรับเกิน/ขาดจาก PO (เช็คตอนยืนยัน IB) |
| Toleranceassign | ToleranceAssign | `toleranceassigntoleranceassign` (+employeeitem) | 1 | กำหนด tolerance ให้พนักงาน |
| Tolerancegroup | CR-ToleranceGroup | `tolerancegrouptolerancegroup` | 2 | กลุ่ม tolerance |
| Inforecord | (backend ไม่มีหน้าจอ) | ไม่มีตาราง `inforecordinforecord` ใน DB | — | ประวัติราคาซื้อต่อสินค้า/ผู้ขาย — PO post ผ่าน `GEN_PC_M_PO_003_POST2_INFORECORD` (`InforecordFacade.repost_None2Begin`) และมี documentmapping `PoModel2InforecordMovementModels`, `InbounddeliveryModel2InforecordMovementModels` |

Master กลางที่ใช้ร่วม (อธิบายเต็มใน `modules/CR-master-admin.md`): **Businesspartner** (ผู้ขาย, 30 แถว), **Material** (1,460), Materialgroup (472), Materialtype (95), Unitofmeasure/Unitconvert, Deliveryplace (สถานที่รับสินค้า), Movementtype (กำหนดประเภท PO/IB และเส้นทาง flow)

---

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย/variant | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Pr | PR001, PR001_DRAFT, QPR | ใบขอซื้อ / ใบขออนุมัติซื้อ | `prpr` (+materialitem, serialnumber, delivery, payment, pistatus, distributecostcenter, glaccount, attach) | 45 | ขอซื้อ ตั้งงบ (post budget) แล้วแยกส่งอนุมัติตามกลุ่ม |
| Pri | PIA, PIB, PIC, PID, PIE | ใบขอซื้อแยกตามกลุ่ม / ใบแยกอนุมัติ | `pripri` | 12 | สร้างอัตโนมัติจาก PR แยกตาม `approve_group` A–E ของรายการสินค้า อนุมัติตามวงเงิน |
| Pria | PIAA, PIBA, PICA, PIDA, PIEA | (ไม่มีชื่อเมนู) | `priapria` | 0 | **ไม่พบ BP** ที่ใช้ |
| Pra | — | เอกสารแนบใบขอซื้อ (PRA) | `prapra` | 0 | แนบเอกสารประกอบ PR — PR flow [9] เช็คตาราง `prapra` เทียบกับ `flow_refdocno` และมี mapping `GEN_PC_Create_PRA_BY_PR` |
| Po | PO001, QPO | ใบสั่งซื้อ | `popo` (+materialitem, serialnumber, delivery, payment, distributecostcenter, glaccount, expend, attach) | 28 | สั่งซื้อ อนุมัติตามวงเงิน แล้วแยกประเภทการซื้อ (active1–5) |
| Contract | CO | ใบสัญญา | `contractcontract` (+material, delivery, payment, tolerance, distributecostcenter, attach) | 0 | สัญญาซื้อ → อัปเดต Sourcelist (**ไม่พบ** BP ที่สร้าง PO จาก CO) |
| Rfq | — | rfq (ขอใบเสนอราคา) | `rfqrfq` | 0 | มีเอกสารและฟอร์ม `.rxml` แต่ **ไม่พบ BP** |
| Inbounddelivery | IB, IB5 | ใบรับสินค้า (IB) / ใบส่งคืนสินค้า (IB5) | `inbounddeliveryinbounddelivery` (+material, sku, serialnumber, expend, receive, payment, referencetaxinvoice, distributecostcenter, attach) | 41 | IB รับของตาม PO แล้วสั่งสร้าง GR / IB5 คืนของแล้วสั่งสร้าง GI |
| Doccontrol | DC, DC1, DC2 | ใบงานเอกสารเป็นชุด | `doccontroldoccontrol` | 5 | เอกสารคุมที่ใช้ร้อยต่อเอกสารอัตโนมัติ (CLT_*, API_PC_*) |
| Testpr | — | testpr | `testprtestpr` | 0 | ไม่พบ BP (น่าจะเป็นเอกสารทดสอบ — อนุมาน) |
| Dpo | — | — | `dpodpo` | 0 | ไม่พบ BP และไม่พบชื่อเมนู |

เอกสาร QUICK (ใช้ตารางเดียวกับเอกสารหลัก แต่ใช้รหัสย่อยต่างกัน): QPR (Pr), QPO (Po), QAP (Ap), QPTX (Purchasetaxinvoice), QPV (Pv), QWHT (Taxtx), QGR (Gr)
เอกสารปลายทางของ FI ที่เกิดจาก PC: AP/AP1/AP2/AP3/AP4/AP5/AP7 (`apap`, 41 แถว), PTX ใบกำกับภาษีซื้อ — ดู `modules/FI-ap-ar-payment.md`

**สถานะที่ใช้บ่อย** (ได้จาก destination ของ flow):
- PR: new, wait0 (รอหัวหน้า), wait1, wait2, wait, active, unapprove1, unapprove2
- PO: new, deliver, wait/wait1/wait2 (รออนุมัติ 1/2/3), active, active1–active5, successAP1/2, successIB, success, success1, unapprove — พบ suffix `P` (active1P, successAP1P …) ใน source ของ IB/IB5 แต่ไม่พบคำอธิบาย (น่าจะหมายถึง Partial — อนุมาน)
- IB: new, new1/new2/new3, wait (ติด tolerance), wait_gr, success_gr/unsuccess_gr, wait_gr2, active, active1, active2, active3
- IB5: new, new1/new2/new3, wait_gi, success_gi/unsuccess_gi, wait_gi2, active2

---

## Flow หลัก

### ภาพรวม P2P สายมาตรฐาน (GEN_)

```
PR (GEN_PC_001) ──[7] แยกตามกลุ่ม──> PIA..PIE (GEN_PC_002_1..5) ──อนุมัติครบ──> PR active
   │                                                                          │
   └───────────────────────────────[1] newFrom PR(active)──────────────────────┘
                                         ▼
                               PO (GEN_PC_003) ──[3] อนุมัติตามวงเงิน──> active ──[7] auto──> active1..5
                                         │
          ┌──────────────────────────────┼──────────────────────────────────┐
          ▼                              ▼                                  ▼
   IB (GEN_PC_005 / _Inbound)     AP/AP1/AP2/AP7 (FI)               IB5 (GEN_PC_006)
   [4]/[6] confirm → GEN_PC_CREATE_GR → GR (MM)                    [5] confirm → GEN_PC_CREATE_GI → GI (MM)
   GR สำเร็จ → IB success_gr → [8] → active1                       GI สำเร็จ → IB5 success_gi → [9] → active2
        → auto AP / PRC / IB expend / TSO(GoldX)                       → auto AP5 + ตัดยอดค้างของ PO/IB
```

### 1) GEN_PC_001 — ใบขอซื้อ (PR)

1. [1] สร้างใบขอซื้อ → `new` (สร้างพร้อม ApproveFacade)
2. [2] แก้ไข (new)
3. [3] ส่งไปอนุมัติระดับหัวหน้าแผนก: ถ้า VG `GEN_PC_001_MANAGER_APPROVE` = "Y" → `wait0` (รอหัวหน้าอนุมัติ) ไม่ใช่ → `wait1` — ตอนนี้ **post budget ของ PR** (`GEN_CO_FTM_002_POSTBG_PR`) และกำหนดผู้อนุมัติ (`GEN_PC_M_PR_005_Approve_Role`)
4. [4] หัวหน้าอนุมัติ (approvestate): Y → `wait1`, U → `unapprove1`
5. [5] ระบุราคา/vendor (wait1 — แก้แล้ว post budget ใหม่)
6. [6] waitstate แนบเอกสารอนุมัติ
7. [7] แยกส่งไปขอซื้อตามกลุ่ม → `wait2` — predefine `GEN_PC_CREATE_PRI` ตรวจ `MaterialItem.approve_group` = A/B/C/D/E แล้วสร้าง PIA..PIE เฉพาะกลุ่มที่มีรายการ
8. [8] waitstate รออนุมัติตามกลุ่ม
9. [9] เมื่ออนุมัติครบทุกกลุ่ม: PR(wait) → `active` หรือ `unapprove2` (`GEN_PC_FTM_001_UpdatePr_By_AllPi`)
10. [10] waitstate "รอสร้างใบสั่งซื้อ" (active)

> ข้อสังเกต: [7] ส่ง PR ไป `wait2` แต่ [9] และการสร้าง PIB..PIE รับจาก `PR(wait)` — ตัวที่เปลี่ยน wait2→wait น่าจะเป็น predefine `GEN_PC_Pr_update_status` ฝั่ง PRI (อนุมาน ยังไม่ได้อ่านเนื้อ predefine)

### 2) GEN_PC_002_1..5 — ใบขอซื้อแยกกลุ่ม A–E (PIA..PIE)

1. [1] สร้าง (PIB..PIE มี source `PR(wait)@GEN_PC_001` ส่วน PIA ไม่มี source จาก PR ใน XML)
2. [2] Auto ยืนยัน แยกเส้นทางตาม `netamount_after_vat` เทียบ VG `GEN_PC_002_PrItem_Amount1_<กลุ่ม>` / `Amount2_<กลุ่ม>` (พบ `_A`, `_B`) และผลเช็คงบ `F11_03_checkBudgetUseBalanceByModel`:
   - ≤ Amount1 และงบพอ → `active` (ไม่ต้องอนุมัติ)
   - Amount1–Amount2 → `wait` = เงื่อนไขแบบที่ 1 (อนุมัติชั้นเดียว)
   - > Amount2 หรืองบไม่พอ → `wait1` = เงื่อนไขแบบที่ 2 (อนุมัติ 2 ระดับ: ระดับ 1 → `wait2` → ระดับ 2)
3. อนุมัติ Y → active (PIA) / active1, active2 (PIB) หรือ U → `unapprove`; predefine `GEN_PC_Pr_update_status` / `_cancel` อัปเดตสถานะกลับไปที่ PR
4. waitstate "รออนุมัติครบทุกกลุ่ม" / แนบเอกสาร

### 3) GEN_PC_003 — ใบสั่งซื้อ (PO)

1. [1] สร้างจาก `PR(active|activeP)@GEN_PC_001` หรือสร้างเปล่า → `new` หรือ `deliver` (`GEN_PC_M_PO_001_UPDATE_AFTER_CREATE`) — mapping ตอนสร้างจาก PR: `GEN_PC_INIT_PO_BY_PR` / `GEN_PC_INITIAL_PO_FROMPR` (ตัดรายการที่ PR item status = "0" ทิ้ง)
2. [2] แก้ไข (new); [18] waitstate (deliver)
3. [3] ส่งอนุมัติ แยกตาม `netamount_after_vat` เทียบ VG `GEN_PC_003_PO_Approve_Amount1/2/3` + เช็คงบ `F11_03_checkBudgetUseBalanceByModel`:
   - ≤ Amount1 และงบพอ → `active`
   - Amount1–2 → `wait` (เงื่อนไข 1) / Amount2–3 → `wait1` (เงื่อนไข 2) / > Amount3 หรือเกินงบ → `wait2` (เงื่อนไข 3)
4. [4]/[5]/[6] อนุมัติเงื่อนไข 1/2/3: Y → `active`, U → `unapprove` (`GEN_PC_M_PO_003_DELETE_UNAPPROVE`)
5. [7] Auto ยืนยัน PO: active → active1..5 ตามค่าที่ได้จาก `CoreFunction.getWFBPFlowValue("GEN_PC_003","confirmPO", txType, "active", movementtypeCode, collection_type)` — ตอนนี้ **post budget ของ PO และ revert budget ของ PR ที่อ้างถึง** (`GEN_CO_FTM_002_POSTBG`, `GEN_CO_FTM_004_REVERT_REF_POSTBG`), post Inforecord, และ `GEN_SD_UPDATE_SO_BY_PO` (อัปเดต SO ที่ผูกกับ PO)
6. waitstate ต่อประเภท: [14] active1 = ซื้อสินค้าเชื่อ, [12] active2 = ซื้อเงินมัดจำ/ซื้อเงินสด, active3 = ซื้อบริการ, active4 = ซื้อ Consignment, active5 = ซื้อบริการชำระเงินตามสัญญา ([13]/[16]/[17]); [8] แนบเอกสารอนุมัติ
7. [10] Auto ปิดเมื่อ PO หมดอายุ (active1 → success)
8. [11] ปิดใบสั่งซื้อ (successAP1/active1–5 → success1)

### 4) GEN_PC_004 — ใบสัญญา (CO)

1. [1] สร้าง → new; [3] auto: VG `GEN_PC_004_Confirm_CO` = Y → new1 ไม่ใช่ → new2
2. [4]/[6] ยืนยัน → active1; [8] แก้ไข (active1)
3. [7] ยืนยันอีกครั้ง แยกตามวงเงิน `GEN_PC_004_CO_Approve_Amount1/2/3` → active / wait / wait1 / wait2
4. [5]/[10]/[12] อนุมัติเงื่อนไข 1/2/3 → active หรือ unapprove
5. ทุกจุดที่ยืนยัน/อนุมัติจะเรียก `F_05_Update_Sourcelist_By_Contract` (และตัว cancel ไว้ undo) เพื่ออัปเดต master **Sourcelist**

### 5) GEN_PC_005 — ใบรับสินค้า (IB) สายซื้อ

```
PO(active1/2/4, successAP1/2 [+P]) ─[1]─> IB new ─[2]─> new1 | new2   (VG GEN_PC_005_CONFIRM_IB)
new1/new3 ─[4]─┐
new2 ─────[6]──┴─> wait (ติด tolerance → [9] approve → active → [10])
                 ├─> wait_gr  (+ GEN_PC_CREATE_GR สร้าง GR)  ── GR สำเร็จ ─> success_gr ─[8]─> active1
                 │                                          └─ GR ไม่สำเร็จ ─> unsuccess_gr ─[13]─> wait_gr2
                 ├─> active1 / new3 (กลับไปแก้ [17])
[10] active ─> wait_gr / active2 (ส่งคืน — สร้าง GI) / active3
```
1. [1] สร้างจาก PO (`GEN_FI_M_changeStatePO_IB` เปลี่ยนสถานะ PO)
2. [2] auto → new1 / new2 ตาม `GEN_PC_005_CONFIRM_IB`
3. [4]/[6] ยืนยัน: เช็ค tolerance (`GEN_PC_005_Check_Tolerance` + `F03_05_checkToleranceByModels`) — predefine หลัก: `GEN_PC_CREATE_GR` (สร้าง GR ผ่าน mapping `GEN_PC_Create_GR_BY_IB` / `_(NonStock)` / `_SKU`), `GEN_PC_FM_09_01/02` (อัปเดตยอดรับใน PO), post budget (`GEN_CO_FTM_002_POSTBG` + revert ของ PO), `FT_66_01_01_Create_Grassets_From_IB` (รับสินทรัพย์)
4. [9] อนุมัติ IB ที่ติด tolerance → active / unapprove; [10] ยืนยันหลังอนุมัติ → wait_gr / active2 / active3 (มี `GEN_PC_CREATE_GI`, `createUpdateSerial_By_IB`, `GEN_PC_M_IB_Update_PTX_CN`)
5. [7]/[11] waitstate "รับสินค้าจากการซื้อ" (wait_gr) — รอ GR
6. [8] เมื่อ GR สำเร็จ (success_gr) → active1: `GEN_PC_M_autoAP_from_IB` (ตั้ง AP อัตโนมัติ), `GEN_PC_CREATE_PRC` (สร้างใบปรับมูลค่า PRC — mapping `GEN_PC_Create_PRC_BY_IB`), `GEN_PC_CREATE_IB_EXPEND`, `GOLDX_TRADE_M_006_CreateTSO_From_IB`, `GEN_GGW_WEBHOOK_DOCUMENT`
7. [13] GR ไม่สำเร็จ → wait_gr2; [12] waitstate "ส่งคืนสินค้าจากการซื้อ" (active2)

### 6) GEN_PC_005_Inbound — ใบรับสินค้า (IB) สายขาย/ฝาก

1. [1] สร้างจาก PO (active1/2/4, successAP1/2) → [2] auto → new1/new2
2. [4]/[6] ยืนยัน → wait (ติด tolerance) / active — สร้าง GR (`GEN_PC_CREATE_GR`, undo ด้วย `GEN_PC_CREATE_GR_UNDO`)
3. [9] อนุมัติ tolerance; [10] ยืนยันหลังอนุมัติ → active1
4. [7] Auto ยืนยัน (active) แยกเป็น: active1 รับสินค้าจากการขาย, active1CN ส่งคืนสินค้าจากการขาย, active2 รับสินค้าจากการซื้อฝาก, active2CN ส่งคืนสินค้าจากการซื้อฝาก, active3 ซื้อฝากสินค้า (waitstate [8],[11]–[14])

### 7) GEN_PC_006 — ใบส่งคืนสินค้า (IB5)

1. [1] สร้างจาก PO (success/successIB/successIBP/active1/active2/active1P) หรือ IB (active/active1/1P/2/3/success)
2. [4] auto → new1/new2 (`GEN_PC_M_UpdatePTX_Reserve_fromIB5` จองยอดใบกำกับภาษีซื้อ)
3. [5] ยืนยัน (เช็คสภาพสต็อก `F16_01_CheckStockStausByModels`) → wait_gi / new1 / active2 — `GEN_PC_CREATE_GI` สร้าง GI (mapping `GEN_PC_Create_GI_BY_IB` / `_(Nonstock)`)
4. [7] ขอแก้ไข → new3 → [11] แก้ไข → new; [8] ยืนยัน new2 → wait_gi
5. [6] waitstate "ส่งคืนสินค้าจากการซื้อ" (wait_gi)
6. [9] GI สำเร็จ → active2: `GEN_PC_M_autoAP5_from_IB5` (ตั้ง AP5), `F_09_01_01/02_Update_return_Outstanding_PO/IB`, `GEN_FI_IB5_Update_UsedAmount_PTX`
7. [10] GI ไม่สำเร็จ → wait_gi2

### 8) GEN_PC_Purchase4 [General] — สายรวบ PR→PO→IB ใน BP เดียว

[1] สร้าง Pr → [2] หัวหน้าอนุมัติ → wait1 / cancel → [4] ปรับราคา → [5] ส่งอนุมัติซื้อ (`GEN_PC_CREATE_PRI`) → wait → [6] รอสร้าง PO → [7] สร้าง Po จาก Pr(active) แยกวงเงินด้วย VG `GEN_PC_Purchase_Po_Approve_Amount1/2/3` → [10]/[12]/[14] อนุมัติ PO 1/2/3 (`GEN_PC_UPDATE_PR_CANCEL_PO`) → [8] สร้าง IB จาก Po(active) → IB active
ใช้ชื่อเอกสาร `Pr`/`Po` และไม่มี source ข้าม BP (`@`) — เป็นตัวรวบที่แยกจากสาย GEN_PC_001..006

### 9) PR001_DRAFT

[1] create PR001_DRAFT → new, [3] waitstate — ร่างใบขอซื้อ (PrFacade) ไม่พบ flow ต่อ

### 10) สาย QUICK_PC — เอกสารย่อ (QPR → QPO → QAP/QPTX/QPV/QGR)

ทุกตัวใช้แม่แบบ flow เดียวกัน (ยืนยันจาก QUICK_PC_001_PR และ QUICK_PC_009_GR):

| flow | ทำอะไร |
|---|---|
| [1] | สร้าง → new |
| [3] | auto new → **new1** พร้อม post ทันที (QPR: `QPR_M_001_PostBudget`; QGR: `QGL_M_001_CreateGL` + `Update_Macost_from_GR`/`confirmGR`) |
| [4] | บันทึกการแก้ไข (new1) — undo ของเดิม (`QPR_M_003_UnPostBudget`, `QGR_M_003_CostBackofficeUndo`, `QGL_M_002_CreateGL_undo`) แล้ว `QUICK_M_002_UpadateToApproveState` |
| [15]/[16] | ระบบ UnPost (→unpost) / Post ใหม่ (→post) |
| [5] | ปิดเอกสาร new1 → success |
| [6] | waitstate "ส่งอนุมัติ" |
| [7]/[8]/[9] | อนุมัติ (wait→active) / ไม่อนุมัติ (→cancel1) / ส่งคืนแก้ไข (→new1) |
| [10] | ปิด active → success |
| [11]/[12] | waitstate New Patial / Approve Patial (success) |
| [13]/[14] | ปิด new1_patial / active_patial → success |

| BP | เอกสาร | Facade | สร้างจาก |
|---|---|---|---|
| QUICK_PC_001_PR | QPR | PrFacade | (ตั้งต้น) |
| QUICK_PC_002_PO | QPO | PoFacade | QPR (new1/new1_patial/active/active_patial) — mapping `QPO_P_002_Initial_QPO_FROM_QPR`, ตัดยอด PR `QPO_P_003_Update_Outstanding_PR` |
| QUICK_PC_003_AP | QAP | ApFacade | QPO |
| QUICK_PC_004_TAXINVOICE | QPTX | PurchasetaxinvoiceFacade | QPO หรือ QAP (รวม pv_patial/pv_success) |
| QUICK_PC_006_PV | QPV | PvFacade | QPO / QAP / QPTX |
| QUICK_PC_009_GR | QGR | GrFacade | QPO (new1, new1_patial, active, active_patial, pv_patial, pv_success, success) |
| QUICK_PC_007_TAXTX | QWHT | TaxtxFacade | แม่แบบต่าง: [1] create, [3] auto, [4] waitstate "นำส่งแล้ว" (active), [5] cancel |

### 11) สาย API_PC (อุตสาหกรรม BTNC)

| BP | ลำดับ |
|---|---|
| API_PC_001_INB | [1] สร้างใบรับสินค้า API (IB) → [2] auto: VG `API_PC_001_CONFIRM_IB` → new2 หรือ active (สร้าง GR `GEN_PC_CREATE_GR` + OB `BTNC_01_01_01_Create_OB`) → [4] ยืนยันรับ (เช็ค `F19_02_CheckConfigStockUnitUpdateByModels`, แยก `internal_refdoctype`="Depart") → [5] waitstate "สร้างใบส่งสินค้า" → OB [6] auto (`API_PC_001_CONFIRM_OB`, สร้าง GI + `BTNC_01_01_02_Create_AR_Sell_In`) / [8] ยืนยัน OB (`FT_19_13_CreateTSO_From_Outbound`) → [10] waitstate "สร้างใบกำกับภาษี" |
| API_PC_002_INB2 | "สร้างใบบันทึกรายการขาย API" (IB) → [2] สร้างเอกสารคุม DC → [5] ยืนยันการขาย (IB waitapi → OB new) → [6] สร้าง AP อัตโนมัติ (`BTNC_01_02_02_Create_AP3`) → [7] ยืนยัน AP → [8] สร้าง PV (`BTNC_01_02_02_Create_new_PV2`) → [9] ยืนยัน PV |
| API_PC_002_INB2_NEW | เหมือน INB2 แต่ใช้ DC(new1) และมี waitstate ที่ DC(wait) |
| API_PC_002_INB2_2 / _2_NEW | เหมือน INB2 + [8] PV ผ่าน `Consign_Increase_Decrease_Create_PV` + [10]/[11] สร้าง/ยืนยันใบรับเงิน (`Create_RV_AP5_API_DECREASE`, DC active3/active4) |
| API_PC_002_INB5 / _NEW | ใช้ IB5: [6] สร้าง AP5 (`Create_AP5_IB5_API`) → [8] สร้างใบรับเงิน (`Create_RV_AP5_API_CLOSE_CONTRACT`) |

ที่เกี่ยวข้อง (อยู่ใน API_CAPP): `API_CAPP_VENDOR_PO_AP1_PV` / `_NEW` [BTNC] — สร้าง PO001 ผ่าน API → DC → AP → PV อัตโนมัติ

### 12) BP เอกสารคุม (CLT) ที่รับเอกสาร PC

| BP | รับจาก | หมายเหตุ |
|---|---|---|
| CLT_004_IB | IB(new1)@GEN_PC_005 / GEN_PC_005_Inbound | สร้าง DC1 คุม IB |
| CLT_007_IB_TO_PRC | IB(active1)@GEN_PC_005 | สร้าง DC คุมการทำ PRC จาก IB |
| CLT_014_IB5 | IB5(new1/new2)@GEN_PC_006 | สร้าง DC1 คุม IB5 |

### GEN_ vs QUICK_ vs API_ (ตามหลักฐาน)

- **GEN_** = สายมาตรฐาน: มีหลายขั้น อนุมัติตามวงเงินและงบ แยกกลุ่มอนุมัติ (PRI) เช็ค tolerance และรอ GR/GI จาก MM (wait_gr/wait_gi) ก่อนตั้ง AP เอง ตั้งค่าเปิด/ปิดขั้นยืนยันได้ด้วย VG `GEN_PC_00x_CONFIRM_*`
- **QUICK_** = สายย่อ: ใช้รหัสย่อย Q* บนตารางเดิม, post ทันทีตอน auto (new→new1), แก้ไขได้หลัง post เพราะระบบ unpost/post ซ้ำให้ ([15]/[16]), อนุมัติชั้นเดียว, รองรับ partial (`*_patial`), ไม่ผ่าน PRI/tolerance/wait_gr
- **API_** = ข้อมูลเข้ามาจากระบบภายนอก (BTNC): สร้าง IB/IB5/PO ผ่าน API แล้วใช้เอกสารคุม DC ร้อยต่อ AP/PV/RV อัตโนมัติ ตั้งค่าเปิด/ปิดการยืนยันด้วย VG `API_PC_001_CONFIRM_IB/OB`

---

## เชื่อมกับโมดูลอื่น

จาก `data/process-graph.md` และ source `@BP` ใน `business-processes.md`:

| จาก (PC) | ไปยัง | เอกสาร |
|---|---|---|
| GEN_PC_001 (PR) | GEN_PC_002_2..5, GEN_PC_003 | PRI, PO |
| GEN_PC_003 (PO) | GEN_FI_001_AP, _AP1 (PO active1/1P/3/3P), _AP2 (PO active2/5/successIB), _AP7 (PO active3/3P/successAP1) | ตั้งเจ้าหนี้จาก PO (มัดจำ/เงินสด/บริการ) |
| GEN_PC_003 (PO) | GEN_PC_005, GEN_PC_005_Inbound, GEN_PC_006 | IB, IB5 |
| GEN_PC_005 (IB) | GEN_FI_001_AP, _AP3, _AP4, GEN_FI_004_Purchase_TaxInvoice (PTX จาก IB active2), GEN_FI_005_AR | เจ้าหนี้/ภาษีซื้อ/ลูกหนี้ |
| GEN_PC_005 (IB) | GEN_AS_001_grassets (ASP จาก IB active1) | รับสินทรัพย์ (`modules/AS-assets.md`) |
| GEN_PC_005 (IB) | CLT_004_IB, CLT_007_IB_TO_PRC, GEN_PC_006 | เอกสารคุม, IB5 |
| GEN_PC_005_Inbound | CLT_004_IB | |
| GEN_PC_006 (IB5) | GEN_FI_001_AP5, CLT_014_IB5 | เจ้าหนี้จากการคืน |
| IB / IB5 (predefine) | MM: GR / GI | `GEN_PC_CREATE_GR`, `GEN_PC_CREATE_GI` |
| IB (predefine) | MM: PRC, GoldX: TSO | `GEN_PC_CREATE_PRC`, `GOLDX_TRADE_M_006_CreateTSO_From_IB` |
| PR / PO / IB (predefine) | CO: Budget | `GEN_CO_FTM_002_POSTBG_PR`, `GEN_CO_FTM_002_POSTBG`, `_003_CANCEL_POSTBG`, `_004_REVERT/UNREVERT_REF_POSTBG` |
| PO (predefine) | SD: SO | `GEN_SD_UPDATE_SO_BY_PO` |
| QUICK_PC_001 → 002 → 003/004/006/009; 003 → 004/006; 004 → 006 | FI/MM สาย QUICK | |
| GEN_GGW_OverdueOrder_AP7 → GEN_FI_001_AP7 (VOR1) | (ทองคำ) | ดู `modules/GOLD-gold-business.md` |

---

## ผลต่อสต็อก/บัญชี

- **สต็อก**: PR/PRI/PO/CO **ไม่ลงสต็อก** สต็อกขยับเมื่อ IB สั่งสร้าง **GR** (รับเข้า) และ IB5 สั่งสร้าง **GI** (เบิกคืน) ซึ่งไปลง posting ฝั่ง MM (ดู `MM-inventory.md`) — IB รอผล GR ผ่าน state `wait_gr → success_gr/unsuccess_gr` ส่วน GR_NEW มี predefine `changestate_for_GR_success` (ชื่อบอกว่าเป็นตัวเปลี่ยนสถานะเอกสารต้นทาง — อนุมาน)
- **งบประมาณ (CO)**: PR post งบตอนส่งอนุมัติ/แก้ราคา ([3]/[4]/[5]); PO post งบตอน [7] และ revert งบของ PR ที่อ้างถึง; IB post งบอีกครั้งตอนยืนยัน/รับสำเร็จ และ revert ของ PO — documentmapping `PrModel2PostbudgetMovementModels` (+`_revert`), `BudgetupdateModel2PostbudgetMovementModels`
- **เจ้าหนี้ (FI)**: IB ที่รับสำเร็จ → `GEN_PC_M_autoAP_from_IB`; IB5 → `GEN_PC_M_autoAP5_from_IB5`; PO ประเภทมัดจำ/บริการตั้ง AP1/AP2/AP7 ได้ตรงจาก PO (ผ่าน BP ของ FI)
- **ภาษีซื้อ**: IB5 ตัดยอดใช้ของ PTX (`GEN_FI_IB5_Update_UsedAmount_PTX`, `GEN_PC_M_UpdatePTX_Reserve_fromIB5`); IB ปรับ CN ของ PTX (`GEN_PC_M_IB_Update_PTX_CN`)
- **ต้นทุน**: IB รับสำเร็จสร้าง PRC (ปรับมูลค่าสินค้า) และ IB expend — น่าจะเพื่อปันค่าใช้จ่ายนำเข้า/ค่าขนส่งเข้าต้นทุน (อนุมาน จากชื่อและตารางลูก `expenditem`)
- **ราคาซื้อ**: PO post Inforecord (`InforecordFacade.repost_None2Begin`)
- **ยอดค้าง**: `GEN_PC_FM_09_01/02` + mapping `F_09_01_Po_Update_Receive_unit`, `F_09_02_Po_Update_RevertReceive_unit`, `F_09_03_PO_Update_Outstanding_ExpendItem`, `F_09_04_IB_Update_Return_unit` อัปเดตยอดรับ/ยอดคืนกลับไปที่ PO/IB
- **GL**: PC ไม่สร้าง GL เอง (GL เกิดที่ GR/GI/PRC ฝั่ง MM และ AP ฝั่ง FI); ยกเว้นสาย QUICK ที่ QGR สร้าง GL ทันที (`QGL_M_001_CreateGL`)

---

## รายงาน

**Transaction (รายการเอกสาร)**
- PC-A01-0 ใบขอซื้อ
- PC-A02-0 ใบสั่งซื้อ
- PC-A03-0 ใบรับสินค้า
- PC-A04-0 ใบส่งคืนสินค้า

**Summary**
- PC-B01-0 สรุปใบขอซื้อ
- PC-B02-0 สรุปใบสั่งซื้อ
- PC-B03-0 สรุปใบรับสินค้า
- PC-B04-0 สรุปใบส่งคืนสินค้า
- PC-C01-0 สรุปยอดสั่งซื้อสินค้า
- PC-C02-0 สรุปยอดรับสินค้า

**Analysis**
- PC-D01-0 ใบสั่งซื้อค้างรับ
- PC/D/02/0 `filter_inbound_listing_apc` ใบรับสินค้า (ไม่มีรหัสในชื่อเมนู)

**อื่นๆ**
- รายงานรุ่นเก่า `report_erp_pc` (19 ตัว): PC10–PC13, PC20–PC23, PC30, PC31, PC40, co_listing / co_summary
- โฟลเดอร์ `pc/` (6 ตัว): delivery_date, delivery_delay, nonetax (Form ขอเว้นอากร), pr_listing, po_listing
- ฟอร์มพิมพ์ต่อเอกสาร (`.rxml`): pr, pri, pria, pra, po, contract, rfq, inbounddelivery, pccontrol และ master (vendorgroup, vendortype, purchasegroup, purchaseperson, sourcelist, prospectvendor, marketlist, marketprice)
- เฉพาะลูกค้า: AC-M02-0 ยอดรับสินค้าข้ามเดือน (เมนูมาตรฐาน)
- Dashboard ในเมนู: "การอนุมัติใบขอซื้อ", "ยืนยันใบขอซื้อ (PR)"

---

## ข้อสังเกตสำหรับ ERP ใหม่ (ความเห็น ไม่ใช่ข้อเท็จจริงของระบบเดิม)

1. **รวม BP ซ้ำให้เหลือ BP เดียวต่อเอกสาร** — ตอนนี้ GEN_PC_005 / GEN_PC_005_Inbound / GEN_PC_Purchase4 สร้าง IB ซ้อนกัน และโฟลเดอร์ `bpbdview` ยังมีชื่อค้าง (GEN_PC_005_2, _copy, _copy_IB, GEN_PC_002_1_1, GEN_PC_001_PR_PR500, GEN_PC_Purchase) ที่ไม่มี BP XML แล้ว ควรเหลือ state machine เดียวแล้วแยกพฤติกรรมด้วย config (ประเภทการซื้อ/movement type)
2. **ตารางวงเงินอนุมัติ** — ตอนนี้ฝังในเงื่อนไข XML (Amount1/2/3 ต่อเอกสารและต่อกลุ่ม A–E) ระบบใหม่ควรมีตาราง approval matrix (เอกสาร × วงเงิน × กลุ่ม × ระดับ) และให้เช็คงบเป็นขั้นแยก
3. **กลุ่มอนุมัติ A–E ถูก hardcode เป็น 5 BP** (PIA..PIE) ควรเปลี่ยนเป็นตาราง group ที่ขยายได้ไม่จำกัด
4. **ประเภท PO (active1–5)** ถูกตัดสินด้วย `getWFBPFlowValue` (txType × movementtype × collection_type) ควรตั้งเป็น field "purchase type" ที่ชัดเจนบนหัว PO
5. **IB → GR เป็น 2 เอกสาร** และต้องรอ success/unsuccess ข้าม BP ทำให้มี state wait_gr/wait_gr2 ระบบใหม่อาจรวม "รับสินค้า" เป็นเอกสารเดียวที่ post stock ใน transaction เดียว หรือถ้าแยกต้องมี saga/compensation ที่ชัดเจน
6. **Contract ไม่ได้เป็นต้นทางของ PO** (อัปเดตแค่ Sourcelist) — ถ้าต้องการ blanket PO / release order ต้องออกแบบใหม่
7. แยก code ลูกค้า (BTNC API, GoldX/GGW webhook, GOLDX_TRADE_*) ออกจาก core flow — ตอนนี้ predefine ของลูกค้าเฉพาะอยู่ในขั้นยืนยัน IB มาตรฐาน
8. QUICK_* แสดงว่าผู้ใช้ต้องการ "แก้หลัง post ได้" — ระบบใหม่ควรมีกลไก reverse/repost มาตรฐานแทนการทำ BP แยกชุด

---

## ช่องว่าง/ยังไม่ยืนยัน

- ค่าจริงของ VG (Amount1/2/3, CONFIRM_*, MANAGER_APPROVE) และตารางที่ `getWFBPFlowValue` อ่าน — **ยังไม่ได้อ่าน** จึงไม่รู้ว่า movement type ไหนไป active1–5
- BP ไหนเปิดใช้จริงบน production (เช่น GEN_PC_005 vs GEN_PC_005_Inbound vs GEN_PC_Purchase4) — workflow XML มีทุกตัว ยังไม่ได้เทียบกับ `wfbprolelist`
- ความหมายของ suffix `P` (active1P, successAP1P, activeP) และกลไก PR wait2→wait — ยังไม่ยืนยัน
- PIA ไม่มี source จาก PR ใน XML (ต่างจาก PIB..PIE) — สร้างผ่าน predefine `GEN_PC_CREATE_PRI` เท่านั้นหรือไม่ ยังไม่ยืนยัน
- Rfq, Pria, Testpr, Dpo: มีตาราง แต่ **ไม่พบ BP**
- รายละเอียด field mapping PR→PO (`GEN_PC_INIT_PO_BY_PR` ~38KB) อ่านเฉพาะส่วนเงื่อนไขตัดรายการ ยังไม่ได้ไล่ทุก field
- เนื้อ predefine `GEN_PC_M_autoAP_from_IB`, `GEN_PC_CREATE_PRC`, `GEN_PC_CREATE_IB_EXPEND` — รู้แค่ชื่อและตำแหน่งที่ถูกเรียก
- เมนู PC ส่วนใหญ่ดูจาก role 285 (master/transaction) และ role 5 (รายงาน) — role อื่นอาจเห็นต่าง
