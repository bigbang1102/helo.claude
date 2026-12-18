# Flow ข้ามโมดูล (End-to-end) ของ red ERP เดิม

ที่มา: เส้นเชื่อม `src=<Doc>(<state>)@<BP>` ใน `conf/red/workflow/businessprocess/*.xml` บน 233 (ดู `data/process-graph.md` ฉบับเต็ม, รายละเอียดทีละ flow ใน `data/business-processes.md`) — ทุกลูกศรด้านล่างมีหลักฐานเป็น flow จริง ไม่ใช่การเดา; ชื่อในวงเล็บคือ BP

สัญลักษณ์: `→` = เอกสารปลายทางสร้าง "จาก" เอกสารต้นทาง (newFrom) เมื่อต้นทางอยู่ในสถานะที่กำหนด

## 1. จัดซื้อถึงจ่ายเงิน (Procure-to-Pay)

```
PR ใบขอซื้อ (GEN_PC_001)
 ├─(แยกอนุมัติตามกลุ่ม)→ PIA..PIE ใบขอซื้อแยกกลุ่ม (GEN_PC_002_1..5) ──อนุมัติครบ──┐
 └───────────────────────────────────────────────────────────────────────────┴→ PO ใบสั่งซื้อ (GEN_PC_003)
PO ─→ IB ใบรับสินค้า (GEN_PC_005, GEN_PC_005_Inbound)
PO/IB ─→ IB5 ใบส่งคืนสินค้า (GEN_PC_006) ─→ AP5 (GEN_FI_001_AP5)
PO ─→ AP / AP1 / AP2 / AP7 ตั้งเจ้าหนี้จาก PO (GEN_FI_001_AP, _AP1, _AP2, _AP7)
IB ─→ AP / AP3 / AP4 ตั้งเจ้าหนี้จากใบรับ (GEN_FI_001_AP, _AP3, _AP4)
IB ─→ PTX ใบกำกับภาษีซื้อ (GEN_FI_004_Purchase_TaxInvoice) ─→ PMR ใบรับวางบิล (GEN_FI_003_PMR)
                                                      └─→ IX แบบภาษีซื้อ (GEN_AC_001) ─→ VF ใบนำส่ง VAT (GEN_AC_003)
IB ─→ GRAssets ใบรับสินทรัพย์ (GEN_AS_001_grassets)          [ซื้อสินทรัพย์]
AP1..AP7 ─→ PV ใบสำคัญจ่าย (GEN_FI_002_PV)
PV ─→ APM รายการจ่ายเงิน/เช็คจ่าย (GEN_FI_013_Apmedium) ─(รอ Bank Reconcile)
PV(success) ─→ QP รายการถอน (GEN_CO_007_QP, CO_QP)
AP ─→ CE ใบปรับปรุงหนี้ (GEN_FI_009) / STM ใบปิดรายการหนี้ (GEN_FI_010_Settlement)
```
ทางลัด (QUICK): `QPR (QUICK_PC_001_PR) → QPO (QUICK_PC_002_PO) → QAP (QUICK_PC_003_AP) / QPTX (QUICK_PC_004_TAXINVOICE) / PV (QUICK_PC_006_PV) / GR (QUICK_PC_009_GR)`
รายละเอียด: `modules/PC-purchasing.md`, `modules/FI-ap-ar-payment.md`

## 2. ขายถึงรับเงิน (Order-to-Cash)

```
QT ใบเสนอราคา (QUICK_SD_001_QUOTATION_NEW) ─→ SO (QUICK_SD_002_SALEORDER)
SO ใบสั่งขาย (GEN_SD_001)
 ├─→ OB ใบส่งสินค้า (GEN_SD_002, GEN_SD_002_Outbound, GEN_POS_002_Outbound_UPDATE)
 ├─→ AR / AR1 / AR2 / AR7 ตั้งลูกหนี้จาก SO โดยตรง (GEN_FI_005_AR, _AR1, _AR2, _AR7)
 ├─→ RepairOrder ใบสั่งซ่อม (GEN_SD_003_RepairOrder)
 └─→ CDU ใบปรับปรุงวงเงิน (GEN_CO_005)  [SO/OB/AR/RV ก็ส่งเข้า GEN_CO_005 ได้ = คุมวงเงินเครดิต]
OB ─→ AR / AR3 / AR4 (GEN_FI_005_AR, _AR3, _AR4, _AR4_copy)
OB5 ใบรับคืนสินค้า (GEN_SD_006) ─→ AR5 (GEN_FI_005_AR5)
AR4 / AR5 ─→ STX ใบกำกับภาษีขาย (GEN_FI_008_Sales_TaxInvoice) ─→ OX แบบภาษีขาย (GEN_AC_002) ─→ VF (GEN_AC_003)
STX ─→ CLR ใบวางบิล (GEN_FI_007_CLR) ─→ RV ใบเสร็จรับเงิน (GEN_FI_006_RV)
AR1..AR7 ─→ RV (GEN_FI_006_RV)            AR1 / AR5 ─→ PV (คืนเงิน)  AP1 / AP5 ─→ RV (หักกลบ)
RV ─→ ARM รายการรับเงิน/เช็ครับ (GEN_FI_014_Armedium) ─(รอ Bank Reconcile)
AR ─→ CE (GEN_FI_009) / STM (GEN_FI_010_Settlement)
AR4 / AR5 ─→ Actual Task Update (GEN_PMS_002_Actual_Task_Update)  [ผูกงานโปรเจค]
```
ทางลัด (QUICK): `QQT → QSO (QUICK_SD_002_SALEORDER) → QAR (QUICK_SD_003_AR) / QSTX (QUICK_SD_004_STX) / RV (QUICK_SD_005_RV) / GI (QUICK_SD_006_GI)`
รายละเอียด: `modules/SD-sales.md`, `modules/FI-ap-ar-payment.md`, `modules/POS-retail.md`

## 3. ภาษีและบัญชี

```
PTX → IX (GEN_AC_001) ┐
STX → OX (GEN_AC_002) ┴→ VF ใบนำส่งภาษีมูลค่าเพิ่ม (GEN_AC_003)
WHT หนังสือรับรองหัก ณ ที่จ่าย (GEN_FI_015_Taxtx) → WF ใบนำส่งภาษีหัก ณ ที่จ่าย (GEN_AC_004_WitholdingTaxForm)
GL ใบบันทึกบัญชี (GEN_AC_005) → (ชุดเอกสาร DC1, CLT_001_GLTX)
```
เอกสารรายการทุกตัวลงบัญชีผ่าน backend posting documents (`Postgltx`, `Post*subledger`, `Poststock` ฯลฯ) ตามรูปแบบใน `Glprocessformat` — ดู `modules/AC-gl-tax-closing.md`

## 4. คลังสินค้า (ภายใน MM)

เอกสารหลัก: GR ใบรับเข้าคลัง, GI ใบเบิกออก, AJ ใบปรับปรุงจำนวน, Pricechange ปรับมูลค่า, TSR ใบขอโอน → TSO ใบโอน (`GEN_MM_013_MovingRequest → CLT_002_TSR`, `GEN_MM_006_TransferStock → CLT_003_TSO`), Reservestock จอง, Countingstock/Countstockdata/Actualstockdata ตรวจนับ, Periodend ปิดงวด, MCU/Stcost ปรับต้นทุน, WIP แปรรูป, INC/Perpetual ปิดต้นทุนวัตถุดิบ; `TRADE_MM_001_GD → TRADE_MM_001_GI`
รายละเอียด: `modules/MM-inventory.md`

## 5. สินทรัพย์

```
IB → GRAssets/ASP ใบรับสินทรัพย์ (GEN_AS_001_grassets) → Assets (predefinemapping AA_P_001)   [AA_001_CreateAssets บน 233 เป็นไฟล์ว่าง ไม่มี flow — มีแค่ใน checkout local]
ASQ ใบแจ้งซ่อม (GEN_AS_005*, AA_006) → ใบซ่อม (GEN_AS_006*, AA_007)
อื่นๆ: GIAssets ขาย, TransferAssets โอน, RetirementAssets ตัดจำหน่าย, RequestOutAreaAssets นำออกนอกสถานที่, CountingAssets ตรวจนับ, Depreciationrun คำนวณค่าเสื่อม, Adjustassets ปรับปรุง
```
รายละเอียด: `modules/AS-assets.md`

## 6. ธุรกิจทอง (GGW / Gold Trade)

```
KYC (GEN_GGW_KYCCorporaTion[_2level]) → CMG วงเงิน/หลักประกันลูกค้า (GEN_GGW_CUSTOMERMargin* 9 แบบ)
NTG Netting (GEN_GGW_NettingTrade) → PV (GEN_FI_002_PV) / RV (GEN_FI_006_RV)
VOR ดอกเบี้ยผิดนัด (GEN_GGW_OverdueOrder) → AR7 ;  VOR1 (GEN_GGW_OverdueOrder_AP7) → AP7
```
รายละเอียด (POS ทอง, ขายฝาก, ออมทอง, GoldTrade/MatchOrder API): `modules/GOLD-gold-business.md`

## 7. CRM / สินเชื่อ

`CS บันทึกข้อมูลลูกค้า (CRM_LOAN2) → CJ ใบเจตจำนง (CRM_FormIntent) / ใบขอสินเชื่อ (CRM_FormLoan) / สัญญาเงินกู้ (CRM_LoanAgreement) / อนุมัติวงเงินเบื้องต้น (CRM_PreLoanApprove) / สัญญาอสังหา (CRM_PropertyContract) / สัญญาบริการ (CRM_ServiceContract)`
รายละเอียด: `modules/CRM-loan-property.md`

## 8. เอกสารเป็นชุด (CLT_* / Doccontrol DC, DC1, DC2)

BP กลุ่ม `CLT_xxx` (38 ตัว) = "ใบงานเอกสารเป็นชุด" (`doccontrol`) ใช้สร้าง/ยืนยัน/พิมพ์เอกสารปลายทางเป็นชุดจากเอกสารต้นทางจำนวนมาก เช่น `CLT_006_AR_TO_STX` (AR4/AR5 → STX), `CLT_012_OB_TO_AR4_CREATE`, `CLT_011_OB5_TO_AR5_CREATE`, `CLT_007_IB_TO_PRC`, `CLT_0xx_<DOC>_PRINT` (พิมพ์ชุด), `CLT_025..037` (ชุดของ AR1..AR3, AP1..AP7, RV, PV, WHT) — รายการเต็มใน `data/process-graph.md`

## 9. สรุปสถานะที่ใช้เป็น "จุดส่งต่อ"

สถานะที่เอกสารปลายทางรอรับบ่อย: `active`, `active1..5`, `active1P/2P/4P` (P = partial/บางส่วน — อนุมาน), `success`, `successAP1/2` (PO ที่ตั้งหนี้แล้ว), `successIB(P)` (PO ที่รับของแล้ว), `activeT/activeS/activeTS` (PTX/STX แยกตามประเภทภาษี — อนุมาน), `wait`, `approvestate` (รออนุมัติ) — ความหมายรายเอกสารดูในไฟล์ modules/ ของแต่ละโมดูล
