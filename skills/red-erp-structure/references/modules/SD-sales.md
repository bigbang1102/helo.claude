# SD — ขายและจัดจำหน่าย (Sales & Distribution)

## ภาพรวม

- โมดูลขายฝั่ง back-office มีสายหลักคือ ใบเสนอราคา → **SO ใบสั่งขาย** → **OB ใบส่งสินค้า** / **OB5 ใบรับคืนสินค้า** แล้วส่งต่อไป FI (AR, STX, RV, PV) และ MM (GI, GR, TSO)
- BP มี 3 สาย:
  - `GEN_SD_*` คือ flow มาตรฐานแบบเต็ม มีอนุมัติหลายชั้น และใช้ config ตัดสินสถานะ
  - `QUICK_SD_*` คือเอกสารชุดย่อ (QQT/QSO/QAR/QSTX/QRV/QGI) ทุกตัวใช้ state machine ชุดเดียวกัน
  - `API_SD_*` รับข้อมูลจาก POS หรือระบบภายนอก (data interface, tag `[BTNC]`) แล้วสร้างเอกสารชุดอัตโนมัติผ่าน Doccontrol (DC)
- Master ราคา/เงื่อนไข/โปรโมชั่น/สมาชิก/rebate ใช้ร่วมกับ POS ส่วนตัว POS อยู่ที่ `POS-retail.md` และธุรกิจทองอยู่ที่ `GOLD-gold-business.md`
- ที่มาข้อมูล: workflow config บน UAT 233 (ดึงเมื่อ 2026-12-18), DB red2 (rows = ค่าประมาณจาก information_schema) และ JSP ใน `red.war`

## Master data

ลูกค้า (Businesspartner), สินค้า (Material), สาขา (Branch), คลัง (Storagelocation), Movementtype และ Glprocessformat เป็น master กลาง ดูที่ `CR-master-admin.md` และ `AC-gl-tax-closing.md`

### โครงสร้างการขายและลูกค้า

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก (rows UAT) | ใช้ทำอะไร |
|---|---|---|---|
| Saleorganization | ข้อมูลกลุ่มจุดขาย | saleorganizationsaleorganization (4) | หน่วยขาย (sales org) |
| Saleorghierarchy | โครงสร้างหน่วยงานขาย | saleorghierarchysaleorghierarchy (4) | ลำดับชั้นหน่วยขาย (เมนู SalesHierachy) |
| Distributionchannel | ช่องทางจำหน่าย | distributionchanneldistributionchannel (4) | ช่องทางขาย (มีกราฟ pie.jsp "สัดส่วนยอดขายตามช่องทางจำหน่าย") |
| Division | หน่วยธุรกิจ | divisiondivision (20) | แยกสายธุรกิจหรือสายสินค้า |
| Salegroup | กลุ่มพนักงานขาย | salegroupsalegroup (8) | ทีมขาย |
| Saleperson | พนักงานขาย | salepersonsaleperson (13) | ผู้ขายที่อ้างอิงในเอกสาร |
| Outlet | จุดขาย (CR-จุดขาย) | outletoutlet (9) | จุดขายหน้าร้าน ใช้ร่วมกับ POS |
| Customergroup | ข้อมูลกลุ่มลูกค้า | customergroupcustomergroup (13) | จัดกลุ่มลูกค้าเพื่อหาราคาและสิทธิ์ |
| Customertype | ประเภทลูกค้า | customertypecustomertype (16) | ประเภทลูกค้า |
| Customershipping | สถานที่ส่งของ (ลูกค้า) | customershippingcustomershipping (4) | ที่อยู่จัดส่ง |

### ราคาและเงื่อนไข (แบบ condition technique)

| เอกสาร | ชื่อไทย | ตาราง (rows) | ใช้ทำอะไร |
|---|---|---|---|
| Conditiontype | ประเภทราคาและเงื่อนไข | conditiontypeconditiontype (11) | ชนิดราคาหรือส่วนลด |
| Conditiongroup | กลุ่มราคาและเงื่อนไข | conditiongroupconditiongroup (13) | จัดกลุ่ม condition |
| Conditionmaster | หลักเกณฑ์ราคาและเงื่อนไข | conditionmasterconditionmaster (29) | key/หลักเกณฑ์ที่ใช้ค้นราคา |
| Conditiondata | ราคาและเงื่อนไข | conditiondataconditiondata (9) | ตัวราคาจริง item ระบุคู่ค้า/สาขา/outlet/คลัง/ราคา/ส่วนลด |
| Pricingprocedure | กำหนดวิธีหาราคาและเงื่อนไข | pricingprocedurepricingprocedure (9) | ลำดับการค้นหา condition |
| Specialcondition | เงื่อนไขราคาและส่วนลด | specialconditionspecialcondition (6) | ราคาพิเศษตามประเภทสมาชิก/สมาชิก/บัตร/rebate |
| Salepricelist / Btncpricelist | SalePriceList / CR-Pricelist | (1) / (1) | ใบราคาแบบง่าย (Btnc = ลูกค้า BTNC) |
| Discountformula / Discounttype | SD-วิธีคำนวณส่วนลด / DiscountType | (1) / (1) | สูตรและชนิดส่วนลด |
| Tolerance | Tolerance | tolerancetolerance (2) | น่าจะใช้ตรวจส่วนต่างตอนยืนยัน OB (อนุมาน) |
| Salebom | Salebom | salebomsalebom (1) | ชุดสินค้าสำหรับขาย (อนุมาน) |
| Marketlist / Marketprice | รายการซื้อประจำ / ราคาซื้อประจำ | (4) / (4) | ชื่อบ่งว่าเป็นฝั่งซื้อ ดู PC |

- เมนู "CR-PricingCondition" ชี้ไปหน้า customize (`mainmenucustomize1.jsp`) ไม่ใช่หน้าเอกสาร
- หน้า `upload_importmaterial.jsp` คือ "Upload file เปลี่ยนแปลงราคา"

### โปรโมชั่น บัตร และสมาชิก

| เอกสาร | ชื่อไทย | ตาราง (rows) | ใช้ทำอะไร |
|---|---|---|---|
| Agreementtype / Agreementgroup / Agreementmaster / Agreementprocedure | ประเภท / กลุ่ม / หลักเกณฑ์ / วิธีหา โปรโมชั่นส่งเสริมการขาย | (6) / (10) / (23) / (6) | ใช้รูปแบบ condition technique เหมือนราคา แต่สำหรับโปรโมชั่น |
| Promotion | โปรโมชั่นส่งเสริมการขาย | promotionpromotion (13) | ตัวโปรโมชั่น มีตาราง item 17 ตาราง (discount, freegift, planning …) |
| Promotiontype | รูปแบบโปรโมชั่น | promotiontypepromotiontype (42) | รูปแบบการให้โปร |
| Promotioncreditcard / Salepromotion | — | (1) / (1) | โปรผูกบัตรเครดิต / โปรแบบเดิม |
| Campaign | SD-ข้อมูลCampaign | campaigncampaign (1) | แคมเปญ |
| Coupontype / Giftvoucher / Vouchertype | ประเภทคูปอง / SD-บัตรกำนัล / Vouchertype | (4) / (1) / (1) | คูปองและบัตรกำนัล ใช้ร่วม POS |
| Paymentcard / Creditcard / Creditcardtype | บัตรชำระเงิน / CreditCard / ประเภทบัตรเครดิต | (7) / (4) / (34) | วิธีรับชำระด้วยบัตร |
| Member | สมาชิก | membermember (2) | สมาชิก มี item coupon / pointearn / membertypehistory |
| Membertype | ประเภทสมาชิก | membertypemembertype (6) | ระดับสมาชิก |
| Rebate | SD-Rebate | rebaterebate (1) | กติกา rebate |

### ประมาณการยอดขาย (SOP)

Sopcenter, Sopcenterhierarchy, Sopcenterkey, Sopcenterview, Sopplan มีอย่างละ 1 แถว ใช้เป็นมิติของใบ SOP (อนุมานจากชื่อ) และมีหน้า `configSaleOperationPlan.jsp`

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Saleorder | SO | ใบสั่งขาย | saleordersaleorder | 26 (รวม QSO) | สั่งขาย, อนุมัติตามวงเงินและราคา, แยกประเภทการขาย active1–5 |
| Saleorder | QSO | ใบสั่งขาย (Quick) | ตารางเดียวกัน | – | ใบสั่งขายของสาย QUICK_SD |
| Outbounddelivery | OB | ใบส่งสินค้า | outbounddeliveryoutbounddelivery | 44 (ทุก variant) | ส่งของ/ตัดสต็อก (สร้าง GI), ตั้งหนี้ |
| Outbounddelivery | OB5 | ใบรับคืนสินค้า | ตารางเดียวกัน | – | รับคืน (สร้าง GR), ลดหนี้ AR5 |
| Outbounddelivery | OTBD205/206/207/405/406/407 | ไม่พบชื่อ | ตารางเดียวกัน | – | ไม่พบ BP ใดใช้ |
| Quotation | QT | ใบเสนอราคา | quotationquotation | 2 | มีแค่ `GEN_GGW_001_QUOTATION` (ทอง) ที่ใช้ |
| Quotationquick | QQT | สร้างเอกสาร QT | quotationquickquotationquick | 4 | ใบเสนอราคาสาย QUICK |
| Repairorder | RO | ใบสั่งซ่อมสินค้า | repairorderrepairorder | 0 | ซ่อมหลังการขาย สร้างจาก SO |
| Sop | SOP | ใบประมาณการยอดขาย | sopsop | 0 | ประมาณการยอดขาย |
| Salestaxinvoice | STX, QSTX | ใบกำกับภาษีขาย | salestaxinvoicesalestaxinvoice | 18 | อยู่ใน FI แต่เกิดจากสายขาย |
| Changesalestaxinvoice | CSTX | แก้ไขข้อมูลลูกค้าใบกำกับภาษีขาย | changesalestaxinvoice… | 3 | `GEN_FI_018_ChangeSTX` |
| Creditupdate | CDU | ใบปรับปรุงวงเงิน | creditupdatecreditupdate | 0 | `GEN_CO_005` คุมวงเงินเครดิต |
| Rebateupdate | RBU | ใบปรับปรุงคะแนนสะสม (ชื่อใน BP) | rebateupdaterebateupdate | 0 | `GEN_SD_004_RebateUpdate` |
| Rebateadjust | RBJ | – | rebateadjustrebateadjust | 0 | ไม่พบ BP |
| Memberpoint | MP | ใบสะสมแต้ม | memberpointmemberpoint | 0 | `GEN_SD_009_Memberpoint` post แต้ม |
| Memberpointupdate | MPU | MemberPointUpdate | memberpointupdate… | 0 | ไม่พบ BP แต่มี documentmapping → Postmemberpoint |
| Saleorderupdate | – | – | saleorderupdatesaleorderupdate | 0 | ไม่พบ BP (มีเฉพาะ predefineaction `SS_*` และ JSP ร้านอาหารรุ่นเก่า) |
| Onlinesaleorder | ONSO | – | onlinesaleorderonlinesaleorder | 0 | ไม่พบ BP หรือเมนู |
| Doccontrol | DC, DC1, DC2 | ใบงานเอกสารเป็นชุด | doccontroldoccontrol | 5 | ตัวคุมชุด API และ CLT: OB→AR→RV/PV |
| Gi | QGI | ใบเบิกสินค้า (Quick) | gigi | 35 | `QUICK_SD_006_GI` |
| Ar / Rv | QAR / QRV | ตั้งลูกหนี้ / รับเงิน (Quick) | arar / rvrv | – | `QUICK_SD_003_AR`, `QUICK_SD_005_RV` |

- **ตาราง item ของ SO** (11 ตาราง): materialitem, paymentitem (งวดชำระ), receiveitem (รับชำระ ณ ตอนขาย: เงินสด/บัตร/voucher), materialpackageitem, deliveryitem, promotionitem, serialnumberitem, assetitem, distributeprofitcenteritem, attachitem
- **ตาราง item ของ OB/OB5** (13 ตาราง): materialitem, promotionitem, invoiceitem, serialnumberitem, referencetaxinvoiceitem (OB5 อ้าง STX), skuitem, materialpackageitem, assetitem, collectionitem, paymentitem, returnpaymentitem, distributeprofitcenteritem, attachitem
- **ฟิลด์ที่ควรรู้ใน SO** (546 attribute):
  - header: `vat_type`, `collection_type`, `credit_term`, `duedate`, `shipment_type`, `plan_delivery_date`
  - แต้ม/โปร: `use_point`, `gain_point`, `promotion_discount_amount`
  - อ้างอิงต้นทาง: `flow_refdoctype`, `flow_refdocno`, `parent_refdoctype`, `external_refdocno`
  - item: `delivery_status`, `return_status`, `billing_status`, `deposit_status`, tolerance gain/loss, `policy_price`, `policy_discount`, ต้นทุนหลายแบบ (`ma_`, `fifo_`, `lifo_`, `st_cost_per_unit`)
- **base states ของ Saleorder** (businessdocument): new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1 ส่วนที่เหลือ flow กำหนดเพิ่ม มี constraint `postProductAvaliable-positive-only=true`

## Flow หลัก

### GEN vs QUICK vs API

| สาย | ลักษณะ (จากหลักฐานใน BP) |
|---|---|
| `GEN_SD_*` | ทำงานด้วยมือทีละขั้น อนุมานสถานะถัดไปจาก `$VG.getString(...)` (ตัวแปร global) และ `CoreFunction.getWFBPFlowValue(BP, key, txType, state, movementtypeCode, collection_type)` (ตาราง config) มีอนุมัติผ่าน `ApproveFacade.create` (roles `staff5`, `staff6`, approveKey เช่น `SO::wait`) |
| `QUICK_SD_*` | state machine เดียวกันทุกเอกสาร: `new →(auto) new1 → ส่งอนุมัติ → wait → active/cancel1/กลับ new1 → success` มี `unpost` และ `post` ("แก้ไขโดยระบบ") และ partial `new1_patial`, `active_patial`, `rv_patial`, `rv_success` ผูกกันด้วย predefineaction `QSO_M_*`, `QAR_M_*`, `QRV_M_*`, `QGI_M_*` |
| `API_SD_*` | สร้างเอกสารจาก API (`[INITIAL]`) แล้ว auto-confirm ทันที ตรวจสต็อกและ serial แล้วสร้าง Doccontrol (DC) ซึ่งไล่สร้างและยืนยัน AR และ RV (หรือ PV) เอง เวอร์ชัน `_NEW` เปลี่ยนการยืนยัน AR เป็น waitstate (รอระบบภายนอก) และใช้ DC(new1) เวอร์ชัน `dealer` เปลี่ยนชื่อขั้นเป็น "รออนุมัติ" |

### 1) ใบสั่งขาย SO — `GEN_SD_001`

```
SO(new) ─[2]แก้ไข
   └─[3]ส่งไปอนุมัติ ─┬─ ผ่านเกณฑ์ ───────────────→ SO(active)
                      └─ เกินเกณฑ์ → wait/wait1/wait2 → approvestate
                                     ─[4|5|6] Y→ active ; U→ unapprove
SO(active) ─[7]Auto ยืนยัน (getWFBPFlowValue "confirmSO") → active1..active5
   active1 ขายเชื่อ[9] | active2 ขายเงินมัดจำ/เงินสด[12] | active3 ขายบริการ[13]
   active4 ขาย Consignment[14] | active5 ขายบริการชำระเป็นงวด[17]
active1..5 (+P) ─[11]ปิดใบสั่งขาย→ success1 ;  active1 ─[10]หมดอายุ→ success
```

1. [1] สร้างจาก `[INITIAL]` จะข้ามถ้า `role_destination` เป็น `autoaction` ส่วน [2] คือแก้ไข
2. [3] ส่งอนุมัติ ตัดสินจาก `netamount_after_vat` เทียบ `$VG GEN_SD_001_SO_Approve_Amount1/2/3` ร่วมกับการตรวจราคาเทียบนโยบาย `CheckPriceActualWithPolicyByModels` (`GEN_SD_001_PERCENT_DIFFERRENCE_1/2/3`)
   - ผ่าน: ไป active
   - ไม่ผ่าน: ไป wait, wait1 หรือ wait2 และสร้างงานอนุมัติ (`SO::wait`, `SO::wait1`, `SO::wait2`)
3. [4], [5], [6] อนุมัติเงื่อนไขแบบที่ 1/2/3 จาก approvestate: Y ไป active, U ไป unapprove
4. [7] auto ยืนยันไป active1–active5 ตามค่าที่ map กับ txType, movementtype และ `collection_type` เรียก `PluginControllerFacade.changeStateParentSO`
5. waitstate ที่ใช้เป็นจุดรับต่อ: [8] เอกสารแนบการอนุมัติ, [16] รอปิดเอกสาร (active), [18] รอปิดเอกสาร2 (active1P)
6. สถานะที่ BP อื่นอ้างถึง (เปลี่ยนโดย plugin และ predefine ของ BP ปลายทาง): active1P–active5P, successAR1/2(P), active2AR, active2ARC, active3AR, active3AP, active3ARC, successOB(P), active1DL(_R), active2DL(_R), success_R
   - ความหมายโดยอนุมาน: P = ทำบางส่วน, AR = ตั้งหนี้แล้ว, DL = ส่งของแล้ว, _R = เกี่ยวกับซ่อม

**ใครรับ SO สถานะไหน** (จาก `src=...@GEN_SD_001`):

| BP ปลายทาง | สถานะ SO ที่รับ |
|---|---|
| GEN_SD_002_Outbound (OB) | active1, active2, active4, successAR1, successAR2 และ P |
| GEN_SD_002, GEN_POS_002_Outbound_UPDATE (OB) | active1, active2, active4, successAR1, successAR2 |
| GEN_FI_005_AR | active2, active2AR, active2ARC, active3, active3AR, active3AP … |
| GEN_FI_005_AR1 | active1, active1P, active3, active3P |
| GEN_FI_005_AR2 | active2(P), active5(P), successOB(P) |
| GEN_FI_005_AR7 | active3(P), successAR1(P) |
| GEN_SD_003_RepairOrder (RO) | active1DL, active1DL_R, active2DL, active2DL_R, success_R, success |
| GEN_CO_005 (CDU) | active1, active2, active3 |

### 2) ใบส่งสินค้า OB — `GEN_SD_002_Outbound` (ตัวใหม่) และ `GEN_SD_002` (ตัวเดิม)

```
SO(active1/2/4/successAR*) ─[1]→ OB(new) ─[2]auto→ new1 | new2
new1 ─[4]ยืนยัน (tolerance/outstanding/หน่วยสต็อก) → active | new1 | new3 | wait→approvestate
new2 ─[6]ยืนยัน → active | wait          approvestate ─[9]→ wait_gi | unapprove
OB(active) ─[8]Auto ยืนยัน (getWFBPFlowValue) → active1 | active2 | success1st | success2st | wait_gi
   + สร้าง GI / TSO / GIAssets / GoldpaidGPS, อัปเดตยอดค้างส่ง SO, auto AR
success_gi ─[15]→ active1      unsuccess_gi ─[16]→ wait_gi2
```

1. [1] สร้างจาก SO (รวมสถานะ P) ด้วย predefine `GEN_SD_OB_AfterCreate` และ `GEN_FI_M_changeStateSO_OB`
2. [2] ตัดสินด้วย `$VG GEN_SD_002_CONFIRM_OB` หรือ autoaction ร่วมกับ `F16_01_CheckStockStausByModels` ไป new1 หรือ new2 เรียก `Update_RefOrderKey_Serialnumber` และอ่าน `GEN_SD_002_OUTBOUND_AUTO_TSR`
3. [4] และ [6] ตรวจ `F03_05_checkToleranceByModels` (`GEN_SD_002_Check_Tolerance`), `F16_01_CheckOutstandingByModels` และ `F19_02_CheckConfigStockUnitUpdateByModels`
   - ติด tolerance: ไป wait และสร้างงานอนุมัติ `OB::wait`
   - [9] อนุมัติ: ไป wait_gi หรือ unapprove
4. [8] auto confirm ไป active1, active2, success1st, success2st หรือ wait_gi เรียก `changeStateParentOB` และ predefine ต่อไปนี้:
   - `FT_19_06_CreateGI_From_Outbound`: สร้าง GI
   - `FT_19_13_CreateTSO_From_Outbound`: สร้างใบโอน
   - `FT_66_02_01_Create_Giassets_From_OB`: ขายสินทรัพย์
   - `FT_19_09_01_OB_CreateGoldpaidGPSProcess`: ทอง
   - `F_SD_10_01_Outstanding_SO`: อัปเดต SO
   - `GEN_SD_M_autoAR_by_OB`: สร้าง AR อัตโนมัติ
5. waitstate ที่ใช้เป็นจุดรับต่อ:
   - [10] ยืนยันหลังอนุมัติ Tolerance (wait_gi)
   - [11] ส่งสินค้าจากการขาย (wait_gi)
   - [12] ส่งสินค้าจากการขายฝาก (active1)
   - [13] ขายสินค้าฝาก (active2)
   - [7] settle บางส่วน (success1st)
   - [14] เบิกสินค้าเพื่อขาย (success2st)
6. [15] success_gi ไป active1 (movement OB-04 เป็นกรณีพิเศษ) ใช้ `GEN_SD_002_ChangeState_success` ส่วน [16] unsuccess_gi ไป wait_gi2 ทั้งสองเป็นผลจากการ post GI (อนุมาน)
7. [5] และ [18] คือแก้ไข new1 และ new3

**`GEN_SD_002` (ตัวเดิม)**:
- [1] สร้างจาก SO, [2] `CONFIRM_OB` ไป new1 หรือ new2
- [4] และ [6] ไป active1, active2 หรือ wait (อนุมัติ `OB::wait`) และสร้าง GI หรือ GR ผ่าน `GEN_SD_CREATE_GI` / `GEN_SD_CREATE_GR`
- [9] อนุมัติ tolerance, [10] ยืนยันหลังอนุมัติ, [11] ส่งสินค้าจากการขาย (active1), [12] รับคืนสินค้าจากการขาย (active2)
- AR ที่รับต่อจากตัวนี้คือ `GEN_FI_005_AR4_copy` และ `GEN_FI_005_AR`

OB ยังเกิดจากทางอื่นได้อีก:
- MM: `GEN_MM_013_MovingRequest` ใช้ predefine `FT_65_02_CreateOB_From_TSR` และ `FT_65_02_CreateOB5_From_TSR`
- POS: `GEN_POS_002_Outbound`, `POS_002_Outbound` (ดู POS-retail.md)
- API: `API_SD_*`

### 3) ใบรับคืน OB5 — `GEN_SD_006`

```
OB5(new) ─[4]auto→ new1 | new2
new1 ─[5]ยืนยัน→ active2 ; ─[7]ขอแก้ไข→ new3 ─[12]แก้→ new ; ─[3]ดึงใบกำกับอ้างอิงใหม่→ new
new2/active2 ─[6]Auto ยืนยันคืน→ active1CN | active2CN | wait_gr   (+สร้าง GR, ต้นทุนคืน, AR5)
success_gr ─[13]→ active1CN      unsuccess_gr ─[14]→ wait_gr2
```

1. [1] สร้างจาก `[INITIAL]` เท่านั้น ไม่มี src จาก OB แต่มีฟิลด์ `flow_refdoctype` ซึ่งเป็น POSOB5 หรือ TSR2 ได้
2. [4] ตัดสินด้วย movement OB-10 หรือ `$VG GEN_SD_006_CONFIRM` + `check_condition_for_ob5` เมื่อต้นทางไม่ใช่ TSR2 ไป new1 หรือ new2 กรณี POSOB5 มีเงื่อนไขแยก
3. [6] เรียก `changeStateParentOB5` และ predefine:
   - `GEN_SD_P_UpdateCost_OB5`: ต้นทุนคืน
   - `FT_19_07_CreateGR_From_Outbound`: สร้าง GR
   - `FT_19_13_CreateTSO_From_Outbound`
   - `GEN_SD_M_autoAR5_by_OB5`: ลดหนี้
   - `F_11_02_01_Update_return_Outstanding_SO`
4. [3] ใช้ `GEN_SD_006_GroupMaterial_forOB5` และ `GEN_SD_006_Update_getCN_newSTX` ผูก OB5 กับ STX ใหม่ (item referencetaxinvoiceitem)
5. waitstate: [9] รับคืนสินค้าจากการขาย (wait_gr), [10] และ [11] รับคืนจากการฝากสินค้า (active2CN)
6. AR5 (`GEN_FI_005_AR5`) รับ OB5 สถานะ active2, active2P, active1CN และ active2CN

### 4) สาย QUICK — `QUICK_SD_001` … `006`

```
QQT ─→ QSO ─┬─→ QAR ─┬─→ QSTX ─→ QRV
            │        └────────────→ QRV
            ├─→ QSTX, QRV (ข้าม QAR ได้)
            └─→ QGI (เบิกของ)
```

| BP | เอกสาร | รับจาก | predefine สำคัญ (ตอน confirm [3], [15], [16]) |
|---|---|---|---|
| QUICK_SD_001_QUOTATION_NEW | QQT ใบเสนอราคา | `[INITIAL]` | – |
| QUICK_SD_002_SALEORDER | QSO ใบสั่งขาย | QQT new1, active, *_patial | `QSO_M_002_UpdateQT`, `QSO_M_003_setTolerance`, `QSO_M_004_isSettlement`, `QSO_M_005_deliveryStatus`; ยกเลิกใช้ `QSO_M_006_revertQT`, `QSO_M_007_changeStateToCancel` |
| QUICK_SD_003_AR | QAR ตั้งลูกหนี้ | QSO | `QAR_M_001_UpdateSO` / `QAR_M_003_RevertSO` |
| QUICK_SD_004_STX | QSTX ใบกำกับภาษีขาย | QSO, QAR (รวม rv_patial, rv_success) | `QAR_M_001_UpdateSO`, `QSTX_M_002_ChangeSTXToCancel`, `QSTX_M_003_RevertSO` |
| QUICK_SD_005_RV | QRV ใบรับเงิน | QSO, QAR, QSTX | `QRV_M_001_updateAR`, `QRV_M_002_updateSTX` (+revert) |
| QUICK_SD_006_GI | QGI ใบเบิกสินค้า | QSO | `QGI_M_001_UpdateMacostPerUnit`, `QGI_M_002_CostBackoffice` (+undo) |

ขั้นตอนเหมือนกันทุกตัว:
1. [1] สร้าง แล้ว [3] auto ไป new1
2. [4] แก้ไข, [5] ปิด (success)
3. แก้ไขโดยระบบ: [15] ไป unpost, [16] ไป post
4. ส่งอนุมัติ (waitstate) ไป wait แล้วอนุมัติ (active), ไม่อนุมัติ (cancel1) หรือส่งคืนแก้ไข (new1)
5. ปิด (success) และ waitstate "New Patial" / "Approve Patial"

ข้อสังเกต: QUICK_SD_002 ใช้ป้าย "อนุมัติใบสั่งซื้อ / ปิดใบสั่งซื้อ" ซึ่งน่าจะ copy มาจากสายจัดซื้อ

### 5) สาย API (data interface จาก POS หรือระบบภายนอก)

```
POS/ภายนอก ─API→ OB/OB5/SO/GI (สร้าง+auto confirm, ตรวจสต็อก+serial)
     └→ DC (Doccontrol) ─[6]สร้าง AR ─[7]ยืนยัน AR ─[8]สร้าง RV/PV ─[9]ยืนยัน → DC(success)
```

| BP | เอกสาร | สรุป flow |
|---|---|---|
| API_SD_001_SOP | SOP | [1] สร้าง → [2] auto → active |
| API_SD_002_SaleOrder | SO → IB → OB | [2] → active/activeAPI (`$VG API_SD_002_CONFIRM_SO/IB/OB`), [4] → success; [5] สร้าง IB อัตโนมัติ (`BTNC_01_03_01_Create_IB`), [6]/[7] ยืนยัน IB (GR via `GEN_PC_Create_GR_BY_IB`), [8] สร้าง OB (`BTNC_01_03_02_Create_OB_From_SO`), [9]/[10] ยืนยัน OB (+`FT_19_13_CreateTSO_From_Outbound`) — ขายแบบรับเข้าแล้วส่งต่อทันที (อนุมาน) |
| API_SD_002_SaleOrder_Deposit / _NEW / _dealer / _dealer_NEW | SO (movement SO-10, SO-17) → DC → AR1 → RV | [1] → new/new1, [10] ส่ง datainterface → new2, [2] สร้าง DC → active/waitapi, [5] ยืนยันจาก API; DC [6] `Create_AR1_BY_SO_API` [7] ยืนยัน AR1 (`confirmAR1`) [8] `Create_new_RV_By_AR1_API` หรือ dealer `Create_RV_From_AR_API_Dealer` [9] |
| API_SD_003_OUB | OB → RV | [2] → wait + `FT_19_06_CreateGI_From_Outbound` (ตัด stock), [4] → active สร้าง AR3 (`BTNC_01_02_02_Create_AR3`) และ `RvFacade.create` |
| API_SD_003_OUB2 / _NEW, API_SD_003_OUB_Deposit / _NEW / _dealer / _dealer_NEW | OB → DC → AR3 → RV | [2] ตรวจสต็อก+serial แล้วสร้าง DC (ผ่าน → new1, ไม่ผ่าน → waitapi; [5] ยืนยันจาก API → new); ตรวจ `flow_refdoctype=POSOB`; DC [6] สร้าง AR3 (`BTNC_01_02_02_Create_AR3_02` / `DC_01_02_02_Create_AR3_02`) + `updatePOSOB_Stockstatus`; [7] ยืนยัน AR3 ตาม `getWFBPFlowValue("GEN_FI_005_AR3","confirmAR3",…)` และเช็คว่ามี STX; [8] สร้าง RV (`BTNC_01_02_02_Create_new_RV_02[_dealer]`) [9] ยืนยัน; OB-04/OB-11 มีทางแยก |
| API_SD_004_OUB_Return | OB5 | [2] → active/wait, [4] ยืนยัน, [5] แก้ไข (dest เขียนเป็น `OB(wait)` แทน OB5 — น่าจะพิมพ์ผิด), [6] waitstate รอสร้าง AR |
| API_SD_005_OUB_SELLIN | OB → STX | [2] → wait, [4] สร้าง AR Sell-In (`BTNC_01_01_02_Create_AR_Sell_In`) + STX อัตโนมัติ (`createDIPI`), [6] waitstate |
| API_SD_006_OB5 / _NEW | OB5 → DC → AR5 → PV | ตรวจ POS-OB-07; DC [6] `BTNC_01_02_02_Create_AR5` / `GEN_DC_01_02_02_Create_AR5` [7] ยืนยัน [8] `BTNC_01_02_02_Create_new_PV` (คืนเงิน) [9] |
| API_SD_007_Forfeit / _NEW | GI → DC → GR | ริบของขายฝาก (`flow_refdoctype=POSIB5`) — ทอง ดู GOLD; [5] `Create_GR_FORFEIT_API` |

### 6) BP ขายอื่นๆ

| BP | เอกสาร | Flow |
|---|---|---|
| GEN_SD_003_RepairOrder | RO ใบสั่งซ่อมสินค้า | [1] จาก SO (active1DL, active2DL, success …) → new; [2] ยืนยันใช้ `$VG GEN_SD_005_RebateUpdate_Auto_Confirm` (ชื่อตัวแปรของ rebate — น่าจะ copy ผิด) → success หรือ wait (อนุมัติ `RO::wait`); [4] อนุมัติ → success/cancel; [5] แก้ไข |
| GEN_SD_004_RebateUpdate | RBU ใบปรับปรุงคะแนนสะสม | [2] `GEN_SD_005_RebateUpdate_Auto_Confirm` → success หรือ wait; [5] แก้ไข; [6] ยืนยัน |
| GEN_SD_005_SaleOperationPlan | SOP ใบประมาณการยอดขาย | [2] `GEN_SD_005_SaleOperationPlan_CONFIRM_SOP` → success หรือ wait; [3] ยืนยัน; [5] waitstate รอบันทึกรายการบัญชี |
| GEN_SD_009_Memberpoint | MP ใบสะสมแต้ม | [2] `GEN_SD_009_Memberpoint_CONFIRM_GR` → success หรือ wait (+`FT_19_08_01_MemberpointProcedurePost`); [5] ยืนยัน (ตรวจ `checkSerial_post`, `validateConfirmTransfer`); [7] แก้ไข |
| GEN_SD_007_Dayend, GEN_SD_008_POSDayend | DE / PDE ปิดสิ้นวัน | อยู่กลุ่ม GEN_SD แต่เป็นงานหน้าร้าน — ดู `POS-retail.md` |
| GEN_CO_005 | CDU ใบปรับปรุงวงเงิน | รับจาก SO(active1/2/3)@GEN_SD_001, OB(active1)@GEN_SD_002, AR, RV — `CreditupdateFacade` |
| GEN_GGW_001_QUOTATION | QT ใบเสนอราคา | [1] สร้าง, [2] auto → wait, [4] แก้ไข, [5] อนุมัติ, [6] ยกเลิก — BP กลุ่มทอง ดู GOLD |

## เชื่อมกับโมดูลอื่น

| จาก | ไป | ผ่าน |
|---|---|---|
| SO (GEN_SD_001) | AR, AR1, AR2, AR7 (FI) | GEN_FI_005_AR*, predefine `GEN_FI_M_STATUS2_SO_AR1/AR7`, `GEN_PC_M_Update_SO_From_AR1/AR2/AR7` อัปเดตสถานะ SO กลับ |
| SO | CDU (CO วงเงิน) | GEN_CO_005 |
| SO | RO, OB | GEN_SD_003_RepairOrder, GEN_SD_002*, GEN_POS_002_Outbound_UPDATE |
| OB (GEN_SD_002_Outbound) | AR3, AR4 (FI) / CLT_005_OB, CLT_012_OB_TO_AR4_CREATE | process-graph |
| OB (GEN_SD_002) | AR, AR4_copy, CDU | process-graph |
| OB | GI, TSO, GIAssets (MM/AS) | predefine FT_19_06 / FT_19_13 / FT_66_02_01 |
| OB5 (GEN_SD_006) | AR5, CLT_010_OB5, CLT_011_OB5_TO_AR5_CREATE | process-graph |
| OB5 | GR, TSO (MM) | predefine FT_19_07 / FT_19_13 |
| AR4 / AR5 | STX ใบกำกับภาษีขาย (GEN_FI_008_Sales_TaxInvoice) → OTX (GEN_AC_002), CLR ใบวางบิล (GEN_FI_007_CLR), CSTX (GEN_FI_018_ChangeSTX), CANCEL_STX, CLT_013_STX_PRINT | FI/AC |
| AR* | RV ใบเสร็จ (GEN_FI_006_RV) / AR1, AR5 → PV คืนเงิน | FI |
| TSR (MM GEN_MM_013_MovingRequest) | OB / OB5 | `FT_65_02_CreateOB_From_TSR`, `FT_65_02_CreateOB5_From_TSR` |
| POS (POSOB, POSOB5, POSIB5) | OB, OB5, GI (API_SD_003/006/007) | data interface |
| QSO | QAR, QSTX, QRV, QGI | QUICK_SD_002 → 003/004/005/006 |

## ผลต่อสต็อก/บัญชี

ข้อมูลข้างล่างมาจาก BP, predefineaction และ documentmapping SD BP ไม่ได้เรียก Postgltx หรือ Poststock โดยตรง

- **สต็อกออก** (OB): GEN_SD_002_Outbound [8]/[9] และ API_SD_003_OUB [2] สร้าง **GI** ผ่าน `FT_19_06_CreateGI_From_Outbound` (`GiFacade.create` + `createDIPI` เปิด flow GI) ส่วน GEN_SD_002 [4]/[6] ใช้ `GEN_SD_CREATE_GI` แล้ว GI ลงสต็อกตาม `documentmapping/GiModel2PoststockMovementModels` (ดู MM)
- **สต็อกเข้าคืน** (OB5): GEN_SD_006 [6] สร้าง **GR** (`FT_19_07_CreateGR_From_Outbound`) ตาม `GrModel2PoststockMovementModels` และปรับต้นทุนคืนด้วย `GEN_SD_P_UpdateCost_OB5`
- **โอนคลัง**: `FT_19_13_CreateTSO_From_Outbound` สร้าง TSO จาก OB, OB5 และ API_SD_002 ใช้กับสินค้าฝากหรือ consignment (อนุมาน)
- **ขายสินทรัพย์**: `FT_66_02_01_Create_Giassets_From_OB` (ดู AS)
- **ตรวจสต็อกก่อนส่ง**: `F16_01_CheckStockStausByModels` ใน GEN_SD_002_Outbound และ API_SD_003* มีรายงาน SD-D02-0 "ตรวจ Stock OB ไม่เพียงพอ" และ SD-C03-0 "ยอดขายไม่มี stock" (ระบบยอมให้ขายโดยไม่มีสต็อกได้บางกรณี — อนุมาน)
- **ลูกหนี้**: `GEN_SD_M_autoAR_by_OB` และ `GEN_SD_M_autoAR5_by_OB5` (`ArFacade.create`) ตั้งหนี้หรือลดหนี้อัตโนมัติ ส่วน API ใช้ DC สร้าง AR1/AR3/AR5 แล้ว RV/PV
- **GL**: มาจาก AR, STX, RV, GI และ GR ที่ถูกสร้างต่อ ตามรูปแบบใน Glprocessformat (อนุมาน ดู AC และ FI)
- **ยอดค้างส่ง SO**: `F_SD_10_01_Outstanding_SO` (`SaleorderFacade.update` + `changeStateWFDIList`) และฝั่งคืน `F_11_02_01_Update_return_Outstanding_SO`
- **แต้ม/rebate**: GEN_SD_009 ใช้ `FT_19_08_01_MemberpointProcedurePost` ซึ่งเรียก `PluginControllerFacade.doPostingProcess` นอกจากนี้มี documentmapping `RebateupdateModel2PostrebateMovementModels` และ `MemberpointupdateModel2PostmemberpointMovementModels` (backend `Postrebate` / `Postmemberpoint`)
- **วงเงิน**: GEN_CO_005 (CDU) และ predefine `GEN_SD_M_LIMIT_SaleOrder` / `GEN_SD_M_LIMIT_OutboundDelivery` (`LimitupdateFacade`, `BusinesspartnerFacade.update`) ซึ่งไม่พบ BP ที่อ้างถึงใน businessprocess ทั้ง 340 ไฟล์
- **Quick**: `QGI_M_002_CostBackoffice` และ `QGI_M_001_UpdateMacostPerUnit` ปรับต้นทุนตอนเบิก QGI

## รายงาน

**รายงานมาตรฐาน `reportdefault/SD` (13 ตัว)**

| กลุ่ม | รหัส ชื่อ |
|---|---|
| A รายการ | SD-A01-0 ใบสั่งขาย, SD-A02-0 ใบส่งสินค้า, SD-A03-0 ใบรับคืนสินค้า, SD-A04-0 ใบนำเข้าประมาณการ |
| B สรุปเอกสาร | SD-B01-0 สรุปใบสั่งขาย, SD-B02-0 สรุปใบส่งสินค้า, SD-B03-0 สรุปใบรับคืนสินค้า |
| C สรุปยอด | SD-C01-0 สรุปยอดสั่งขายสินค้า, SD-C02-0 สรุปยอดส่งสินค้า, SD-C03-0 สรุปยอดขายไม่มี stock |
| D ตรวจสอบ | SD-D01-0 ใบสั่งขายค้างส่ง, SD-D02-0 ตรวจ Stock OB ไม่เพียงพอ, SD-D03-0 ตรวจ OB5 เทียบ STX |

**`report_erp_sd` (43 path)**

| กลุ่ม | รายงาน |
|---|---|
| SO และประมาณการ | SD10 ใบสั่งขาย, SD13 ใบนำเข้าประมาณการ, SD20 สรุปใบสั่งขาย, SD30 สรุปยอดสั่งขายสินค้า, SD40 / SD40-1 ใบสั่งขายค้างส่ง |
| OB และ OB5 | SD12 / SD54 ใบรับคืนสินค้า, SD21 สรุปใบส่งสินค้า, SD22 สรุปใบรับคืน, SD31 สรุปยอดส่งสินค้า, SD32 ยอดขายไม่มี stock, SD53 / ASD11 ใบส่งสินค้า |
| ราคาและอื่นๆ | SD14 รายงานราคาขายสินค้า, SD51 Sale Report, SD52 Inventory Report |
| ต้นทุนขาย | AC52 รายการต้นทุน OB, AC53 / AC53-1 สรุปต้นทุน OB, AC54 รายการต้นทุน OB5, AC55 / AC55-1 สรุปต้นทุน OB5 |
| BTNC | BT26 ยอดขาย SellOut, BT28 STM Summary |
| อยู่ใน path นี้แต่เป็นงาน POS | POS10–POS23 (ดู POS-retail.md), POSG10 (ทอง) |

**อื่นๆ**
- **พิมพ์รายเอกสาร (rxml)**: saleorder, outbounddelivery, quotation, repairorder, sop, salestaxinvoice, creditupdate, rebateupdate, postrebate (movement/summary), master เช่น conditiondata/group/master/type, pricingprocedure, specialcondition, promotion, campaign, member, customergroup/type, salegroup, saleorganization, saleperson, outlet และ `report_sop` PC50 SOP ค้างรับ
- **ตรวจชุดเอกสาร**: DC-A01..A05 (DC-A04 ตรวจราคาและส่วนลด OB/OB5), WE-A01 ตรวจสอบ OB นำเข้า
- **Excel ใบกำกับ**: `excel_salestaxinvoice` BT11 / ACE11 / AR309
- **เฉพาะลูกค้า**: CRMG23 ใบเสนอราคา, TDX-CR-04 template SO/AR, TTN11–TTN15 (จองรถ/ใบเสนอราคา/ยอดจำหน่ายรถ)
- **กราฟ**: `pie.jsp` สัดส่วนยอดขายตามช่องทาง, `donut.jsp` ตามหน่วยขาย, `line.jsp` Days Sales Inventory
- **quirk**: เมนู "ราคาขายสินค้า" ชี้ไป `SD/D/01/0/filter_so_outstanding_detail.jsp` ซึ่งเป็น path เดียวกับใบสั่งขายค้างส่ง (ลิงก์ผิด)

## ข้อสังเกตสำหรับ ERP ใหม่ (ความเห็น ไม่ใช่ข้อเท็จจริงจากระบบเดิม)

1. **รวม flow OB ให้เหลือตัวเดียว**: ตอนนี้มี GEN_SD_002, GEN_SD_002_Outbound, GEN_POS_002_Outbound(_UPDATE), POS_002_Outbound(_UPDATE) และ API_SD_003 อีก 7 แบบ ควรมี OB lifecycle เดียว แล้วให้ "ช่องทาง" (manual/POS/API) เป็น attribute หรือ policy แทนการ copy BP
2. **แยก "ประเภทการขาย" ออกจากสถานะ**: active1–5 ใช้สถานะแทนประเภท (ขายเชื่อ/มัดจำ/บริการ/consignment/งวด) และมี P, AR, DL, _R ต่อท้ายจนสถานะระเบิด ควรเก็บประเภทการขายเป็นฟิลด์ และเก็บความคืบหน้า (ส่งแล้ว/วางบิลแล้ว/รับเงินแล้ว %) เป็น quantity tracking ต่อ item ซึ่ง item ของ SO มี `delivery_status`, `billing_status`, `deposit_status` อยู่แล้ว
3. **ย้าย config ที่ซ่อนใน `$VG` และ `getWFBPFlowValue` มาเป็นตารางนโยบายที่มีหน้าจอ** (เกณฑ์อนุมัติตามยอด, % เบี่ยงราคา, tolerance, auto confirm) และให้มี audit
4. **Pricing และโปรโมชั่น**: ระบบเดิมมี condition technique สองชุดคู่ขนาน (Condition* และ Agreement*) และโปรแบบเก่า (Salepromotion, Salepricelist, Btncpricelist) ควรเหลือ pricing engine เดียวที่ราคา ส่วนลด และโปรใช้โครงเดียวกัน
5. **QUICK_SD ซ้ำซ้อนกับ GEN_SD**: ถ้าต้องการโหมด "ง่าย" ให้ทำเป็นโปรไฟล์การตั้งค่าของ flow เดียว (ข้ามขั้นอนุมัติ, สร้างเอกสารต่อเนื่องอัตโนมัติ) ไม่ใช่ชุดเอกสารแยก (QSO, QAR, QSTX ใช้ตารางเดียวกับตัวเต็มอยู่แล้ว)
6. **Doccontrol (DC) คือ orchestrator** ของงาน OB→AR→RV อัตโนมัติ ระบบใหม่ควรทำเป็น saga หรือ job ที่เห็นสถานะต่อขั้นและ retry ได้ แทนการใช้เอกสาร DC ที่มีสถานะ new/wait/active1/active2
7. **ตัดของที่ไม่ใช้**: ONSO, RBJ, MPU, OTBD*, Saleorderupdate, Quotation (QT ใช้เฉพาะทอง) ไม่มีแถวหรือไม่มี BP ควรยืนยันกับผู้ใช้ก่อนย้าย
8. **ทุก flow อนุมัติใช้ role `staff5`/`staff6` แบบ hardcode** ระบบใหม่ควรมี approval matrix ตามองค์กร/วงเงิน

## ช่องว่าง/ยังไม่ยืนยัน

- ไม่ได้อ่านค่าจริงของ `$VG` (เช่น `GEN_SD_001_SO_Approve_Amount*`, `GEN_SD_002_CONFIRM_OB`) และตาราง config ของ `getWFBPFlowValue` จึงไม่รู้ว่า movement type ไหนไป active1–5, active1/2 หรือ success1st/2st
- ตรรกะ posting จริง (ลง GL/สต็อกตอนไหน, บัญชีอะไร) อยู่ใน Facade/EJB และ Glprocessformat ไม่เห็นใน BP XML (ระดับความมั่นใจ: กลาง)
- ความหมายของสถานะต่อท้าย (P, AR, ARC, AP, DL, _R, 1st/2st) และ variant OTBD205–407, POSOBIV/IVS อนุมานจากชื่อเท่านั้น
- เอกสารที่ไม่มีข้อมูลใน UAT (0 แถว): RO, SOP, CDU, RBU, RBJ, MP, MPU, ONSO, Saleorderupdate จึงยังไม่เคยเห็น flow เหล่านี้ทำงานจริง
- QT (Quotation) มี BP เดียวคือ GEN_GGW_001_QUOTATION (ทอง) ส่วนสายขายทั่วไปใช้ QQT
- quirk ที่พบ:
  - RepairOrder ใช้ตัวแปร `GEN_SD_005_RebateUpdate_Auto_Confirm`
  - API_SD_004 [5] dest เป็น `OB(wait)`
  - QUICK_SD_002 ใช้ป้าย "ใบสั่งซื้อ"
  - เมนู "ราคาขายสินค้า" ลิงก์ผิด
- predefine `GEN_SD_M_LIMIT_*` และ `SS_*` (Saleorderupdate→Pdo, Posrv) ไม่พบ BP เรียกใช้ ซึ่งอาจเป็นโค้ดค้าง
- BP ไหนของ API_SD ถูกใช้จริงกำหนดใน DB (`btncvariable` เช่น `OUTBOUND_BP_NAME`) ซึ่งไม่ได้ query
