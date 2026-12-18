# Business Process (flow) ทั้งหมดบน 233

ที่มา: `redjaka.ear/conf/red/workflow/businessprocess/*.xml` บน 233 (339 ไฟล์, ดึง 2026-12-18) แปลงด้วย `scripts/bp_flows.pl`

รูปแบบแต่ละบรรทัด: `[flow-id] คำอธิบาย | act=<action-type> | src=<BusinessDocument>(<state>)[@<BP ต้นทาง>] | scr=<requestName>/<callPage> | ejb=<Facade.method ที่ถูกเรียก (สูงสุด 4)>`

- `src=X([INITIAL])` = flow เริ่มสร้างเอกสาร X ใหม่; `src=Y(active)@BP_B` = สร้างต่อจากเอกสาร Y สถานะ active ของ process BP_B (= ลูกศรข้าม process)
- action-type: newFrom (สร้าง/สร้างจากเอกสารอื่น), update, confirm (ยืนยัน/เปลี่ยนสถานะ), approve, waitstate (จุดรอ), cancel, undo, print ฯลฯ
- `[ind]` = industry-sector ที่ระบุใน XML (ส่วนใหญ่ null/GEN)

## สารบัญกลุ่ม

- AA (10)
- API_CAPP (4)
- API_CREATE (1)
- API_FI (2)
- API_GOLDX (4)
- API_GoldTrade (11)
- API_MatchOrder (6)
- API_PC (7)
- API_POSIBU (1)
- API_SD (19)
- CLT (38)
- CO (2)
- CRM (6)
- GEN_AC (13)
- GEN_AS (20)
- GEN_CO (10)
- GEN_CR (1)
- GEN_FI (38)
- GEN_GGW (19)
- GEN_GOLDX (4)
- GEN_GS (1)
- GEN_IB (1)
- GEN_MM (32)
- GEN_MW (4)
- GEN_PC (12)
- GEN_PMS (4)
- GEN_POS (9)
- GEN_Reminder (1)
- GEN_SD (10)
- GEN_SUN (4)
- PM (2)
- POS (2)
- QUICK_AC (1)
- QUICK_PC (7)
- QUICK_SD (6)
- TRADE_MM (2)
- อื่นๆ (25)

## AA

### AA_001_CreateAssets
```

```
### AA_002_transferAssets
```

```
### AA_003_SaleAssets [Restaurant]
```
[1] สร้างใบขายสินทรัพย์ | act=create | src=Giassets([INITIAL]) | scr=Giassets/create | ejb=GiassetsFacade.create,GiassetsFacade.update
[2] ยืนยันใบขายสินทรัพย์ | act=confirm | src=Giassets(new) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,AssetsFacade.update
```
### AA_004_RetireAssets
```
[1] สร้างใบยกเลิกสินทรัพย์ | act=create | src=Retirementassets([INITIAL]) | scr=Retirementassets/create | ejb=RetirementassetsFacade.create
[2] ยืนยันใบยกเลิกสินทรัพย์ | act=confirm | src=Retirementassets(new) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList,AssetsFacade.update
```
### AA_005_CalculateDepreciation [GEN]
```
[1] สร้างการคำนวณค่าเสื่อมราคาตามกลุ่มสินทรัพย์ | act=create | src=Calculatedepreciation([INITIAL]) | scr=Calculatedepreciation/create | ejb=CalculatedepreciationFacade.create,CalculatedepreciationFacade.update
[2] คำนวณค่าเสื่อมราคาสินทรัพย์ | act=confirm | src=Calculatedepreciation(new) | scr=/ | ejb=CalculatedepreciationFacade.getWFDIReferenceList,AssetsFacade.update
```
### AA_006_RepairRequestAssets [GEN]
```
[1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=create | src=Repairrequestassets([INITIAL]) | scr=Repairrequestassets/create | ejb=RepairrequestassetsFacade.create
[2] ยืนยันใบแจ้งซ่อมสินทรัพย์ | act=confirm | src=Repairrequestassets(new) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
```
### AA_007_RepairOrderAssets [GEN]
```
[1] สร้างใบซ่อมสินทรัพย์ | act=newFrom | src=Repairassets([INITIAL]),Repairrequestassets(active)@AA_006_RepairRequestAssets | scr=Repairassets/create | ejb=RepairassetsFacade.create,WFControllerFacade.changeStateWFDIList
[2] ยืนยันใบซ่อมสินทรัพย์ | act=confirm | src=Repairassets(new) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList,AssetsFacade.update
[3] ปิดสถานะใบซ่อมสินทรัพย์ | act=confirm | src=Repairassets(active) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
```
### AA_008_RequestOutAreaAssets [SIIT]
```
[1] สร้างแบบฟอร์มนำสินทรัพย์ออกนอกสถานที่ | act=create | src=Requestoutareaassets([INITIAL]) | scr=Requestoutareaassets/create | ejb=RequestoutareaassetsFacade.create,ApproveFacade.create
[2] อนุมัติการนำสินทรัพย์ออกนอกสถานที่ | act=approve | src=Requestoutareaassets(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,AssetsFacade.update,RequestoutareaassetsFacade.update
[3] ยันยืนรับสินทรัพย์คืน | act=confirm | src=Requestoutareaassets(active) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,AssetsFacade.update,RequestoutareaassetsFacade.update
```
### AA_009_CountingAssets [SIIT]
```
[1] สร้างใบตรวจนับสินทรัพย์ | act=create | src=Countingassets([INITIAL]) | scr=Countingassets/create | ejb=CountingassetsFacade.create,CountingassetsFacade.update
[1001] Edit Job | act=edit | src=Countingassets(new) | scr=Countingassets/create | ejb=CountingassetsFacade.update
[2] ยืนยันการตรวจนับ | act=confirm | src=Countingassets(new) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
```
### AA_010_CountingStock [SIIT]
```
[1] สร้างใบตรวจนับสต็อก | act=create | src=Countingstock([INITIAL]) | scr=Countingstock/create | ejb=CountingstockFacade.create,CountingstockFacade.update
[2] ยืนยันการตรวจนับสต็อก | act=confirm | src=Countingstock(new) | scr=/ | ejb=CountingstockFacade.getWFDIReferenceList
```
## API_CAPP

### API_CAPP_VENDOR_PO_AP1_PV [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=create | src=PO001([INITIAL]) | scr=PO001/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[5] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[8] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_CAPP_VENDOR_PO_AP1_PV_NEW [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=create | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[9] รอยืนยันใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[10] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[11] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_CAPP_VENDOR_SO_AR1_RV
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[7] สร้างใบรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[8] ยืนยันใบรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_CAPP_VENDOR_SO_AR1_RV_NEW
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[9] สร้างใบรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[10] ยืนยันใบรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
## API_CREATE

### API_CREATE_GL
```
[1] CreateGL | act=newFrom | src=GL([INITIAL]) | scr=GL/create | ejb=GltxFacade.create
[4] AfterCreate | act=confirm | src=GL(new) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
[5] บันทึกรายการลงบัญชี | act=confirm | src=GL(wait1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update,WFControllerFacade.changeStateWFDIList
[3] แก้ไขรายการลงบัญชี | act=update | src=GL(wait) | scr=GL/create | ejb=GltxFacade.update
[6] บันทึกรายการลงบัญชี | act=confirm | src=GL(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update
```
## API_FI

### API_FI_001_RV [BTNC]
```
[1] สร้างใบรับเงิน API | act=newFrom | src=RV([INITIAL]) | scr=RV/create | ejb=RvFacade.create
[4] สร้างเอกสารคุมพิเศษ | act=confirm | src=RV(new),RV(new) | scr=/ | ejb=RvFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[5] ส่ง datainterface | act=confirm | src=RV(new1) | scr=/ | ejb=RvFacade.getWFDIReferenceList
```
### API_FI_002_PV [BTNC]
```
[1] สร้างใบจ่ายเงิน API | act=newFrom | src=PV([INITIAL]) | scr=PV/create | ejb=PvFacade.create
[3] สร้างเอกสารคุมพิเศษ | act=confirm | src=PV(new),PV(new) | scr=/ | ejb=PvFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.createPIImportDI
[4] ส่ง datainterface | act=confirm | src=PV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
```
## API_GOLDX

### API_GOLDX_CUSTOMER_PO_AP1_NEW
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] รอยืนยันใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_GOLDX_CUSTOMER_PO_AP1_PV_NEW
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] รอยืนยันใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[7] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[8] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_GOLDX_CUSTOMER_SO_AR1
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_GOLDX_CUSTOMER_SO_AR1_RV_NEW
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[7] สร้างใบรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[8] ยืนยันใบรับเงิน (อัตโนมัติ | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
## API_GoldTrade

### API_GoldTrade_PO_AP1 [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_GoldTrade_PO_AP1_Deposit [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[5] สร้างใบเบิกสินค้ารับฝาก (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบรับสินค้า (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_GoldTrade_PO_AP1_Deposit_NEW [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[7] รอยืนยันใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบเบิกสินค้ารับฝาก (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] รอยืนยันใบเบิกสินค้ารับฝาก | act=waitstate | src=DC(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[9] สร้างใบรับสินค้า (อัตโนมัติ) | act=confirm | src=DC(active3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_GoldTrade_PO_AP1_NEW [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[5] รอยืนยันใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_GoldTrade_PO_AP7 [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_GoldTrade_PO_AP7_NEW [BTNC]
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[6] รอใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_GoldTrade_SO_AR1 [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_GoldTrade_SO_AR1_NEW [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[5] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_GoldTrade_SO_AR7 [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_GoldTrade_SO_AR7_NEW [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[5] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_GoldTrade_Sellstock
```
[1] สร้างใบ Sellstock | act=newFrom | src=GTS([INITIAL]) | scr=GTS/create | ejb=GgwsellstockFacade.create
[2] ยืนยันใบ Sellstock (Auto ทันที) | act=confirm | src=GTS(new) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
[5] ยืนยันใบ Sellstock | act=confirm | src=GTS(wait) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
[7] แก้ใบ Sellstock | act=update | src=GTS(wait) | scr=GTS/create | ejb=GgwsellstockFacade.update
```
## API_MatchOrder

### API_MatchOrder_PO_AP1
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_MatchOrder_PO_AP1_NEW
```
[1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] รอยืนยันใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_MatchOrder_PO_AP1_UNDO
```
[1] ยกเลิกใบตั้งเจ้าหนี้(AP1) | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update,WFControllerFacade.changeStateWFDIList
[5] สร้างเอกสารคุม | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[6] ยกเลิกใบสั่งซื้อ(PO) | act=confirm | src=DC(wait1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_MatchOrder_SO_AR1
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_MatchOrder_SO_AR1_NEW
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_MatchOrder_SO_AR1_UNDO
```
[1] ยกเลิกใบตั้งลูกหนี้(AR1) | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update,WFControllerFacade.changeStateWFDIList
[5] สร้างเอกสารคุม | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[6] ยกเลิกใบสั่งขาย(SO) | act=confirm | src=DC(wait1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
## API_PC

### API_PC_001_INB [BTNC]
```
[1] สร้างใบรับสินค้าAPI | act=newFrom | src=IB([INITIAL]) | scr=IB/create | ejb=InbounddeliveryFacade.create
[2] ใบรับสินค้าAPI(autoทันที) | act=confirm | src=IB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
[4] ยืนยันรับสินค้า | act=confirm | src=IB(new2) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,GrFacade.create,WFControllerFacade.createDIPI,WFControllerFacade.createPIImportDI
[9] แก้ไขใบรับสินค้า | act=update | src=IB(new2) | scr=IB/create | ejb=InbounddeliveryFacade.update
[5] สร้างใบส่งสินค้า | act=waitstate | src=IB(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] ยืนยันใบส่งสินค้า (autoทันที) | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[8] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createDIPIByDocList
[7] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=OutbounddeliveryFacade.update
[10] สร้างใบกำกับภาษี | act=waitstate | src=OB(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_PC_002_INB2 [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB([INITIAL]) | scr=IB/create | ejb=InbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB(new),OB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=IB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### API_PC_002_INB2_2 [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB([INITIAL]) | scr=IB/create | ejb=InbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB(new),OB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=IB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[10] สร้างใบรับเงิน | act=confirm | src=DC(active3),DC(active3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[11] ยืนยันใบรับเงิน | act=confirm | src=DC(active4 ) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_PC_002_INB2_2_NEW [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB([INITIAL]) | scr=IB/create | ejb=InbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB(new),OB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=IB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[10] สร้างใบรับเงิน | act=confirm | src=DC(active3),DC(active3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[11] ยืนยันใบรับเงิน | act=confirm | src=DC(active4 ) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_PC_002_INB2_NEW [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB([INITIAL]) | scr=IB/create | ejb=InbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB(new),OB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=IB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### API_PC_002_INB5 [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB5([INITIAL]) | scr=IB5/create | ejb=InbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB5(new),IB5(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB5(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=IB5(waitapi) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_PC_002_INB5_NEW [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB5([INITIAL]) | scr=IB5/create | ejb=InbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB5(new),IB5(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB5(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=IB5(waitapi) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
## API_POSIBU

### API_POSIBU [BTNC]
```
[1] สร้างใบต่อสัญญาขายฝาก | act=newFrom | src=POSIBU([INITIAL]) | scr=POSIBU/create | ejb=PosinbounddeliveryupdateFacade.create
[2] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=POSIBU(wait),POSIBU(wait1) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
[10] ส่ง data interface | act=confirm | src=POSIBU(new) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
```
## API_SD

### API_SD_001_SOP
```
[1] สร้างใบประมาณการยอดขายAPI | act=newFrom | src=SOP([INITIAL]) | scr=SOP/create | ejb=SopFacade.create
[2] ใบประมาณการยอดขายAPI(autoทันที) | act=confirm | src=SOP(new) | scr=/ | ejb=SopFacade.getWFDIReferenceList
```
### API_SD_002_SaleOrder [BTNC]
```
[1] สร้างใบสั่งขายAPI | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] ใบสั่งขายAPI(autoทันที) | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[4] ยืนยันใบสั่งขาย | act=confirm | src=SO(active) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[5] สร้างใบรับสินค้าอัตโนมัติ | act=waitstate | src=SO(success) | scr=/ | ejb=WFControllerFacade.waitstate
[6] ยืนยันใบรับสินค้า (อัตโนมัติ) | act=confirm | src=IB(new2) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
[7] ยืนยันใบรับสินค้า | act=confirm | src=IB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,GrFacade.create,WFControllerFacade.createPIImportDI,WFControllerFacade.createDIPI
[8] สร้างใบส่งสินค้าอัตโนมัติ | act=waitstate | src=IB(active) | scr=/ | ejb=WFControllerFacade.waitstate
[9] ยืนยันใบส่งสินค้าอัตโนมัติ | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
[10] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
```
### API_SD_002_SaleOrder_Deposit [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new),SO(new2),SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[10] ส่ง datainterface | act=confirm | src=SO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันใบสั่งขาย(API) | act=confirm | src=SO(waitapi) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_002_SaleOrder_Deposit_NEW [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new),SO(new2),SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[10] ส่ง datainterface | act=confirm | src=SO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันใบสั่งขาย(API) | act=confirm | src=SO(waitapi) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_002_SaleOrder_Deposit_dealer [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new),SO(new2),SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[10] ส่ง datainterface | act=confirm | src=SO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันใบสั่งขาย(API) | act=confirm | src=SO(waitapi) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait3),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_002_SaleOrder_Deposit_dealer_NEW [BTNC]
```
[1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new),SO(new2),SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[10] ส่ง datainterface | act=confirm | src=SO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันใบสั่งขาย(API) | act=confirm | src=SO(waitapi) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_003_OUB [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] ใบบันทึกรายการขาย API(autoทันที) | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[4] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=OB(wait) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI,RvFacade.create,WFControllerFacade.createDIPI
[6] ใบเสร็จรับเงิน(อัตโนมัติ) | act=waitstate | src=OB(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_SD_003_OUB2 [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB(new),OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=OB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,PluginControllerFacade.updatePOSOB_Stockstatus
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait),DC(wait1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_003_OUB2_NEW [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB(new),OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=OB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,PluginControllerFacade.updatePOSOB_Stockstatus
[7] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_SD_003_OUB_Deposit [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB(new),OB(new3),OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[10] ส่ง data interface | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=OB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_003_OUB_Deposit_NEW [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB(new),OB(new3),OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[10] ส่ง data interface | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการขาย(API) | act=confirm | src=OB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกลูกหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_SD_003_OUB_Deposit_dealer [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB(new),OB(new),OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[10] รออนุมัติ | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] รออนุมัติ | act=confirm | src=OB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_003_OUB_Deposit_dealer_NEW [BTNC]
```
[1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB(new),OB(new),OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[10] รออนุมัติ | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] รออนุมัติ | act=confirm | src=OB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_SD_004_OUB_Return [BTNC]
```
[1] สร้างใบรับคืนสินค้าAPI | act=newFrom | src=OB5([INITIAL]) | scr=OB5/create | ejb=OutbounddeliveryFacade.create
[2] ใบรับคืนสินค้าAPI(autoทันที) | act=confirm | src=OB5(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
[4] ยืนยันใบรับคืนสินค้า | act=confirm | src=OB5(wait) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
[5] แก้ไขใบรับคืนสินค้า | act=update | src=OB5(wait) | scr=OB5/create | ejb=OutbounddeliveryFacade.update
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=OB5(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_SD_005_OUB_SELLIN [BTNC]
```
[1] สร้างใบบันทึกรายการขาย Sell-In API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] ใบบันทึกรายการขาย Sell-In API(autoทันที) | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[4] สร้างใบกำกับภาษีขาย Sell-In (อัตโนมัติ) | act=confirm | src=OB(wait) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createDIPI
[6] ใบเสร็จรับเงิน(อัตโนมัติ) | act=waitstate | src=OB(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### API_SD_006_OB5 [BTNC]
```
[1] สร้างใบรับคืนสินค้า API | act=confirm | src=OB5([INITIAL]) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB5(new),OB5(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB5(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการรับคืนสินค้า(API) | act=confirm | src=OB5(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[10] แก้ไขการรับคืนสินค้า(API) | act=update | src=OB5(waitapi) | scr=OB5/create | ejb=OutbounddeliveryFacade.update
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
[8] สร้างใบจ่ายเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบจ่ายเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_006_OB5_NEW [BTNC]
```
[1] สร้างใบรับคืนสินค้า API | act=confirm | src=OB5([INITIAL]) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB5(new),OB5(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB5(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันการรับคืนสินค้า(API) | act=confirm | src=OB5(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[10] แก้ไขการรับคืนสินค้า(API) | act=update | src=OB5(waitapi) | scr=OB5/create | ejb=OutbounddeliveryFacade.update
[6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] รอยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] สร้างใบจ่ายเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[9] ยืนยันใบจ่ายเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```
### API_SD_007_Forfeit [BTNC]
```
[1] สร้างใบเบิกสินค้า API | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[3] ยืนยันใบเบิกสินค้า API | act=confirm | src=GI(new),GI(new) | scr=/ | ejb=GiFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] รอยืนยันใบเบิกสินค้า | act=waitstate | src=GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[6] ยืนยันใบเบิกสินค้า API | act=confirm | src=GI(waitapi) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[5] สร้างใบรับสินค้า API | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### API_SD_007_Forfeit_NEW [BTNC]
```
[1] สร้างใบเบิกสินค้า API | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[3] ยืนยันใบเบิกสินค้า API | act=confirm | src=GI(new),GI(new) | scr=/ | ejb=GiFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
[4] รอยืนยันใบเบิกสินค้า | act=waitstate | src=GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[6] ยืนยันใบเบิกสินค้า API | act=confirm | src=GI(waitapi) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[5] สร้างใบรับสินค้า API | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
## CLT

### CLT_001_GLTX
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),GL(wait)@GEN_AC_005 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_001_TSR
```
[1] newfrom | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_002_TSR
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),TSR2(wait)@GEN_MM_013_MovingRequest | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[8] confirm | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_003_TSO
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),TSO(wait)@GEN_MM_006_TransferStock | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_004_IB
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),IB(new1)@GEN_PC_005_Inbound,IB(new1)@GEN_PC_005 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] confirm | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_005_OB
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),OB(new1)@GEN_SD_002_Outbound | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] userConfirm | act=confirm | src=DC1(wait1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_006_AR_TO_STX
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),AR4(active)@GEN_FI_005_AR4,AR5(active1)@GEN_FI_005_AR5 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_007_IB_TO_PRC
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),IB(active1)@GEN_PC_005 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_008_AR4
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AR4(wait)@GEN_FI_005_AR4,AR4(wait1)@GEN_FI_005_AR4,AR4(wait2)@GEN_FI_005_AR4 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] confirm | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_009_AR5
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AR5(wait)@GEN_FI_005_AR5,AR5(wait1)@GEN_FI_005_AR5,AR5(wait2)@GEN_FI_005_AR5 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] confirm | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_010_OB5
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),OB5(new1)@GEN_SD_006 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] confirm | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_011_OB5_TO_AR5_CREATE
```
[1] newfrom | act=newFrom | src=DC2([INITIAL]),OB5(active2)@GEN_SD_006,OB5(active1CN)@GEN_SD_006,OB5(active2CN)@GEN_SD_006 | scr=DC2/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC2(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC2(wait),DC2(wait),DC2(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[7] confirm | act=confirm | src=DC2(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_012_OB_TO_AR4_CREATE
```
[1] newfrom | act=newFrom | src=DC2([INITIAL]),OB(active2)@GEN_SD_002_Outbound,OB(active2P)@GEN_SD_002_Outbound,OB(active1)@GEN_SD_002_Outbound | scr=DC2/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC2(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] confirm | act=confirm | src=DC2(wait),DC2(wait),DC2(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] confirm | act=confirm | src=DC2(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_013_STX_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),STX(wait1)@GEN_FI_008_Sales_TaxInvoice,STX(wait2)@GEN_FI_008_Sales_TaxInvoice,STX(active)@GEN_FI_008_Sales_TaxInvoice,STX(activeS)@GEN_FI_008_Sales_TaxInvoice,STX(success)@GEN_FI_008_Sales_TaxInvoice | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_014_IB5
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),IB5(new1)@GEN_PC_006,IB5(new2)@GEN_PC_006 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] confirm | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_015_STX_PRINT_2
```
[1] newfrom | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_016_AR1_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),AR1(active1)@GEN_FI_005_AR1,AR1(active1P)@GEN_FI_005_AR1,AR1(success)@GEN_FI_005_AR1,AR1(success1)@GEN_FI_005_AR1 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_017_AR2_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),AR2(active)@GEN_FI_005_AR2,AR2(activeP)@GEN_FI_005_AR2,AR2(success)@GEN_FI_005_AR2,AR2(success3)@GEN_FI_005_AR2 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_018_AR3_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),AR3(active)@GEN_FI_005_AR3,AR3(activeP)@GEN_FI_005_AR3,AR3(success)@GEN_FI_005_AR3,AR3(success3)@GEN_FI_005_AR3 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_019_AP1_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),AP1(active)@GEN_FI_001_AP1,AP1(active1)@GEN_FI_001_AP1,AP1(success)@GEN_FI_001_AP1,AP1(success1)@GEN_FI_001_AP1,AP1(active1P)@GEN_FI_001_AP1 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_020_AP2_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),AP2(active)@GEN_FI_001_AP2,AP2(activeP)@GEN_FI_001_AP2,AP2(success)@GEN_FI_001_AP2,AP2(success1)@GEN_FI_001_AP2 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_021_AP3_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),AP3(active)@GEN_FI_001_AP3,AP3(activeP)@GEN_FI_001_AP3,AP3(activeT)@GEN_FI_001_AP3,AP3(success)@GEN_FI_001_AP3,AP3(successT)@GEN_FI_001_AP3 | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_022_RV_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),RV(active)@GEN_FI_006_RV,RV(active1)@GEN_FI_006_RV,RV(new)@GEN_FI_006_RV,RV(new1)@GEN_FI_006_RV,RV(success)@GEN_FI_006_RV | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_023_PV_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),PV(active)@GEN_FI_002_PV,PV(active1)@GEN_FI_002_PV,PV(success)@GEN_FI_002_PV,PV(active2)@GEN_FI_002_PV | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_024_WHT_PRINT
```
[1] newfrom | act=newFrom | src=DC([INITIAL]),WHT(active)@GEN_FI_015_Taxtx,WHT(active1P)@GEN_FI_015_Taxtx,WHT(activeP)@GEN_FI_015_Taxtx,WHT(activeT)@GEN_FI_015_Taxtx,WHT(success)@GEN_FI_015_Taxtx,WHT(activeT)@GEN_FI_015_Taxtx,WHT(new)@GEN_FI_015_Taxtx | scr=DC/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_025_AR1
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AR1(wait)@GEN_FI_005_AR1,AR1(wait1)@GEN_FI_005_AR1,AR1(wait2)@GEN_FI_005_AR1 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_026_AR2
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AR2(wait)@GEN_FI_005_AR2,AR2(wait1)@GEN_FI_005_AR2,AR2(wait2)@GEN_FI_005_AR2 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_027_AR3
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AR3(wait)@GEN_FI_005_AR3,AR3(wait1)@GEN_FI_005_AR3,AR3(wait2)@GEN_FI_005_AR3 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_028_AP1
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AP1(wait)@GEN_FI_001_AP1,AP1(wait1)@GEN_FI_001_AP1,AP1(wait2)@GEN_FI_001_AP1 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_029_AP2
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AP2(wait)@GEN_FI_001_AP2,AR2(wait1)@GEN_FI_001_AP2,AP2(wait2)@GEN_FI_001_AP2 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_030_AP3
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AP3(wait)@GEN_FI_001_AP3,AP3(wait1)@GEN_FI_001_AP3,AP3(wait2)@GEN_FI_001_AP3 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_031_AP4
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AP4(wait)@GEN_FI_001_AP4,AP4(wait1)@GEN_FI_001_AP4,AP4(wait2)@GEN_FI_001_AP4 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_032_AP5
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AP5(wait)@GEN_FI_001_AP5,AP5(wait1)@GEN_FI_001_AP5,AP5(wait2)@GEN_FI_001_AP5 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_033_AP6
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AP6(wait)@GEN_FI_001_AP6,AP6(wait1)@GEN_FI_001_AP6,AP6(wait2)@GEN_FI_001_AP6 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_034_AP7
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),AP7(wait)@GEN_FI_001_AP7,AP7(wait1)@GEN_FI_001_AP7,AP7(wait2)@GEN_FI_001_AP7 | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_035_RV
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),RV(wait)@GEN_FI_006_RV,RV(wait1)@GEN_FI_006_RV,RV(wait2)@GEN_FI_006_RV,RV(new1)@GEN_FI_006_RV | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_036_PV
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),PV(wait)@GEN_FI_002_PV,PV(wait1)@GEN_FI_002_PV,PV(wait2)@GEN_FI_002_PV | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### CLT_037_WHT
```
[1] newfrom | act=newFrom | src=DC1([INITIAL]),WHT(wait)@GEN_FI_015_Taxtx,WHT(wait1)@GEN_FI_015_Taxtx,WHT(wait2)@GEN_FI_015_Taxtx | scr=DC1/create | ejb=DoccontrolFacade.create
[2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
## CO

### CO_QP [General]
```
[1] Create QP | act=newFrom | src=Qp([INITIAL]),PV(success)@GEN_FI_002_PV | scr=Qp/create | ejb=QpFacade.create
[2] Confirm QP | act=confirm | src=Qp(new) | scr=/ | ejb= WFControllerFacade.changeStateWFDIList,QpFacade.getWFDIReferenceList
[4] waitstate | act=waitstate | src=Qp(success) | scr=/ | ejb=WFControllerFacade.waitstate
[5] PostGL QP | act=confirm | src=Gltx(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
```
### CO_QR [General]
```
[1] Create QR | act=newFrom | src=Qr([INITIAL]) | scr=Qr/create | ejb=QrFacade.create
[2] Confirm QR | act=confirm | src=Qr(new) | scr=/ | ejb= WFControllerFacade.changeStateWFDIList,QrFacade.getWFDIReferenceList
[4] waitstate | act=waitstate | src=Qr(success) | scr=/ | ejb=WFControllerFacade.waitstate
[5] PostGL QR | act=confirm | src=Gltx(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
```
## CRM

### CRM_FormIntent
```
[1] สร้างใบเจตจำนงค์ | act=newFrom | src=CJ([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=CJ/create | ejb=WFControllerFacade.changeStateWFDIList,FormintentFacade.create
```
### CRM_FormLoan
```
[1] สร้างใบขอใช้บริการนิติกรรมและสินเชื่อ | act=newFrom | src=CA([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=CA/create | ejb=WFControllerFacade.changeStateWFDIList,FormloanFacade.create
```
### CRM_LoanAgreement
```
[1] สร้างสัญญาเงินกู้ | act=newFrom | src=LA([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=LA/create | ejb=WFControllerFacade.changeStateWFDIList,LoanagreementFacade.create
```
### CRM_PreLoanApprove [CRM]
```
[1] สร้างใบอนุมัติวงเงินเบื้องต้น | act=newFrom | src=CP([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=CP/create | ejb=WFControllerFacade.changeStateWFDIList,PreloanapproveFacade.create
```
### CRM_PropertyContract [CRM]
```
[1] สร้างสัญญาโครงการอสังหาริมทรัพย์ | act=newFrom | src=PC([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=PC/create | ejb=WFControllerFacade.changeStateWFDIList,PropertycontractFacade.create
```
### CRM_ServiceContract
```
[1] สร้าง ServiceContract | act=newFrom | src=SC([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=SC/create | ejb=WFControllerFacade.changeStateWFDIList,ServicecontractFacade.create
[3] แก้ไข ServiceContract | act=update | src=SC(wait),SC(wait1) | scr=SC/create | ejb=WFControllerFacade.changeStateWFDIList,ServicecontractFacade.update
```
## GEN_AC

### GEN_AC_001 [General]
```
[1] รายการภาษีซื้อ | act=newFrom | src=ITX([INITIAL]),PTX(activeTS)@GEN_FI_004_Purchase_TaxInvoice,PTX(activeT)@GEN_FI_004_Purchase_TaxInvoice,PTX(successTS)@GEN_FI_004_Purchase_TaxInvoice,PTX(successT)@GEN_FI_004_Purchase_TaxInvoice | scr=ITX/create | ejb=InputtaxFacade.create
[3] ยืนยันรายการภาษีซื้อ(auto) | act=confirm | src=ITX(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InputtaxFacade.getWFDIReferenceList
[4] แก้ไขรายงานภาษีซื้อ | act=update | src=ITX(wait) | scr=ITX/create | ejb=WFControllerFacade.changeStateWFDIList,InputtaxFacade.update
[5] ยืนยันรายการภาษีซื้อ | act=confirm | src=ITX(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InputtaxFacade.getWFDIReferenceList
[6] waitstate | act=waitstate | src=ITX(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_AC_002 [General]
```
[1] รายการภาษีขาย | act=newFrom | src=OTX([INITIAL]),STX(activeT)@GEN_FI_008_Sales_TaxInvoice,STX(activeTS)@GEN_FI_008_Sales_TaxInvoice,STX(successT)@GEN_FI_008_Sales_TaxInvoice,STX(successTS)@GEN_FI_008_Sales_TaxInvoice | scr=OTX/create | ejb=OutputtaxFacade.create
[3] ยืนยันรายการภาษีขาย(auto) | act=confirm | src=OTX(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutputtaxFacade.getWFDIReferenceList
[4] แก้ไขรายการภาษีขาย | act=update | src=OTX(wait) | scr=OTX/create | ejb=WFControllerFacade.changeStateWFDIList,OutputtaxFacade.update
[5] ยืนยันรายการภาษีขาย | act=confirm | src=OTX(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutputtaxFacade.getWFDIReferenceList
[7] waitstate | act=waitstate | src=OTX(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_AC_003 [General]
```
[1] สร้างใบนำส่งภาษีมูลค่าเพิ่ม | act=newFrom | src=VF([INITIAL]),IX(success)@GEN_AC_001,OX(success)@GEN_AC_002 | scr=VF/create | ejb=WFControllerFacade.changeStateWFDIList,VatformFacade.create
[4] แก้ไขใบนำส่งภาษีมูลค่าเพิ่ม | act=update | src=VF(new) | scr=VF/create | ejb=VatformFacade.update
[3] ยืนยันใบนำส่งภาษีมูลค่าเพิ่ม | act=confirm | src=VF(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,VatformFacade.getWFDIReferenceList
```
### GEN_AC_004 [General]
```
[1] สร้างใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=newFrom | src=WF([INITIAL]) | scr=WF/create | ejb=WitholdingtaxformFacade.create
[4] แก้ไขใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=update | src=WF(new) | scr=WF/create | ejb=WitholdingtaxformFacade.update
[3] ยืนยันใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=confirm | src=WF(new) | scr=/ | ejb=WitholdingtaxformFacade.getWFDIReferenceList
```
### GEN_AC_004_WitholdingTaxForm [General]
```
[1] สร้างใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=newFrom | src=WF([INITIAL]),WHT(activeT)@GEN_FI_015_Taxtx,WHT(active1T)@GEN_FI_015_Taxtx | scr=WF/create | ejb=WFControllerFacade.changeStateWFDIList,WitholdingtaxformFacade.create
[2] ยืนยันใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=confirm | src=WF(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WitholdingtaxformFacade.getWFDIReferenceList
[6] แก้ไขใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=update | src=WF(wait) | scr=WF/create | ejb=WitholdingtaxformFacade.update
[7] ยืนยันใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=confirm | src=WF(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WitholdingtaxformFacade.getWFDIReferenceList
```
### GEN_AC_005 [General]
```
[1] สร้างใบลงรายการบัญชี | act=newFrom | src=GL([INITIAL]) | scr=GL/create | ejb=GltxFacade.create,GltxFacade.update
[2] บันทึกรายการลงบัญชี | act=confirm | src=GL(new) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update,WFControllerFacade.changeStateWFDIList
[5] แก้ไขรายการลงบัญชี | act=update | src=GL(wait) | scr=GL/create | ejb=GltxFacade.update
[4] บันทึกรายการลงบัญชี | act=confirm | src=GL(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update
```
### GEN_AC_006 [General]
```
[1] ปิดสิ้นงวด | act=newFrom | src=PED([INITIAL]) | scr=PED/create | ejb=PeriodendFacade.create
[2] ยืนยันปิดสิ้นงวด | act=confirm | src=PED(new) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList
[5] แก้ไขข้อมูลปิดสิ้นงวด | act=update | src=PED(wait) | scr=PED/create | ejb=PeriodendFacade.update
[4] ยืนยันปิดสิ้นงวด | act=confirm | src=PED(wait) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList
```
### GEN_AC_007_SpecialLedger [General]
```
[1] สร้างใบบันทึกรายตัวแบบพิเศษ | act=newFrom | src=SLU([INITIAL]) | scr=SLU/create | ejb=SpecialledgerupdateFacade.create
[2] บันทึกรายตัวแบบพิเศษ | act=confirm | src=SLU(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SpecialledgerupdateFacade.getWFDIReferenceList
[5] แก้ไขใบบันทึกรายตัวแบบพิเศษ | act=update | src=SLU(wait) | scr=SLU/create | ejb=SpecialledgerupdateFacade.update
[4] บันทึกรายตัวแบบพิเศษ | act=confirm | src=SLU(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SpecialledgerupdateFacade.getWFDIReferenceList
```
### GEN_AC_008_GltxCenter [General]
```
[1] สร้างใบลงรายการบัญชี center | act=newFrom | src=GLC([INITIAL]) | scr=GLC/create | ejb=GltxcostcenterFacade.create
[2] บันทึกรายการลงบัญชี center | act=confirm | src=GLC(new) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
[5] แก้ไขรายการลงบัญชี center | act=update | src=GLC(wait) | scr=GLC/create | ejb=GltxcostcenterFacade.update
[4] บันทึกรายการลงบัญชี | act=confirm | src=GLC(wait) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
```
### GEN_AC_009_AdjustTax [General]
```
[1] สร้างใบปรับปรุงภาษี | act=newFrom | src=ATX([INITIAL]) | scr=ATX/create | ejb=WFControllerFacade.changeStateWFDIList,AdjusttaxFacade.create
[2] waitstate | act=waitstate | src=ATX(active) | scr=/ | ejb=WFControllerFacade.waitstate
[4] แก้ไขใบปรับปรุงภาษี | act=update | src=ATX(new) | scr=ATX/create | ejb=WFControllerFacade.changeStateWFDIList,AdjusttaxFacade.update
[5] ยืนยันใบปรับปรุงภาษี | act=confirm | src=ATX(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,AdjusttaxFacade.getWFDIReferenceList
```
### GEN_AC_010_AdjustTaxtx [General]
```
[1] สร้างใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย | act=newFrom | src=AWF([INITIAL]) | scr=AWF/create | ejb=AdjusttaxtxFacade.create
[2] waitstate | act=waitstate | src=AWF(active) | scr=/ | ejb=WFControllerFacade.waitstate
[4] แก้ไขใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย | act=update | src=AWF(new) | scr=AWF/create | ejb=AdjusttaxtxFacade.update
[5] ยืนยันใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย | act=confirm | src=AWF(new) | scr=/ | ejb=AdjusttaxtxFacade.getWFDIReferenceList
```
### GEN_AC_011_UNDO_GLTX_STX
```
[1] ยกเลิกใบตั้งเจ้าหนี้(AP1) | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
[3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### GEN_AC_012_CHEQUE_MANAGEMENT
```
[1] สร้างใบจัดการเช็ค | act=newFrom | src=CQM([INITIAL]) | scr=CQM/create | ejb=ChequemanagementFacade.create
[3] auto ยืนยันใบจัดการเช็ค | act=confirm | src=CQM(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ChequemanagementFacade.getWFDIReferenceList
```
## GEN_AS

### GEN_AS_001
```
[1] สร้างใบรับสินทรัพย์ | act=newFrom | src=ASP([INITIAL]) | scr=ASP/create | ejb=GrassetsFacade.create
[2] ใบรับสินทรัพย์ | act=confirm | src=ASP(new) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
[3] แก้ไขใบรับสินทรัพย์ ระดับที่1 | act=update | src=ASP(wait),ASP(wait) | scr=ASP/create | ejb=GrassetsFacade.update
[4] ยืนยันใบรับสินทรัพย์ ระดับที่1 | act=confirm | src=ASP(wait) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
[7] แก้ไขใบรับสินทรัพย์ ระดับที่2 | act=update | src=ASP(wait1) | scr=ASP/create | ejb=GrassetsFacade.update
[8] ยืนยันใบรับสินทรัพย์ ระดับที่2 | act=confirm | src=ASP(wait1) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
[9] แก้ไขใบรับสินทรัพย์ ระดับที่3 | act=update | src=ASP(wait2) | scr=ASP/create | ejb=GrassetsFacade.update
[10] ยืนยันใบรับสินทรัพย์ ระดับที่3 | act=confirm | src=ASP(wait2) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
```
### GEN_AS_001_grassets
```
[1] สร้างใบรับสินทรัพย์ | act=newFrom | src=ASP([INITIAL]),IB(active1)@GEN_PC_005 | scr=ASP/create | ejb=GrassetsFacade.create
[2] ใบรับสินทรัพย์ | act=confirm | src=ASP(new) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
[6] สร้างข้อมูลทรัพย์สิน | act=confirm | src=ASP(active) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList,AssetsFacade.update
[3] แก้ไขใบรับสินทรัพย์ ระดับที่1 | act=update | src=ASP(wait) | scr=ASP/create | ejb=GrassetsFacade.update
[4] ยืนยันใบรับสินทรัพย์ ระดับที่1 | act=confirm | src=ASP(wait) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
[7] แก้ไขใบรับสินทรัพย์ ระดับที่2 | act=update | src=ASP(wait1) | scr=ASP/create | ejb=GrassetsFacade.update
[8] ยืนยันใบรับสินทรัพย์ ระดับที่2 | act=confirm | src=ASP(wait1) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
[9] แก้ไขใบรับสินทรัพย์ ระดับที่3 | act=update | src=ASP(wait2) | scr=ASP/create | ejb=GrassetsFacade.update
[10] ยืนยันใบรับสินทรัพย์ ระดับที่3 | act=confirm | src=ASP(wait2) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
```
### GEN_AS_002
```
[1] สร้างใบโอนย้ายสินทรัพย์ | act=newFrom | src=AST([INITIAL]) | scr=AST/create | ejb=AssetsFacade.update,TransferassetsFacade.create,TransferassetsFacade.update,ApproveFacade.create
[2] อนุมัติใบโอนย้ายสินทรัพย์ | act=approve | src=AST(approvestate) | scr=/ | ejb=AssetsFacade.update,TransferassetsFacade.getWFDIReferenceList,TransferassetsFacade.update
```
### GEN_AS_002_transferassets
```
[1] สร้างใบโอนย้ายสินทรัพย์ | act=newFrom | src=AST([INITIAL]) | scr=AST/create | ejb=TransferassetsFacade.create
[3] อนุมัติใบโอนย้ายสินทรัพย์ | act=confirm | src=AST(new) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบโอนย้ายสินทรัพย์ ระดับที่1 | act=approve | src=AST(approvestate) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList
[7] อนุมัติใบโอนย้ายสินทรัพย์ ระดับทีี่2 | act=approve | src=AST(approvestate) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList
[9] อนุมัติใบโอนย้ายสินททรัพย์ ระดับที่3 | act=approve | src=AST(approvestate) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList
```
### GEN_AS_003
```
[1] สร้างใบขายสินทรัพย์ | act=newFrom | src=ASS([INITIAL]) | scr=ASS/create | ejb=GiassetsFacade.create,GiassetsFacade.update,AssetsFacade.update,ApproveFacade.create
[2] อนุมัติใบขายสินทรัพย์ | act=approve | src=ASS(approvestate) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,AssetsFacade.update
```
### GEN_AS_003_giassets
```
[1] สร้างใบขายสินทรัพย์ | act=newFrom | src=ASS([INITIAL]) | scr=ASS/create | ejb=GiassetsFacade.create
[4] ยืนยันใบขายสินทรัพย์ | act=confirm | src=ASS(new) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update,WFControllerFacade.changeStateWFDIList
[3] แก้ไขใบขายสินทรัพย์ ระดับที่ 1 | act=update | src=ASS(wait) | scr=ASS/create | ejb=GiassetsFacade.update
[5] ยืนยันใบขายสินทรัพย์ ระดับที่ 1 | act=confirm | src=ASS(wait) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update
[6] แก้ไขใบขายสินทรัพย์ ระดับที่ 2 | act=update | src=ASS(wait1) | scr=ASS/create | ejb=GiassetsFacade.update
[8] ยืนยันใบขายสินทรัพย์ ระดับที่ 2 | act=confirm | src=ASS(wait1) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update
[9] แก้ไขใบขายสินทรัพย์ ระดับที่ 3 | act=update | src=ASS(wait2) | scr=ASS/create | ejb=GiassetsFacade.update
[11] ยืนยันใบขายสินทรัพย์ ระดับที่ 3 | act=confirm | src=ASS(wait2) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update
```
### GEN_AS_004
```
[1] สร้างใบยกเลิกสินทรัพย์ | act=newFrom | src=ASR([INITIAL]) | scr=ASR/create | ejb=RetirementassetsFacade.create,AssetsFacade.update,ApproveFacade.create
[2] อนุมัติใบยกเลิกสินทรัพย์ | act=approve | src=ASR(approvestate) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList,AssetsFacade.update
```
### GEN_AS_004_retirementassets
```
[1] สร้างใบยกเลิกสินทรัพย์ | act=newFrom | src=ASR([INITIAL]) | scr=ASR/create | ejb=RetirementassetsFacade.create
[3] อนุมัติใบยกเลิกสินทรัพย์ | act=confirm | src=ASR(success) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบยกเลิกสินทรัพย์ ระดับที่1 | act=approve | src=ASR(approvestate) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList
[8] อนุมัติใบยกเลิกสินทรัพย์ ระดับที่2 | act=approve | src=ASR(approvestate) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList
[10] อนุมัติใบยกเลิกสินทรัพย์ ระดับที่3 | act=approve | src=ASR(approvestate) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList
```
### GEN_AS_005
```
[1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=newFrom | src=ASQ([INITIAL]) | scr=ASQ/create | ejb=RepairrequestassetsFacade.create,ApproveFacade.create
[2] อนุมัติใบแจ้งซ่อมสินทรัพย์ | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
```
### GEN_AS_005_repairrequestassets
```
[1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=newFrom | src=ASQ([INITIAL]) | scr=ASQ/create | ejb=RepairrequestassetsFacade.create
[3] อนุมัติใบแจ้งซ่อมสินทรัย์ | act=confirm | src=ASQ(new) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบแจ้งซ่อมสินทรัย์ ระดับที่1 | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
[7] อนุมัติใบแจ้งซ่อมสินทรัย์ ระดับที่2 | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
[9] อนุมัติใบแจ้งซ่อมสินทรัย์ ระดับที่3 | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
```
### GEN_AS_006
```
[1] สร้างใบซ่อมสินทรัพย์ | act=newFrom | src=ASW([INITIAL]),ASQ(active)@GEN_AS_005 | scr=ASW/create | ejb=RepairassetsFacade.create,WFControllerFacade.changeStateWFDIList
[2] ดำเนินการซ่อมสินทรัพย์ | act=update | src=ASW(new),ASW(wait) | scr=ASW/create | ejb=RepairassetsFacade.update,WFControllerFacade.changeStateWFDIList
[3] ปิดงานซ่อมสินทรัพย์ | act=confirm | src=ASW(active) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### GEN_AS_006_repairassets
```
[1] สร้างใบซ่อมสินทรัพย์ | act=newFrom | src=ASW([INITIAL]),ASQ(active)@GEN_AS_005_repairrequestassets | scr=ASW/create | ejb=RepairassetsFacade.create
[3] ยืนยันใบซ่อมสินทรัพย์ | act=confirm | src=ASW(new) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
[4] แก้ไขใบซ่อมสินทรัพย์ | act=update | src=ASW(active),ASW(active),ASW(active),ASW(active) | scr=ASW/create | ejb=RepairassetsFacade.update
[6] ยืนยันใบซ่อมสินทรัพย์ ระดับที่1 | act=confirm | src=ASW(wait) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
[7] ยืนยันใบซ่อมสินทรัพย์ ระดับที่2 | act=confirm | src=ASW(wait1) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
[8] ยืนยันใบซ่อมสินทรัพย์ ระดับที่3 | act=confirm | src=ASW(wait2) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
[5] ยืนยันใบซ่อมสินทรัพย์ | act=confirm | src=ASW(active) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
```
### GEN_AS_007
```
[1] สร้างใบนำสินทรัพย์ออกนอก | act=newFrom | src=ASO([INITIAL]) | scr=ASO/create | ejb=RequestoutareaassetsFacade.create,AssetsFacade.update,RequestoutareaassetsFacade.update,ApproveFacade.create
[3] ยันยืนรับสินทรัพย์คืน | act=confirm | src=ASO(active),ASO(active) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,RequestoutareaassetsFacade.update,AssetsFacade.update
[2] อนุมัติใบนำสินทรัพย์ออกนอก | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,AssetsFacade.update,RequestoutareaassetsFacade.update
```
### GEN_AS_007_requestoutareaassets
```
[1] สร้างใบนำสินทรัพย์ออกนอก | act=newFrom | src=ASO([INITIAL]) | scr=ASO/create | ejb=RequestoutareaassetsFacade.create
[3] อนุมัติใบนำสินทรัพย์ออกนอก | act=confirm | src=ASO(new) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,ApproveFacade.create
[4] ยันยืนรับสินทรัพย์คืน | act=confirm | src=ASO(active),ASO(active),ASO(active),ASO(active) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
[6] อนุมัติใบนำสินทรัพย์ออกนอก ระดับที่1 | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
[8] อนุมัติใบนำสินทรัพย์ออกนอก ระดับที่2 | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
[9] อนุมัติใบนำสินทรัพย์ออกนอก ระดับที่3 | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
```
### GEN_AS_008
```
[1] สร้างใบตรวจนับสินทรัพย์ | act=newFrom | src=ASC([INITIAL]) | scr=ASC/create | ejb=CountingassetsFacade.create
[2] แก้ไขใบตรวจนับ | act=update | src=ASC(new) | scr=ASC/create | ejb=CountingassetsFacade.update
[3] ยืนยันการตรวจนับ | act=confirm | src=ASC(new) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
```
### GEN_AS_008_countingassets
```
[1] สร้างใบตรวจนับสินทรัพย์ | act=newFrom | src=ASC([INITIAL]) | scr=ASC/create | ejb=CountingassetsFacade.create
[3] ใบตรวจนับสินทรัพย์ | act=confirm | src=ASC(new) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
[4] แก้ไขใบตรวจนับ ระดับที่1 | act=update | src=ASC(wait) | scr=ASC/create | ejb=CountingassetsFacade.update
[5] ยืนยันใบตรวจนับ ระดับที่1 | act=confirm | src=ASC(wait) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
[6] แก้ไขใบตรวจนับ ระดับที่2 | act=update | src=ASC(wait1) | scr=ASC/create | ejb=CountingassetsFacade.update
[7] ยืนยันใบตรวจนับ ระดับที่2 | act=confirm | src=ASC(wait1) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
[8] แก้ไขใบตรวจนับ ระดับที่3 | act=update | src=ASC(wait2) | scr=ASC/create | ejb=CountingassetsFacade.update
[9] ยืนยันใบตรวจนับ ระดับที่3 | act=confirm | src=ASC(wait2) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
```
### GEN_AS_009
```
[1] สร้างใบคำนวณค่าเสื่อม | act=newFrom | src=ASD([INITIAL]) | scr=ASD/create | ejb=DepreciationrunFacade.create
[2] แก้ไขใบคำนวณค่าเสื่อม | act=update | src=ASD(new) | scr=ASD/create | ejb=DepreciationrunFacade.update
[3] ยืนยันใบคำนวณค่าเสื่อม | act=confirm | src=ASD(new) | scr=/ | ejb=DepreciationrunFacade.getWFDIReferenceList
```
### GEN_AS_009_depreciationrun
```
[1] สร้างใบคำนวณค่าเสื่อม | act=newFrom | src=ASD([INITIAL]) | scr=ASD/create | ejb=DepreciationrunFacade.create
[3] ใบคำนวนค่าเสื่อม | act=confirm | src=ASD(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,DepreciationrunFacade.getWFDIReferenceList
[4] แก้ไขใบคำนวนค่าเสื่อม ระดับที่1 | act=update | src=ASD(wait) | scr=ASD/create | ejb=WFControllerFacade.changeStateWFDIList,DepreciationrunFacade.update
[5] ยันยืนใบคำนวนค่าเสื่อมระดับที่1 | act=confirm | src=ASD(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,DepreciationrunFacade.getWFDIReferenceList
[6] แก้ไขใบคำนวนค่าเสื่อม ระดับที่2 | act=update | src=ASD(wait1) | scr=ASD/create | ejb=WFControllerFacade.changeStateWFDIList,DepreciationrunFacade.update
[7] ยันยืนใบคำนวนค่าเสื่อมระดับที่2 | act=confirm | src=ASD(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,DepreciationrunFacade.getWFDIReferenceList
[8] แก้ไขใบคำนวนค่าเสื่อม ระดับที่3 | act=update | src=ASD(wait2) | scr=ASD/create | ejb=WFControllerFacade.changeStateWFDIList,DepreciationrunFacade.update
[9] ยันยืนใบคำนวนค่าเสื่อมระดับที่3 | act=confirm | src=ASD(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,DepreciationrunFacade.getWFDIReferenceList
```
### GEN_AS_010
```
[1] สร้างใบ Adjust Asset | act=newFrom | src=ASJ([INITIAL]) | scr=ASJ/create | ejb=AdjustassetsFacade.create
[2] ยืนยันใบ Adjust Asset | act=confirm | src=ASJ(new) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
```
### GEN_AS_010_adjustassets
```
[1] สร้างใบ Adjust Asset | act=newFrom | src=ASJ([INITIAL]) | scr=ASJ/create | ejb=AdjustassetsFacade.create
[3] ยืนยันใบ Adjust Asset | act=confirm | src=ASJ(new) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
[4] ยืนยันใบ Adjust Asset ระดับที่1 | act=confirm | src=ASJ(wait) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
[5] ยืนยันใบ Adjust Asset ระดับที่2 | act=confirm | src=ASJ(wait1) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
[6] ยืนยันใบ Adjust Asset ระดับที่3 | act=confirm | src=ASJ(wait2) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
```
## GEN_CO

### GEN_CO_001 [General]
```
[1] สร้าง Bankstatement | act=newFrom | src=BST([INITIAL]) | scr=BST/create | ejb=BankstatementFacade.create
[2] ยืนยัน Bankstatement | act=confirm | src=BST(new) | scr=/ | ejb=BankstatementFacade.getWFDIReferenceList
[4] สร้างรายการ Reconcile | act=newFrom | src=BST(active) | scr=BSR/create | ejb=BankreconcileFacade.create
[5] Auto Reconcile | act=confirm | src=BSR(new) | scr=/ | ejb=BankreconcileFacade.getWFDIReferenceList
[6] ยกเลิกรายการ Reconcile | act=confirm | src=BSR(new) | scr=/ | ejb=BankreconcileFacade.getWFDIReferenceList
```
### GEN_CO_002_BudgetUpdate [General]
```
[1] สร้างใบปรับปรุงงบประมาณ | act=newFrom | src=BGU([INITIAL]) | scr=BGU/create | ejb=BudgetupdateFacade.create
[2] ยืนยันใบปรับปรุงงบประมาณ | act=confirm | src=BGU(new) | scr=/ | ejb=BudgetupdateFacade.getWFDIReferenceList
[4] แก้ไขใบปรับปรุงงบประมาณ | act=update | src=BGU(wait) | scr=BGU/create | ejb=BudgetupdateFacade.update
[5] ยืนยันใบปรับปรุงงบประมาณ | act=confirm | src=BGU(wait) | scr=/ | ejb=BudgetupdateFacade.getWFDIReferenceList
```
### GEN_CO_003 [General]
```
[1] สร้างใบบันทึกรายการลงบัญชี Center | act=newFrom | src=GLC([INITIAL]) | scr=GLC/create | ejb=GltxcostcenterFacade.create,GltxcostcenterFacade.update
[2] บันทึกรายการลงบัญชี Center | act=confirm | src=GLC(new) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
[4] แก้ไขรายการลงบัญชี Center | act=update | src=GLC(wait) | scr=GLC/create | ejb=GltxcostcenterFacade.update
[5] บันทึกรายการลงบัญชี Center | act=confirm | src=GLC(wait) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
```
### GEN_CO_004_GLProfitCenter [General]
```
[1] สร้างใบบันทึกรายการลงบัญชี Profit Center | act=newFrom | src=GLP([INITIAL]) | scr=GLP/create | ejb=GltxprofitcenterFacade.create,GltxprofitcenterFacade.update
[2] บันทึกรายการลงบัญชี Profit Center | act=confirm | src=GLP(new) | scr=/ | ejb=GltxprofitcenterFacade.getWFDIReferenceList
[4] แก้ไขรายการลงบัญชี Profit Center | act=update | src=GLP(wait) | scr=GLP/create | ejb=GltxprofitcenterFacade.update
[5] บันทึกรายการลงบัญชี Profit Center | act=confirm | src=GLP(wait) | scr=/ | ejb=GltxprofitcenterFacade.getWFDIReferenceList
```
### GEN_CO_005 [General]
```
[1] สร้างใบปรับปรุงวงเงิน | act=newFrom | src=CDU([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(active3)@GEN_SD_001,OB(active1)@GEN_SD_002,AR(active1)@GEN_FI_005_AR,RV(active1)@GEN_FI_006_RV | scr=CDU/create | ejb=CreditupdateFacade.create
[2] ยืนยันใบปรับปรุงวงเงิน | act=confirm | src=CDU(new) | scr=/ | ejb=CreditupdateFacade.getWFDIReferenceList
[4] แก้ไขใบปรับปรุงวงเงิน | act=update | src=CDU(wait) | scr=CDU/create | ejb=CreditupdateFacade.update
[5] ยืนยันใบปรับปรุงวงเงิน | act=confirm | src=CDU(wait) | scr=/ | ejb=CreditupdateFacade.getWFDIReferenceList
```
### GEN_CO_006_GLInternalOrder [General]
```
[1] ใบบันทึกรายการ InternalOrder | act=newFrom | src=GLI([INITIAL]) | scr=GLI/create | ejb=GltxinternalorderFacade.create
[2] บันทึกรายการ InternalOrder | act=confirm | src=GLI(new) | scr=/ | ejb=GltxinternalorderFacade.getWFDIReferenceList
[4] แก้ไขบันทึกรายการ InternalOrder | act=update | src=GLI(wait) | scr=GLI/create | ejb=GltxinternalorderFacade.update
[5] บันทึกรายการ InternalOrder | act=confirm | src=GLI(wait) | scr=/ | ejb=GltxinternalorderFacade.getWFDIReferenceList
```
### GEN_CO_007_QP [General]
```
[1] Create QP | act=newFrom | src=QP([INITIAL]),PV(success)@GEN_FI_002_PV | scr=QP/create | ejb=QpFacade.create
[2] Auto confirm QP | act=confirm | src=QP(new) | scr=/ | ejb=QpFacade.getWFDIReferenceList
[6] confirm | act=confirm | src=QP(new2) | scr=/ | ejb=QpFacade.getWFDIReferenceList
[7] ปิดรายการ(ไม่จับคู่ Bankreconcile) | act=confirm | src=QP(active1),QP(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,QpFacade.getWFDIReferenceList
[4] Reconcile QP | act=confirm | src=QP(active) | scr=/ | ejb=QpFacade.getWFDIReferenceList
[5] Auto Create Gltx | act=waitstate | src=QP(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_CO_008_QR [General]
```
[1] Create QR | act=newFrom | src=QR([INITIAL]) | scr=QR/create | ejb=QrFacade.create
[2] Auto Confirm QR | act=confirm | src=QR(new) | scr=/ | ejb=QrFacade.getWFDIReferenceList
[6] confirm | act=confirm | src=QR(new2) | scr=/ | ejb=QrFacade.getWFDIReferenceList
[7] ปิดรายการ(ไม่จับคู่ Bankreconcile) | act=confirm | src=QR(active1),QR(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,QrFacade.getWFDIReferenceList
[4] Reconcile QR | act=confirm | src=QR(active) | scr=/ | ejb=QrFacade.getWFDIReferenceList
[5] Auto Create Gltx | act=waitstate | src=QR(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_CO_009_SpecialLedger_CostCenter [General]
```
[1] สร้างใบบันทึกรายตัวแบบพิเศษ CostCenter | act=newFrom | src=SLC([INITIAL]) | scr=SLC/create | ejb=SpecialledgercostcenterupdateFacade.create
[2] บันทึกรายตัวแบบพิเศษ CostCenter | act=confirm | src=SLC(new) | scr=/ | ejb=SpecialledgercostcenterupdateFacade.getWFDIReferenceList
[5] แก้ไขใบบันทึกรายตัวแบบพิเศษ CostCenter | act=update | src=SLC(wait) | scr=SLC/create | ejb=SpecialledgercostcenterupdateFacade.update
[4] บันทึกรายตัวแบบพิเศษ CostCenter | act=confirm | src=SLC(wait) | scr=/ | ejb=SpecialledgercostcenterupdateFacade.getWFDIReferenceList
```
### GEN_CO_010_SpecialLedger_ProfitCenter [General]
```
[1] สร้างใบบันทึกรายตัวแบบพิเศษ ProfitCenter | act=newFrom | src=SLP([INITIAL]) | scr=SLP/create | ejb=SpecialledgerprofitcenterupdateFacade.create
[2] บันทึกรายตัวแบบพิเศษ ProfitCenter | act=confirm | src=SLP(new) | scr=/ | ejb=SpecialledgerprofitcenterupdateFacade.getWFDIReferenceList
[5] แก้ไขใบบันทึกรายตัวแบบพิเศษ ProfitCenter | act=update | src=SLP(wait) | scr=SLP/create | ejb=SpecialledgerprofitcenterupdateFacade.update
[4] บันทึกรายตัวแบบพิเศษ ProfitCenter | act=confirm | src=SLP(wait) | scr=/ | ejb=SpecialledgerprofitcenterupdateFacade.getWFDIReferenceList
```
## GEN_CR

### GEN_CR_001_PeriodLock
```
[1] Lock ห้ามแก้ไขข้อมูล | act=newFrom | src=LCK([INITIAL]) | scr=LCK/create | ejb=PeriodlockFacade.create
[2] Lock ห้ามแก้ไขข้อมูล (Auto | act=confirm | src=LCK(new) | scr=/ | ejb=PeriodlockFacade.getWFDIReferenceList
```
## GEN_FI

### GEN_FI_001_AP [General]
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP([INITIAL]),PO(active2)@GEN_PC_003,PO(active2AR)@GEN_PC_003,PO(active2ARC)@GEN_PC_003,PO(active3)@GEN_PC_003,PO(active3AR)@GEN_PC_003,PO(active3ARC)@GEN_PC_003,PO(active3AP)@GEN_PC_003,IB(active1)@GEN_PC_005,IB(active1AP)@GEN_PC_005,PO(active1)@GEN_PC_003,IB(active1AP_R)@GEN_PC_005,IB(active1AP_RC)@GEN_PC_005 | scr=AP/create | ejb=ApFacade.create
[2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP(new) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP(wait) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[5] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รอบันทึกใบกำกับภาษี | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] รอบันทึกรายการลงบัญชี | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] บันทึกรายตัว | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[10] แก้ไขใบตั้งเจ้าหนี้ | act=update | src=AP(wait) | scr=AP/create | ejb=ApFacade.update
[9] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP(active1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[11] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_001_AP1 [General]
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP1([INITIAL]),PO(active3)@GEN_PC_003,PO(active1)@GEN_PC_003,PO(active1P)@GEN_PC_003,PO(active3P)@GEN_PC_003 | scr=AP1/create | ejb=ApFacade.create,ApFacade.update,WFControllerFacade.changeStateWFDIList
[2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP1(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP1
[4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP1(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP1
[7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP1(wait) | scr=AP1/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP1(wait) | scr=AP1/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP1
[5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP1(active1),AP1(active1),AP1(active1),AP1(active1),AP1(active1),AP1(active1P),AP1(active1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP1(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP1
[11] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP1(wait1) | scr=AP1/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP1(wait1) | scr=AP1/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP1
[13] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP1(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP1
[15] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP1(wait2) | scr=AP1/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP1(wait2) | scr=AP1/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP1
[18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP1(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[19] รอใบกำกับภาษี | act=waitstate | src=AP1(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[20] รอบันทึกรายการลงบัญชี | act=waitstate | src=AP1(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP1(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_001_AP2 [General]
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP2([INITIAL]),PO(active2)@GEN_PC_003,PO(active5)@GEN_PC_003,PO(successIB)@GEN_PC_003,PO(active2P)@GEN_PC_003,PO(active5P)@GEN_PC_003,PO(successIBP)@GEN_PC_003 | scr=AP2/create | ejb=ApFacade.create,ApFacade.update
[2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP2(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP2(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP2(wait) | scr=AP2/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP2(wait) | scr=AP2/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP2(active),AP2(active),AP2(active),AP2(active),AP2(active),AP2(activeP),AP2(active) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP2(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[11] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP2(wait1) | scr=AP2/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP2(wait1) | scr=AP2/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[13] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP2(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[15] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP2(wait2) | scr=AP2/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP2(wait2) | scr=AP2/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP2(active) | scr=/ | ejb=WFControllerFacade.waitstate
[19] รอใบกำกับภาษี | act=waitstate | src=AP2(active) | scr=/ | ejb=WFControllerFacade.waitstate
[20] รอบันทึกรายการลงบัญชี | act=waitstate | src=AP2(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP2(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_001_AP3
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP3([INITIAL]),IB(active1)@GEN_PC_005,IB(active1P)@GEN_PC_005,IB(active3)@GEN_PC_005 | scr=AP3/create | ejb=ApFacade.create
[3] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP3(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
[4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP3(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
[7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP3(wait) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP3(wait) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP3
[5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP3(active),AP3(active),AP3(active),AP3(active),AP3(active),AP3(activeP),AP3(active) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[10] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP3(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
[9] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP3(wait1) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[11] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP3(wait1) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP3
[12] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP3(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
[13] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP3(wait2) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[14] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP3(wait2) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP3
[15] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP3(active) | scr=/ | ejb=WFControllerFacade.waitstate
[16] รอใบกำกับภาษี | act=waitstate | src=AP3(active) | scr=/ | ejb=WFControllerFacade.waitstate
[17] แก้ไขใบกำกับภาษี | act=update | src=AP3(successT),AP3(activeT) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP3(success3) | scr=/ | ejb=WFControllerFacade.waitstate
[18] แก้ไขใบกำกับภาษี | act=update | src=AP3(success3T) | scr=AP3/create | ejb=ApFacade.update
```
### GEN_FI_001_AP4 [General]
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP4([INITIAL]),IB(active1)@GEN_PC_005,IB(active1P)@GEN_PC_005 | scr=AP4/create | ejb=ApFacade.create,ApFacade.update,WFControllerFacade.changeStateWFDIList
[2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP4(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP4(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP4(wait) | scr=AP4/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP4(wait) | scr=AP4/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP4(active1),AP4(active1),AP4(active1),AP4(active1),AP4(active1),AP4(active1P),AP4(active1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP4(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[11] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP4(wait1) | scr=AP4/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP4(wait1) | scr=AP4/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[13] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP4(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[15] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP4(wait2) | scr=AP4/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP4(wait2) | scr=AP4/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[19] รอใบกำกับภาษี | act=waitstate | src=AP4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[20] รอบันทึกรายการลงบัญชี | act=waitstate | src=AP4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP4(success2) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_001_AP5 [General]
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP5([INITIAL]),IB5(active2)@GEN_PC_006,IB5(active2P)@GEN_PC_006 | scr=AP5/create | ejb=ApFacade.create,ApFacade.update,WFControllerFacade.changeStateWFDIList
[2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP5(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP5
[4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP5(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP5
[7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP5(wait) | scr=AP5/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP5(wait) | scr=AP5/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP5
[5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP5(active1),AP5(active1),AP5(active1),AP5(active1),AP5(active1),AP5(active1P),AP5(active1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP5(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP5
[11] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP5(wait1) | scr=AP5/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP5(wait1) | scr=AP5/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP5
[13] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP5(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP5
[15] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP5(wait2) | scr=AP5/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP5(wait2) | scr=AP5/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP5
[18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP5(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[19] รอใบกำกับภาษี | act=waitstate | src=AP5(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[20] รอบันทึกรายการลงบัญชี | act=waitstate | src=AP5(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP5(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_001_AP6 [General]
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP6([INITIAL]) | scr=AP6/create | ejb=ApFacade.create,ApFacade.update
[2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP6(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP6(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP6(wait) | scr=AP6/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP6(wait) | scr=AP6/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP6(active),AP6(active),AP6(active),AP6(active),AP6(active),AP6(activeP),AP6(active) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP6(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[11] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP6(wait1) | scr=AP6/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP6(wait1) | scr=AP6/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[13] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP6(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList
[15] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP6(wait2) | scr=AP6/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP6(wait2) | scr=AP6/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP6(active) | scr=/ | ejb=WFControllerFacade.waitstate
[19] รอใบกำกับภาษี | act=waitstate | src=AP6(active) | scr=/ | ejb=WFControllerFacade.waitstate
[20] รอบันทึกรายการลงบัญชี | act=waitstate | src=AP6(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP6(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_001_AP7 [General]
```
[1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP7([INITIAL]),PO(active3)@GEN_PC_003,PO(active3P)@GEN_PC_003,PO(successAP1)@GEN_PC_003,PO(successAP1P)@GEN_PC_003,VOR1(active)@GEN_GGW_OverdueOrder_AP7 | scr=AP7/create | ejb=ApFacade.create,ApFacade.update
[2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP7(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP7
[4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP7(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP7
[7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP7(wait) | scr=AP7/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP7(wait) | scr=AP7/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP7
[5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP7(active),AP7(active),AP7(active),AP7(active),AP7(active),AP7(active),AP7(activeP) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP7(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP7
[11] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP7(wait1) | scr=AP7/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP7(wait1) | scr=AP7/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP7
[13] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP7(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP7
[15] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP7(wait2) | scr=AP7/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP7(wait2) | scr=AP7/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP7
[18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP7(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP7(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_002_PV [General]
```
[1] สร้างใบสั่งจ่าย | act=newFrom | src=PV([INITIAL]),AP1(active1)@GEN_FI_001_AP1,AP1(active1P)@GEN_FI_001_AP1,AP4(active1)@GEN_FI_001_AP4,AP4(active1P)@GEN_FI_001_AP4,AP2(active)@GEN_FI_001_AP2,AP2(activeP)@GEN_FI_001_AP2,AP3(active)@GEN_FI_001_AP3,AP3(activeP)@GEN_FI_001_AP3,AP6(active)@GEN_FI_001_AP6,AP6(activeP)@GEN_FI_001_AP6,AP7(active)@GEN_FI_001_AP7,AP7(activeP)@GEN_FI_001_AP7,AR5(active)@GEN_FI_005_AR5,AR5(activeP)@GEN_FI_005_AR5,AP3(activeT)@GEN_FI_001_AP3,AR1(success1)@GEN_FI_005_AR1,NTG(active3)@GEN_GGW_NettingTrade,AP1(active1_sellstock)@GEN_FI_001_AP1 | scr=PV/create | ejb=PvFacade.create,PvFacade.update
[2] ยืนยันใบสั่งจ่าย | act=confirm | src=PV(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PvFacade.getWFDIReferenceList
[4] แก้ไขใบสั่งจ่าย | act=update | src=PV(new1) | scr=PV/create | ejb=WFControllerFacade.changeStateWFDIList,PvFacade.update
[5] ยืนยันใบสั่งจ่าย | act=confirm | src=PV(new1),PV(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PvFacade.getWFDIReferenceList,ApproveFacade.create
[14] ยืนยันใบสั่งจ่าย | act=confirm | src=PV(new2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PvFacade.getWFDIReferenceList
[15] แก้ไขใบสั่งจ่าย | act=update | src=PV(new2) | scr=PV/create | ejb=PvFacade.update
[6] อนุมัติใบสั่งจ่ายโดยผู้มีอำนาจคนที่ 1 | act=approve | src=PV(approvestate) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[8] อนุมัติใบสั่งจ่าย | act=confirm | src=PV(active),PV(active),PV(active),PV(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.getWFDIReferenceList
[7] อนุมัติใบสั่งจ่ายโดยผู้มีอำนาจคนที่ 2 | act=approve | src=PV(approvestate) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[9] อนุมัติใบสั่งจ่ายระดับที่1 | act=approve | src=PV(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PvFacade.getWFDIReferenceList,ApproveFacade.create
[10] อนุมัติใบสั่งจ่ายระดับที่2 | act=approve | src=PV(approvestate) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[11] สร้างใบกำกับภาษีซื้อ | act=confirm | src=PV(active1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.getWFDIReferenceList,ApproveFacade.remove
[13] Reconcileครบ | act=waitstate | src=PV(success),PV(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[12] แก้ไขใบกำกับภาษีซื้อ | act=update | src=PV(activePTX) | scr=PV/create | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.update
[17] แก้ไขใบกำกับ (Reconcileครบ) | act=update | src=PV(success1) | scr=PV/create | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.update
```
### GEN_FI_003_PMR [General]
```
[1] สร้างใบรับวางบิล | act=newFrom | src=PMR([INITIAL]),PTX(active)@GEN_FI_004_Purchase_TaxInvoice,PTX(activeS)@GEN_FI_004_Purchase_TaxInvoice,PTX(activeTS)@GEN_FI_004_Purchase_TaxInvoice,PTX(activeT)@GEN_FI_004_Purchase_TaxInvoice | scr=PMR/create | ejb=PmrFacade.create
[2] ยืนยันใบรับวางบิล | act=confirm | src=PMR(new) | scr=/ | ejb=PmrFacade.getWFDIReferenceList
[4] ยืนยันใบรับวางบิล | act=confirm | src=PMR(wait) | scr=/ | ejb=PmrFacade.getWFDIReferenceList
```
### GEN_FI_004_Purchase_TaxInvoice
```
[1] สร้างใบกำกับภาษีซื้อ | act=newFrom | src=PTX([INITIAL]),IB(active2)@GEN_PC_005 | scr=PTX/create | ejb=WFControllerFacade.changeStateWFDIList,PurchasetaxinvoiceFacade.create
[2] ยืนยันใบกำกับภาษีซื้อ | act=confirm | src=PTX(new) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList,PurchasetaxinvoiceFacade.update
[4] ยืนยันใบกำกับภาษีซื้อ | act=confirm | src=PTX(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PurchasetaxinvoiceFacade.getWFDIReferenceList
[6] ยืนยันใบกำกับภาษีซื้อ | act=confirm | src=PTX(wait1),PTX(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PurchasetaxinvoiceFacade.getWFDIReferenceList
[5] แก้ไขใบกำกับภาษีซื้อ | act=update | src=PTX(wait) | scr=PTX/create | ejb=PurchasetaxinvoiceFacade.update
```
### GEN_FI_005_AR [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR([INITIAL]),IB(active1)@GEN_PC_005,SO(active2)@GEN_SD_001,SO(active2AR)@GEN_SD_001,SO(active2ARC)@GEN_SD_001,SO(active3)@GEN_SD_001,SO(active3AR)@GEN_SD_001,SO(active3AP)@GEN_SD_001,OB(active1)@GEN_SD_002,OB(active1AR)@GEN_SD_002,OB(active2)@GEN_SD_002,OB(active2AP)@GEN_SD_002,SO(active3ARC)@GEN_SD_001,IB(active1AP)@GEN_PC_005,IB(active1AP_R)@GEN_PC_005,IB(active1AP_RC)@GEN_PC_005 | scr=AR/create | ejb=ArFacade.create
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR(wait) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[5] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รอบันทึกใบกำกับภาษี | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] รอบันทึกรายการลงบัญชี | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] บันทึกรายตัว | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[10] แก้ไขใบตั้งลูกหนี้ | act=update | src=AR(wait) | scr=AR/create | ejb=ArFacade.update
[9] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR(active1) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[11] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR1 [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR1([INITIAL]),SO(active1)@GEN_SD_001,SO(active1P)@GEN_SD_001,SO(active3)@GEN_SD_001,SO(active3P)@GEN_SD_001 | scr=AR1/create | ejb=ArFacade.create,ArFacade.update,WFControllerFacade.changeStateWFDIList
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR1(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR1(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR1(wait) | scr=AR1/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR1(wait) | scr=AR1/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR1(active1),AR1(active1),AR1(active1),AR1(active1),AR1(active1),AR1(active1),AR1(active1P) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR1(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR1(wait1) | scr=AR1/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR1(wait1) | scr=AR1/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR1(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR1(wait2) | scr=AR1/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR1(wait2) | scr=AR1/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[18] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR1(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR1(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR2 [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR2([INITIAL]),SO(active2)@GEN_SD_001,SO(active2P)@GEN_SD_001,SO(active5)@GEN_SD_001,SO(active5P)@GEN_SD_001,SO(successOB)@GEN_SD_001,SO(successOBP)@GEN_SD_001 | scr=AR2/create | ejb=ArFacade.create,ArFacade.update
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR2(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR2(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR2(wait) | scr=AR2/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR2(wait) | scr=AR2/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR2(active),AR2(active),AR2(active),AR2(active),AR2(active),AR2(active),AR2(activeP) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR2(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR2(wait1) | scr=AR2/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR2(wait1) | scr=AR2/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR2(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR2(wait2) | scr=AR2/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR2(wait2) | scr=AR2/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[18] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR2(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR2(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR3 [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR3([INITIAL]),OB(active1)@GEN_SD_002_Outbound,OB(active1P)@GEN_SD_002_Outbound | scr=AR3/create | ejb=ArFacade.create
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR3(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.changeStateParentAR3
[4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR3(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR3
[7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR3(wait) | scr=AR3/create | ejb=ArFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR3(wait) | scr=AR3/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR3
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR3(active),AR3(active),AR3(active),AR3(active),AR3(active),AR3(active),AR3(activeP) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR3(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR3
[11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR3(wait1) | scr=AR3/create | ejb=ArFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR3(wait1) | scr=AR3/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR3
[13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR3(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR3
[15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR3(wait2) | scr=AR3/create | ejb=ArFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR3(wait2) | scr=AR3/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR3
[18] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR3(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR3(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR4 [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR4([INITIAL]),OB(active1)@GEN_SD_002_Outbound,OB(active1P)@GEN_SD_002_Outbound,OB(active2)@GEN_SD_002_Outbound,OB(active2P)@GEN_SD_002_Outbound | scr=AR4/create | ejb=ArFacade.create,ArFacade.update,WFControllerFacade.changeStateWFDIList
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR4(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList,ArFacade.update
[4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR4(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR4(wait) | scr=AR4/create | ejb=ArFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR4(wait) | scr=AR4/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR4(active1),AR4(active1),AR4(active1),AR4(active1),AR4(active1),AR4(active1),AR4(active1P) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR4(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR4(wait1) | scr=AR4/create | ejb=ArFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR4(wait1) | scr=AR4/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR4(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR4(wait2) | scr=AR4/create | ejb=ArFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR4(wait2) | scr=AR4/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[18] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR4(success2) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR4_copy [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR4([INITIAL]),OB(active1)@GEN_SD_002,OB(active1AR)@GEN_SD_002,OB(active2)@GEN_SD_002,OB(active2AP)@GEN_SD_002 | scr=AR4/create | ejb=ArFacade.create
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR4(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR4(wait) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[5] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รอบันทึกใบกำกับภาษี | act=waitstate | src=AR4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] รอบันทึกรายการลงบัญชี | act=waitstate | src=AR4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] บันทึกรายตัว | act=waitstate | src=AR4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[10] แก้ไขใบตั้งลูกหนี้ | act=update | src=AR4(wait) | scr=AR4/create | ejb=ArFacade.update
[9] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR4(active1) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[11] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR4(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR5 [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR5([INITIAL]),OB5(active2)@GEN_SD_006,OB5(active2P)@GEN_SD_006,OB5(active1CN)@GEN_SD_006,OB5(active2CN)@GEN_SD_006 | scr=AR5/create | ejb=ArFacade.create,WFControllerFacade.changeStateWFDIList,ArFacade.update
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR5(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
[4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR5(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
[7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR5(wait) | scr=AR5/create | ejb=ArFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR5(wait) | scr=AR5/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR5(active),AR5(active),AR5(active),AR5(active),AR5(active),AR5(active),AR5(activeP) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR5(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
[11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR5(wait1) | scr=AR5/create | ejb=ArFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR5(wait1) | scr=AR5/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
[13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR5(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
[15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR5(wait2) | scr=AR5/create | ejb=ArFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR5(wait2) | scr=AR5/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
[18] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR5(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR5(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR6 [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR6([INITIAL]) | scr=AR6/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.create,ArFacade.update
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR6(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR6(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR6(wait) | scr=AR6/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR6(wait) | scr=AR6/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR6(active),AR6(active),AR6(active),AR6(active),AR6(active),AR6(active),AR6(activeP) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR6(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR6(wait1) | scr=AR6/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR6(wait1) | scr=AR6/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR6(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList
[15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR6(wait2) | scr=AR6/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR6(wait2) | scr=AR6/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[18] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR6(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR6(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_005_AR7 [General]
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR7([INITIAL]),SO(active3)@GEN_SD_001,SO(active3P)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(successAR1P)@GEN_SD_001,VOR(active)@GEN_GGW_OverdueOrder | scr=AR7/create | ejb=ArFacade.create,ArFacade.update
[2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR7(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
[4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR7(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
[7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR7(wait) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR7(wait) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR7
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR7(active),AR7(active),AR7(active),AR7(active),AR7(active),AR7(active),AR7(activeP) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR7(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
[11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR7(wait1) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR7(wait1) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR7
[13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR7(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
[15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR7(wait2) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
[16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR7(wait2) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR7
[18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AR7(active) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR7(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_006_RV [General]
```
[1] สร้างใบรับเงิน | act=newFrom | src=RV([INITIAL]),AR3(active)@GEN_FI_005_AR3,AR3(activeP)@GEN_FI_005_AR3,AR1(active1)@GEN_FI_005_AR1,AR1(active1P)@GEN_FI_005_AR1,AR6(active)@GEN_FI_005_AR6,AR6(activeP)@GEN_FI_005_AR6,CLR(active)@GEN_FI_007_CLR,AR7(active)@GEN_FI_005_AR7,AR7(activeP)@GEN_FI_005_AR7,AP5(active1)@GEN_FI_001_AP5,AP5(active1P)@GEN_FI_001_AP5,AR4(active1)@GEN_FI_005_AR4,AR4(active1P)@GEN_FI_005_AR4,AR2(active)@GEN_FI_005_AR2,AR2(activeP)@GEN_FI_005_AR2,AP1(success1)@GEN_FI_001_AP1,AP5(activeP)@GEN_FI_001_AP5,NTG(active2)@GEN_GGW_NettingTrade | scr=RV/create | ejb=RvFacade.create,RvFacade.update
[2] ยืนยันใบรับเงิน | act=confirm | src=RV(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,RvFacade.getWFDIReferenceList,RvFacade.update,PluginControllerFacade.UpdateAPNettingAllUndo
[4] ยืนยันใบรับเงิน | act=confirm | src=RV(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PluginControllerFacade.UpdateAPNettingAllUndo,RvFacade.getWFDIReferenceList,PluginControllerFacade.UpdateAPNettingAll
[11] แก้ไขใบรับเงิน | act=update | src=RV(new1) | scr=RV/create | ejb=RvFacade.update
[5] รอปรับปรุงหนี้ | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] รอบันทึกรายการภาษี | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] รอ BankReconcile | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] รอบันทึกรายการลงบัญชี | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[9] บันทึกรายตัว | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[13] แก้ไขเลขที่ใบภาษีเงินได้หัก ณ ที่จ่าย | act=update | src=RV(active2) | scr=RV/create | ejb=RvFacade.update
```
### GEN_FI_007_CLR [General]
```
[1] สร้างใบวางบิล | act=newFrom | src=CLR([INITIAL]),STX(active)@GEN_FI_008_Sales_TaxInvoice,STX(activeT)@GEN_FI_008_Sales_TaxInvoice,STX(activeTS)@GEN_FI_008_Sales_TaxInvoice,STX(activeS)@GEN_FI_008_Sales_TaxInvoice | scr=CLR/create | ejb=WFControllerFacade.changeStateWFDIList,ClrFacade.create
[2] ยืนยันใบวางบิล | act=confirm | src=CLR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClrFacade.getWFDIReferenceList
[4] ยืนยันใบวางบิล | act=confirm | src=CLR(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClrFacade.getWFDIReferenceList
```
### GEN_FI_008_Sales_TaxInvoice
```
[1] สร้างใบกำกับภาษีขาย | act=newFrom | src=STX([INITIAL]),AR5(active1)@GEN_FI_005_AR5,AR4(active)@GEN_FI_005_AR4 | scr=STX/create | ejb=WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.create,SalestaxinvoiceFacade.update
[2] ยืนยันใบกำกับภาษีขาย | act=confirm | src=STX(new) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.update
[4] แก้ไขใบกำกับภาษีขาย | act=update | src=STX(wait1) | scr=STX/create | ejb=SalestaxinvoiceFacade.update
[5] ยืนยันใบกำกับภาษีขาย | act=confirm | src=STX(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.getWFDIReferenceList,SalestaxinvoiceFacade.update
[6] confirm | act=confirm | src=STX(wait2),STX(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentSTX
```
### GEN_FI_009 [General]
```
[1] สร้างใบปรับปรุงหนี้ | act=newFrom | src=CE([INITIAL]),AP(active)@GEN_FI_001_AP,AP(active1)@GEN_FI_001_AP,AP(active2)@GEN_FI_001_AP,AR(active)@GEN_FI_005_AR,AR(active1)@GEN_FI_005_AR,AR(active2)@GEN_FI_005_AR | scr=CE/create | ejb=ClearingFacade.create
[2] ยืนยันใบปรับปรุงหนี้ | act=confirm | src=CE(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
[4] อนุมัติใบปรับปรุงหนี้ | act=approve | src=CE(approvestate) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
```
### GEN_FI_009_Clearing [General]
```
[1] สร้างใบปรับปรุงหนี้ | act=newFrom | src=CE([INITIAL]) | scr=CE/create | ejb=ClearingFacade.create
[2] ยืนยันใบปรับปรุงหนี้ | act=confirm | src=CE(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบปรับปรุงหนี้ | act=approve | src=CE(approvestate) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
```
### GEN_FI_009_Clearing_AP [General]
```
[1] สร้างใบปรับปรุงหนี้ | act=newFrom | src=CAP([INITIAL]) | scr=CAP/create | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.create
[2] ยืนยันใบปรับปรุงหนี้ | act=confirm | src=CAP(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.getWFDIReferenceList,ApproveFacade.create
[5] ยืนยันใบปรับปรุงหนี้ | act=approve | src=CAP(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.getWFDIReferenceList
```
### GEN_FI_009_Clearing_AR [General]
```
[1] สร้างใบปรับปรุงหนี้ | act=newFrom | src=CAR([INITIAL]) | scr=CAR/create | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.create
[2] ยืนยันใบปรับปรุงหนี้ | act=confirm | src=CAR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.getWFDIReferenceList,ApproveFacade.create
[5] ยืนยันใบปรับปรุงหนี้ | act=approve | src=CAR(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.getWFDIReferenceList
```
### GEN_FI_010_Settlement [General]
```
[1] สร้างใบปิดรายการหนี้ | act=newFrom | src=STM([INITIAL]),AP(active)@GEN_FI_001_AP,AP(active1)@GEN_FI_001_AP,AP(active2)@GEN_FI_001_AP,AR(active)@GEN_FI_005_AR,AR(active1)@GEN_FI_005_AR,AR(active2)@GEN_FI_005_AR | scr=STM/create | ejb=SettlementFacade.create
[2] ยืนยันใบปิดรายการหนี้ | act=confirm | src=STM(new) | scr=/ | ejb=SettlementFacade.getWFDIReferenceList,ApproveFacade.create
[4] แก้ไขใบปิดรายการหนี้ | act=update | src=STM(wait) | scr=STM/create | ejb=SettlementFacade.update
[6] อนุมัติใบปิดรายการหนี้ | act=approve | src=STM(approvestate) | scr=/ | ejb=SettlementFacade.getWFDIReferenceList
[7] รอปรับปรุงหนี้ | act=waitstate | src=STM(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_011_ARUpdate [General]
```
[1] สร้างใบบันทึกลูกหนี้รายตัว | act=newFrom | src=ARU([INITIAL]) | scr=ARU/create | ejb=ArsubledgerupdateFacade.create
[2] ยืนยันใบบันทึกลูกหนี้รายตัว | act=confirm | src=ARU(new) | scr=/ | ejb=ArsubledgerupdateFacade.getWFDIReferenceList
[4] ยืนยันใบบันทึกลูกหนี้ | act=confirm | src=ARU(wait) | scr=/ | ejb=ArsubledgerupdateFacade.getWFDIReferenceList
```
### GEN_FI_012_APUpdate [General]
```
[1] สร้างใบบันทึกเจ้าหนี้รายตัว | act=newFrom | src=APU([INITIAL]) | scr=APU/create | ejb=ApsubledgerupdateFacade.create
[2] ยืนยันใบบันทึกเจ้าหนี้รายตัว | act=confirm | src=APU(new) | scr=/ | ejb=ApsubledgerupdateFacade.getWFDIReferenceList
[4] ยืนยันใบบันทึกเจ้าหนี้รายตัว | act=confirm | src=APU(wait) | scr=/ | ejb=ApsubledgerupdateFacade.getWFDIReferenceList
```
### GEN_FI_013_Apmedium
```
[1] สร้างรายการจ่ายเงิน | act=newFrom | src=APM([INITIAL]),PV(active1)@GEN_FI_002_PV | scr=APM/create | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.create
[2] ยืนยันรายการชำระเงิน | act=confirm | src=APM(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.getWFDIReferenceList
[4] รอ Bank Reconcile | act=waitstate | src=APM(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันรายการชำระเงิน | act=confirm | src=APM(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.getWFDIReferenceList
[7] ปิดReconcile Manual | act=confirm | src=APM(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.getWFDIReferenceList
```
### GEN_FI_014_Armedium
```
[1] สร้างรายการรับเงิน | act=newFrom | src=ARM([INITIAL]),RV(active1)@GEN_FI_006_RV | scr=ARM/create | ejb=ArmediumFacade.create
[2] ยืนยันรายการรับเงิน | act=confirm | src=ARM(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArmediumFacade.getWFDIReferenceList
[4] รอ Bank Reconcile | act=waitstate | src=ARM(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยืนยันรายการรับเงิน | act=confirm | src=ARM(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArmediumFacade.getWFDIReferenceList
[7] ปิดReconcile Manual | act=confirm | src=ARM(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArmediumFacade.getWFDIReferenceList
```
### GEN_FI_015_Taxtx
```
[1] สร้างใบภาษีหัก ณ ที่จ่าย | act=newFrom | src=WHT([INITIAL]) | scr=WHT/create | ejb=TaxtxFacade.create
[2] ยืนยันใบภาษีหัก ณ ที่จ่าย | act=confirm | src=WHT(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TaxtxFacade.getWFDIReferenceList
[4] ยืนยันใบภาษีหัก ณ ที่จ่าย | act=confirm | src=WHT(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TaxtxFacade.getWFDIReferenceList
[5] รอสร้างรายการภาษีหัก ณ ที่จ่าย | act=waitstate | src=WHT(active) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบภาษีหัก ณ ที่จ่าย | act=update | src=WHT(wait) | scr=WHT/create | ejb=TaxtxFacade.update
[10] ยืนยันใบภาษีหัก ณ ที่จ่าย | act=confirm | src=WHT(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TaxtxFacade.getWFDIReferenceList
[15] แก้ไขใบภาษีหัก ณ ที่จ่าย | act=update | src=WHT(wait1) | scr=WHT/create | ejb=TaxtxFacade.update
```
### GEN_FI_018_ChangeSTX
```
[1] สร้างใบแก้ไขใบกำกับภาษีขาย | act=newFrom | src=CSTX([INITIAL]) | scr=CSTX/create | ejb=ChangesalestaxinvoiceFacade.create
[2] autoยืนยันใบแก้ไขใบกำกับภาษีขาย | act=confirm | src=CSTX(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ChangesalestaxinvoiceFacade.getWFDIReferenceList
[4] แก้ไขใบแก้ไขใบกำกับภาษีขาย | act=update | src=CSTX(wait) | scr=CSTX/create | ejb=WFControllerFacade.changeStateWFDIList,ChangesalestaxinvoiceFacade.update
[5] ยืนยันใบแก้ไขใบกำกับภาษีขาย | act=confirm | src=CSTX(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ChangesalestaxinvoiceFacade.getWFDIReferenceList
```
### GEN_FI_019_TransferPayment [General]
```
[1] สร้างเอกสารการโอนเงิน | act=newFrom | src=MTR([INITIAL]) | scr=MTR/create | ejb=TransferpaymentFacade.create
[2] ยืนยันใบโอนเงิน(auto) | act=confirm | src=MTR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferpaymentFacade.getWFDIReferenceList
[4] แก้ไขใบโอนเงิน | act=update | src=MTR(new1) | scr=MTR/create | ejb=TransferpaymentFacade.update
[5] ยืนยันใบโอนเงิน | act=confirm | src=MTR(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferpaymentFacade.getWFDIReferenceList
[7] ยืนยันใบโอนเงิน(auto) | act=confirm | src=MTR(new2),MTR(new2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferpaymentFacade.getWFDIReferenceList,ApproveFacade.create
[6] อนุมัติใบโอนเงินอัตโนมัติ | act=confirm | src=MTR(active),MTR(active),MTR(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,TransferpaymentFacade.getWFDIReferenceList,TransferpaymentFacade.update
[10] อนุมัติใบโอนเงินโดยผู้มีอำนาจคนที่ 1 | act=approve | src=MTR(approvestate) | scr=/ | ejb=TransferpaymentFacade.getWFDIReferenceList
[12] อนุมัติใบโอนเงินโดยผู้มีอำนาจคนที่ 2 | act=approve | src=MTR(approvestate) | scr=/ | ejb=TransferpaymentFacade.getWFDIReferenceList
[8] Reconcileครบ | act=waitstate | src=MTR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_FI_020_CREATE_STX
```
[1] create STX | act=newFrom | src=AR3([INITIAL]) | scr=AR3/create | ejb=ArFacade.create
[3] confirm | act=confirm | src=AR3(redo_stx) | scr=/ | ejb=ArFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### GEN_FI_021_APSpecialUpdate [General]
```
[1] สร้างใบบันทึกเจ้าหนี้รายตัวพิเศษ | act=newFrom | src=APSU([INITIAL]) | scr=APSU/create | ejb=ApspecialsubledgerupdateFacade.create
[2] ยืนยันใบบันทึกเจ้าหนี้รายตัวพิเศษ | act=confirm | src=APSU(new) | scr=/ | ejb=ApspecialsubledgerupdateFacade.getWFDIReferenceList
[4] ยืนยันใบบันทึกเจ้าหนี้รายตัวพิเศษ | act=confirm | src=APSU(wait) | scr=/ | ejb=ApspecialsubledgerupdateFacade.getWFDIReferenceList
```
### GEN_FI_022_ARSpecialUpdate [General]
```
[1] สร้างใบบันทึกลูกหนี้รายตัวพิเศษ | act=newFrom | src=ARSU([INITIAL]) | scr=ARSU/create | ejb=ArspecialsubledgerupdateFacade.create
[2] ยืนยันใบบันทึกลูกหนี้รายตัวพิเศษ | act=confirm | src=ARSU(new) | scr=/ | ejb=ArspecialsubledgerupdateFacade.getWFDIReferenceList
[4] ยืนยันใบบันทึกลูกหนี้พิเศษ | act=confirm | src=ARSU(wait) | scr=/ | ejb=ArspecialsubledgerupdateFacade.getWFDIReferenceList
```
## GEN_GGW

### GEN_GGW_001_QUOTATION
```
[1] สร้างเอกสารใบเสนอราคา | act=newFrom | src=QT([INITIAL]) | scr=QT/create | ejb=QuotationFacade.create
[2] ยืนยันใบเสนอราคา (auto) | act=confirm | src=QT(new) | scr=/ | ejb=QuotationFacade.getWFDIReferenceList
[4] แก้ไขใบเสนอราคา | act=update | src=QT(wait) | scr=QT/create | ejb=QuotationFacade.update
[5] Approve ใบเสนอราคา | act=confirm | src=QT(wait) | scr=/ | ejb=QuotationFacade.getWFDIReferenceList
[6] ยกเลิกใบเสนอราคา | act=confirm | src=QT(wait) | scr=/ | ejb=QuotationFacade.getWFDIReferenceList
```
### GEN_GGW_002_CREATEBUSINESSPARTNER
```
[1] สร้างเอกสารสร้างคู่ค้า | act=newFrom | src=CBP([INITIAL]) | scr=CBP/create | ejb=CreatebusinesspartnerFacade.create
[2] ยืนยันใบสร้างคู่ค้า (auto) | act=confirm | src=CBP(new) | scr=/ | ejb=CreatebusinesspartnerFacade.getWFDIReferenceList
[4] แก้ไขใบสร้างคู่ค้า | act=update | src=CBP(wait) | scr=CBP/create | ejb=CreatebusinesspartnerFacade.update
[5] Approve ใบสร้างคู่ค้า | act=confirm | src=CBP(wait) | scr=/ | ejb=CreatebusinesspartnerFacade.getWFDIReferenceList
[6] ยกเลิกใบสร้างคู่ค้า | act=confirm | src=CBP(wait) | scr=/ | ejb=CreatebusinesspartnerFacade.getWFDIReferenceList
```
### GEN_GGW_CUSTOMERMargin
```
[1] สร้างเอกสารจัดการวงเงิน | act=newFrom | src=CMG([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMG/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารจัดการวงเงิน | act=confirm | src=CMG(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารจัดการวงเงิน | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[7] ไม่อนุมัติเอกสารจัดการวงเงิน | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[6] ยกเลิก | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[8] แก้ไขเอกสารจัดการวงเงิน | act=update | src=CMG(wait) | scr=CMG/create | ejb=GgwcustomermarginFacade.update
[5] ปิดเอกสารจัดการวงเงิน | act=waitstate | src=CMG(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_GGW_CUSTOMERMargin_2level
```
[1] สร้างเอกสารจัดการวงเงิน | act=newFrom | src=CMG([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMG/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารจัดการวงเงิน | act=confirm | src=CMG(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารจัดการวงเงิน (ระดับ 1) | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[7] ไม่อนุมัติเอกสารจัดการวงเงิน | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[6] ยกเลิก | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[8] แก้ไขเอกสารจัดการวงเงิน | act=update | src=CMG(wait) | scr=CMG/create | ejb=GgwcustomermarginFacade.update
[5] อนุมัติเอกสารจัดการวงเงิน (ระดับที่ 2) | act=confirm | src=CMG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[9] ไม่อนุมัติเอกสารจัดการวงเงิน (ระดับที่ 2) | act=confirm | src=CMG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```
### GEN_GGW_CUSTOMERMargin_GOLD
```
[1] สร้างเอกสารจัดการวงเงิน (ทอง) | act=newFrom | src=CMGG([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGG/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารจัดการวงเงิน (ทอง) | act=confirm | src=CMGG(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 1) | act=confirm | src=CMGG(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[11] ไม่อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 1) | act=confirm | src=CMGG(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[10] อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 2) | act=confirm | src=CMGG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[15] ไม่อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 2) | act=confirm | src=CMGG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```
### GEN_GGW_CUSTOMERMargin_Group
```
[1] สร้างเอกสารจัดการวงเงิน | act=newFrom | src=CMG([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMG/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารจัดการวงเงิน | act=confirm | src=CMG(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] แยกส่งไปจัดการตามกลุ่ม | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[7] แก้ไขเอกสารจัดการวงเงิน | act=update | src=CMG(wait) | scr=CMG/create | ejb=GgwcustomermarginFacade.update
[6] ยกเลิกเอกสารจัดการวงเงิน | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[5] รออนุมัติตามกลุ่ม | act=waitstate | src=CMG(wait1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] ทำกระบวนการเมื่ออนุมัติครบทุกกลุ่ม | act=confirm | src=CMG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[9] อนุมัติเอกสาร | act=confirm | src=CMG(active) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```
### GEN_GGW_CUSTOMERMargin_MONEY
```
[1] สร้างเอกสารจัดการวงเงิน (เงิน) | act=newFrom | src=CMGC([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGC/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารจัดการวงเงิน (เงิน) | act=confirm | src=CMGC(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 1) | act=confirm | src=CMGC(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[11] ไม่อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 1) | act=confirm | src=CMGC(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[10] อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 2) | act=confirm | src=CMGC(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[15] ไม่อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 2) | act=confirm | src=CMGC(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```
### GEN_GGW_CUSTOMERMargin_Special
```
[1] สร้างเอกสารเปิดวงเงินตามราคาตลาด | act=newFrom | src=CMGS([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGS/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[5] ไม่อนุมัติเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[6] ยกเลิกเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[7] แก้ไขเอกสารเปิดวงเงินตามราคาตลาด | act=update | src=CMGS(wait) | scr=CMGS/create | ejb=GgwcustomermarginFacade.update
```
### GEN_GGW_CUSTOMERMargin_Special_2level
```
[1] สร้างเอกสารเปิดวงเงินตามราคาตลาด | act=newFrom | src=CMGS([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGS/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารเปิดวงเงินตามราคาตลาด (ระดับ 1) | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[5] ไม่อนุมัติเอกสารเปิดวงเงินตามราคาตลาด (ระดับ 1) | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[6] ยกเลิกเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[7] แก้ไขเอกสารเปิดวงเงินตามราคาตลาด | act=update | src=CMGS(wait) | scr=CMGS/create | ejb=GgwcustomermarginFacade.update
[8] อนุมัติเอกสารเปิดวงเงินตามราคาตลาด (ระดับ 2) | act=confirm | src=CMGS(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[9] ไม่อนุมัติเอกสารเปิดวงเงินตามราคาตลาด(ระดับ 2) | act=confirm | src=CMGS(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```
### GEN_GGW_CUSTOMERMargin_Temporally
```
[1] สร้างเอกสารเพิ่มวงเงินชั่วคราว | act=newFrom | src=CMGT([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGT/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารเพิ่มวงเงินชั่วคราว | act=confirm | src=CMGT(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารเพิ่มวงเงินชั่วคราว | act=confirm | src=CMGT(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[5] ไม่อนุมัติเอกสารเพิ่มวงเงินชั่วคราว | act=confirm | src=CMGT(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[6] ยกเลิกเอกสารเพิ่มวงเงินชั่วคราว | act=confirm | src=CMGT(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[8] แก้ไขเอกสารเพิ่มวงเงินชั่วคราว | act=update | src=CMGT(wait) | scr=CMGT/create | ejb=GgwcustomermarginFacade.update
[7] ตัดวงเงินชั่วคราวครบ | act=waitstate | src=CMGT(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_GGW_CUSTOMERMargin_Temporally_2level
```
[1] สร้างเอกสารเพิ่มวงเงินชั่วคราว | act=newFrom | src=CMGT([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGT/create | ejb=GgwcustomermarginFacade.create
[3] auto ยืนยันเอกสารเพิ่มวงเงินชั่วคราว | act=confirm | src=CMGT(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[4] อนุมัติเอกสารเพิ่มวงเงินชั่วคราว (ระดับ 1) | act=confirm | src=CMGT(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[5] ไม่อนุมัติเอกสารเพิ่มวงเงินชั่วคราว (ระดับ 1) | act=confirm | src=CMGT(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[6] ยกเลิกเอกสารเพิ่มวงเงินชั่วคราว | act=confirm | src=CMGT(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[8] แก้ไขเอกสารเพิ่มวงเงินชั่วคราว | act=update | src=CMGT(wait) | scr=CMGT/create | ejb=GgwcustomermarginFacade.update
[9] อนุมัติเอกสารเพิ่มวงเงินชั่วคราว (ระดับ 2) | act=confirm | src=CMGT(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
[10] ไม่อนุมัติเอกสารเพิ่มวงเงินชั่วคราวตลาด(ระดับ 2) | act=confirm | src=CMGT(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```
### GEN_GGW_Edit_CustomerInfo
```
[1] สร้างเอกสารขอแก้ไขคู่ค้า | act=newFrom | src=ECS([INITIAL]) | scr=ECS/create | ejb=GgweditcustomerinfoFacade.create
[3] ยืนยันเอกสารขอแก้ไขคู่ค้า (auto) | act=confirm | src=ECS(new) | scr=/ | ejb=GgweditcustomerinfoFacade.getWFDIReferenceList
[4] ยืนยันเอกสารขอแก้ไขคู่ค้า | act=confirm | src=ECS(wait) | scr=/ | ejb=GgweditcustomerinfoFacade.getWFDIReferenceList
[5] แก้ไขเอกสารขอแก้ไขคู่ค้า | act=update | src=ECS(wait) | scr=ECS/create | ejb=GgweditcustomerinfoFacade.update
[6] ยกเลิกเอกสารขอแก้ไขคู่ค้า | act=confirm | src=ECS(wait) | scr=/ | ejb=GgweditcustomerinfoFacade.getWFDIReferenceList
```
### GEN_GGW_InterestRateCalculation
```
[1] สร้างเอกสารคำนวณดอกเบี้ย | act=newFrom | src=IRC([INITIAL]) | scr=IRC/create | ejb=GgwinterestratecalculationFacade.create
[3] auto ยืนยันเอกสารคำนวณดอกเบี้ย | act=confirm | src=IRC(new) | scr=/ | ejb=GgwinterestratecalculationFacade.getWFDIReferenceList
[4] ยืนยันเอกสารคำนวณดอกเบี้ย | act=confirm | src=IRC(wait) | scr=/ | ejb=GgwinterestratecalculationFacade.getWFDIReferenceList
[5] แก้ไขเอกสารคำนวณดอกเบี้ย | act=update | src=IRC(wait) | scr=IRC/create | ejb=GgwinterestratecalculationFacade.update
```
### GEN_GGW_KYCCorporaTion
```
[1] สร้างเอกสาร KYC นิติบุคคล | act=newFrom | src=KYC([INITIAL]) | scr=KYC/create | ejb=GgwkyccorporationFacade.create
[2] ยืนยันเอกสาร KYC นิติบุคคล (auto) | act=confirm | src=KYC(new) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
[4] อนุมัติเอกสาร KYC นิติบุคคล | act=confirm | src=KYC(wait) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
[5] แก้ไขเอกสาร KYC นิติบุคคล | act=update | src=KYC(wait) | scr=KYC/create | ejb=GgwkyccorporationFacade.update
[9] ไม่อนุมัติเอกสาร KYC นิติบุคคล | act=confirm | src=KYC(wait) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
```
### GEN_GGW_KYCCorporaTion_2level
```
[1] สร้างเอกสาร KYC นิติบุคคล | act=newFrom | src=KYC([INITIAL]) | scr=KYC/create | ejb=GgwkyccorporationFacade.create
[2] ยืนยันเอกสาร KYC นิติบุคคล (auto) | act=confirm | src=KYC(new) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
[4] อนุมัติเอกสาร KYC นิติบุคคล (ระดับ 1) | act=confirm | src=KYC(wait1) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
[5] แก้ไขเอกสาร KYC นิติบุคคล (ระดับ 1) | act=update | src=KYC(wait1) | scr=KYC/create | ejb=GgwkyccorporationFacade.update
[9] ไม่อนุมัติเอกสาร KYC นิติบุคคล | act=confirm | src=KYC(wait1) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
[6] อนุมัติเอกสาร KYC นิติบุคคล (ระดับ 2) | act=confirm | src=KYC(wait2) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
[7] ไม่อนุมัติเอกสาร KYC นิติบุคคล | act=confirm | src=KYC(wait2) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
```
### GEN_GGW_NettingTrade
```
[1] สร้างเอกสาร NettingTrade | act=newFrom | src=NTG([INITIAL]) | scr=NTG/create | ejb=GgwnettingtradeFacade.create
[2] Marketing ยืนยันเอกสาร NettingTrade | act=confirm | src=NTG(new) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[6] Account ยืนยันเอกสาร NettingTrade | act=confirm | src=NTG(active),NTG(active) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[4] Marketing อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[7] Marketing ไม่อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[10] Management ยืนยันเอกสาร NettingTrade | act=confirm | src=NTG(active1),NTG(active1) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[8] Account อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait1) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[9] Account ไม่อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait1) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[11] Management อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait2) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[5] waitstate รอรับเงินครบ | act=waitstate | src=NTG(success_rv),NTG(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[13] waitstate รอชำระเงินครบ | act=waitstate | src=NTG(success_pv),NTG(active3) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Management ไม่อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait2) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
[14] คืนวงเงิน RV | act=confirm | src=NTG(success_rv) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList,GgwnettingtradeFacade.update
```
### GEN_GGW_OverdueOrder
```
[1] สร้างเอกสารดอกเบี้ยผิดนัด | act=newFrom | src=VOR([INITIAL]) | scr=VOR/create | ejb=GgwoverdueorderFacade.create
[3] auto ยืนยันเอกสารดอกเบี้ยผิดนัด | act=confirm | src=VOR(new) | scr=/ | ejb=GgwoverdueorderFacade.getWFDIReferenceList
[4] ยืนยันเอกสารดอกเบี้ยผิดนัด | act=confirm | src=VOR(wait) | scr=/ | ejb=GgwoverdueorderFacade.getWFDIReferenceList
[5] แก้ไขเอกสารดอกเบี้ยผิดนัด | act=update | src=VOR(wait) | scr=VOR/create | ejb=GgwoverdueorderFacade.update
[6] ตั้งหนี้ | act=waitstate | src=VOR(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_GGW_OverdueOrder_AP7
```
[1] สร้างเอกสารดอกเบี้ยผิดนัด vendor | act=newFrom | src=VOR1([INITIAL]) | scr=VOR1/create | ejb=GgwoverdueorderFacade.create
[3] auto ยืนยันเอกสารดอกเบี้ยผิดนัด vendor | act=confirm | src=VOR1(new) | scr=/ | ejb=GgwoverdueorderFacade.getWFDIReferenceList
[4] ยืนยันเอกสารดอกเบี้ยผิดนัด vendor | act=confirm | src=VOR1(wait) | scr=/ | ejb=GgwoverdueorderFacade.getWFDIReferenceList
[5] แก้ไขเอกสารดอกเบี้ยผิดนัด vendor | act=update | src=VOR1(wait) | scr=VOR1/create | ejb=GgwoverdueorderFacade.update
[6] ตั้งหนี้ | act=waitstate | src=VOR1(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_GGW_SellStock
```
[1] สร้างเอกสาร Sell Stock | act=newFrom | src=GTS([INITIAL]) | scr=GTS/create | ejb=GgwsellstockFacade.create
[3] ยืนยันเอกสาร Sell Stock | act=confirm | src=GTS(new) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
[4] สร้างเอกสาร GI (AVA) | act=confirm | src=GTS(wait) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
[7] สร้างเอกสาร OB (GOLDPAID) | act=confirm | src=GTS(active),GTS(active) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
[5] ยืนยันเอกสาร Sell Stock | act=confirm | src=GTS(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GgwsellstockFacade.getWFDIReferenceList
[6] รอยืนยันเอกสาร GI (AVA) | act=waitstate | src=GTS(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
[9] สร้างเอกสาร IB (GOLDPAID) | act=confirm | src=GTS(active1),GTS(active1) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
[8] รอยืนยันเอกสาร OB (PAID) | act=waitstate | src=GTS(wait_OB) | scr=/ | ejb=WFControllerFacade.waitstate
```
## GEN_GOLDX

### GEN_GOLDX_001_GAS
```
[1] สร้างใบทองฝาก | act=newFrom | src=GAS([INITIAL]) | scr=GAS/create | ejb=GoldavastockFacade.create
[2] ยืนยันใบทองฝาก (Auto ทันที) | act=confirm | src=GAS(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GoldavastockFacade.getWFDIReferenceList
[5] ยืนยันใบทองฝาก | act=confirm | src=GAS(wait) | scr=/ | ejb=GoldavastockFacade.getWFDIReferenceList
[7] แก้ใบทองฝาก | act=update | src=GAS(wait) | scr=GAS/create | ejb=GoldavastockFacade.update
```
### GEN_GOLDX_001_GDS
```
[1] สร้างใบทองหลักประกัน | act=newFrom | src=GDS([INITIAL]) | scr=GDS/create | ejb=GolddepstockFacade.create
[2] ยืนยันใบทองหลักประกัน (Auto ทันที) | act=confirm | src=GDS(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GolddepstockFacade.getWFDIReferenceList
[5] ยืนยันใบทองหลักประกัน | act=confirm | src=GDS(wait) | scr=/ | ejb=GolddepstockFacade.getWFDIReferenceList
[7] แก้ใบทองหลักประกัน | act=update | src=GDS(wait) | scr=GDS/create | ejb=GolddepstockFacade.update
```
### GEN_GOLDX_001_GPS
```
[1] สร้างใบทองชำระแล้ว | act=newFrom | src=GPS([INITIAL]) | scr=GPS/create | ejb=GoldpaidstockFacade.create
[2] ยืนยันใบทองชำระแล้ว (Auto ทันที) | act=confirm | src=GPS(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GoldpaidstockFacade.getWFDIReferenceList
[5] ยืนยันใบทองชำระแล้ว | act=confirm | src=GPS(wait) | scr=/ | ejb=GoldpaidstockFacade.getWFDIReferenceList
[7] แก้ใบทองชำระแล้ว | act=update | src=GPS(wait) | scr=GPS/create | ejb=GoldpaidstockFacade.update
```
### GEN_GOLDX_002_TransferStock
```
[1] สร้างใบโอนสินค้า | act=newFrom | src=TSO([INITIAL]) | scr=TSO/create | ejb=TransferstockFacade.create
[3] ยืนยันใบโอนสินค้า | act=confirm | src=TSO(new),TSO(wait3) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
[4] สร้างเอกสารโอนออก | act=confirm | src=TSO(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
[5] สร้างเอกสารรับเข้า | act=confirm | src=TSO(active2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
[6] ยืนยันใบโอนสินค้า | act=confirm | src=TSO(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
[8] ยกเลิกใบโอนสินค้า | act=confirm | src=TSO(wait) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[7] รับเข้าสำเร็จ | act=waitstate | src=TSO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
```
## GEN_GS

### GEN_GS_001_Goldsaving
```
[1] สร้างใบออมทอง | act=newFrom | src=GS([INITIAL]) | scr=GS/create | ejb=GoldsavingFacade.create
[2] ยืนยันใบออมทอง (Auto ทันที) | act=confirm | src=GS(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GoldsavingFacade.getWFDIReferenceList
[5] ยืนยันใบออมทอง | act=confirm | src=GS(wait) | scr=/ | ejb=GoldsavingFacade.getWFDIReferenceList
[7] แก้ไขใบออมทอง | act=update | src=GS(wait) | scr=GS/create | ejb=GoldsavingFacade.update
```
## GEN_IB

### GEN_IB_TO_PRC
```

```
## GEN_MM

### GEN_MM_001_GR
```

```
### GEN_MM_001_GR_Colleteral
```
[1] สร้างใบรับสินค้า | act=newFrom | src=GR([INITIAL]) | scr=GR/create | ejb=GrFacade.create,GrFacade.update
[2] ใบรับสินค้า (Auto ทันที) | act=confirm | src=GR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GrFacade.getWFDIReferenceList,TransferstockFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[5] ยืนยันใบรับสินค้า | act=confirm | src=GR(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GrFacade.getWFDIReferenceList,TransferstockFacade.update
[6] รอบันทึกรายการบัญชี | act=waitstate | src=GR(success),GR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบรับสินค้า | act=update | src=GR(wait) | scr=GR/create | ejb=WFControllerFacade.changeStateWFDIList,GrFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```
### GEN_MM_001_GR_NEW
```
[1] สร้างใบรับสินค้า | act=newFrom | src=GR([INITIAL]) | scr=GR/create | ejb=GrFacade.create,PluginControllerFacade.Update_Macost_from_GR,GrFacade.update
[2] ใบรับสินค้า (Auto ทันที) | act=confirm | src=GR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GrFacade.getWFDIReferenceList,TransferstockFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[5] ยืนยันใบรับสินค้า | act=confirm | src=GR(wait) | scr=/ | ejb=PluginControllerFacade.cancelGR,GrFacade.getWFDIReferenceList,PluginControllerFacade.confirmGR
[6] รอบันทึกรายการบัญชี | act=waitstate | src=GR(success),GR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบรับสินค้า | act=update | src=GR(wait) | scr=GR/create | ejb=WFControllerFacade.changeStateWFDIList,GrFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```
### GEN_MM_001_GR_loadtest
```
[1] สร้างใบรับสินค้า | act=newFrom | src=GR([INITIAL]) | scr=GR/create | ejb=GrFacade.create,PluginControllerFacade.Update_Macost_from_GR,GrFacade.update
[2] ใบรับสินค้า (Auto ทันที) | act=confirm | src=GR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GrFacade.getWFDIReferenceList,TransferstockFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[5] ยืนยันใบรับสินค้า | act=confirm | src=GR(wait) | scr=/ | ejb=PluginControllerFacade.cancelGR,GrFacade.getWFDIReferenceList,PluginControllerFacade.confirmGR
[6] รอบันทึกรายการบัญชี | act=waitstate | src=GR(success),GR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบรับสินค้า | act=update | src=GR(wait) | scr=GR/create | ejb=WFControllerFacade.changeStateWFDIList,GrFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```
### GEN_MM_002_GI [General]
```
[1] สร้างใบเบิกสินค้า | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[2] ยืนยันใบเบิกสินค้า (Auto ทันที) | act=confirm | src=GI(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[3] ยืนยันใบเบิกสินค้า | act=confirm | src=GI(wait1),GI(wait) | scr=/ | ejb=PluginControllerFacade.cancelGI,WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,PluginControllerFacade.confirmGI
[5] รอบันทึกรายการบัญชี | act=waitstate | src=GI(success),GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบเบิกสินค้า | act=update | src=GI(wait) | scr=GI/create | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```
### GEN_MM_002_GI_2LEVEL [General]
```
[1] สร้างใบเบิกสินค้า | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[2] ยืนยันใบเบิกสินค้า (Auto ทันที) | act=confirm | src=GI(new) | scr=/ | ejb=GiFacade.getWFDIReferenceList,PluginControllerFacade.cancelGI,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.confirmGI
[6] อนุมัติใบเบิกสินค้า (ระดับ 2) | act=confirm | src=GI(wait1),GI(wait2) | scr=/ | ejb=PluginControllerFacade.cancelGI,WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,PluginControllerFacade.confirmGI
[3] อนุมัติใบเบิกสินค้า (ระดับ 1) | act=confirm | src=GI(wait) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[5] รอบันทึกรายการบัญชี | act=waitstate | src=GI(success),GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบเบิกสินค้า | act=update | src=GI(wait) | scr=GI/create | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[9] ไม่อนุมัติใบเบิกสินค้า (ระดับ 1) | act=confirm | src=GI(wait) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[10] ไม่อนุมัติใบเบิกสินค้า (ระดับ 2) | act=confirm | src=GI(wait2) | scr=/ | ejb=GiFacade.getWFDIReferenceList
```
### GEN_MM_002_GI_Colleteral [General]
```
[1] สร้างใบเบิกสินค้า | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[2] ยืนยันใบเบิกสินค้า (Auto ทันที) | act=confirm | src=GI(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[3] ยืนยันใบเบิกสินค้า | act=confirm | src=GI(wait1),GI(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,GiFacade.update
[5] รอบันทึกรายการบัญชี | act=waitstate | src=GI(success),GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบเบิกสินค้า | act=update | src=GI(wait) | scr=GI/create | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```
### GEN_MM_002_GI_NEW [General]
```
[1] สร้างใบเบิกสินค้า | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[2] ยืนยันใบเบิกสินค้า (Auto ทันที) | act=confirm | src=GI(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[3] ยืนยันใบเบิกสินค้า | act=confirm | src=GI(wait1),GI(wait) | scr=/ | ejb=PluginControllerFacade.cancelGI,WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,PluginControllerFacade.confirmGI
[5] รอบันทึกรายการบัญชี | act=waitstate | src=GI(success),GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบเบิกสินค้า | act=update | src=GI(wait) | scr=GI/create | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```
### GEN_MM_002_GI_loadtest [General]
```
[1] สร้างใบเบิกสินค้า | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[2] ยืนยันใบเบิกสินค้า (Auto ทันที) | act=confirm | src=GI(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[3] ยืนยันใบเบิกสินค้า | act=confirm | src=GI(wait1),GI(wait) | scr=/ | ejb=PluginControllerFacade.cancelGI,WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,PluginControllerFacade.confirmGI
[5] รอบันทึกรายการบัญชี | act=waitstate | src=GI(success),GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบเบิกสินค้า | act=update | src=GI(wait) | scr=GI/create | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```
### GEN_MM_003_AdjustStock
```
[1] สร้างใบปรับปริมาณสินค้า | act=newFrom | src=AJ([INITIAL]) | scr=AJ/create | ejb=AdjuststockFacade.create
[2] ใบปรับปริมาณสินค้า (Autoทันที) | act=confirm | src=AJ(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,AdjuststockFacade.getWFDIReferenceList,PluginControllerFacade.cancelAdjuststock,PricechangeFacade.update
[4] ยืนยันใบปรับปริมาณสินค้า | act=confirm | src=AJ(wait1),AJ(wait) | scr=/ | ejb=PluginControllerFacade.cancelAdjuststock,PricechangeFacade.update,PluginControllerFacade.cancelPRC,AdjuststockFacade.getWFDIReferenceList
[5] รอบันทึกรายการบัญชี | act=waitstate | src=AJ(success),AJ(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบปรับปริมาณสินค้า | act=update | src=AJ(wait) | scr=AJ/create | ejb=WFControllerFacade.changeStateWFDIList,AdjuststockFacade.update
```
### GEN_MM_003_AdjustStock_NEW
```
[1] สร้างใบปรับปริมาณสินค้า | act=newFrom | src=AJ([INITIAL]) | scr=AJ/create | ejb=AdjuststockFacade.create
[2] ใบปรับปริมาณสินค้า (Autoทันที) | act=confirm | src=AJ(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,AdjuststockFacade.getWFDIReferenceList,PluginControllerFacade.cancelAdjuststock,PricechangeFacade.update
[4] ยืนยันใบปรับปริมาณสินค้า | act=confirm | src=AJ(wait1),AJ(wait) | scr=/ | ejb=PluginControllerFacade.cancelAdjuststock,PricechangeFacade.update,PluginControllerFacade.cancelPRC,AdjuststockFacade.getWFDIReferenceList
[5] รอบันทึกรายการบัญชี | act=waitstate | src=AJ(success),AJ(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบปรับปริมาณสินค้า | act=update | src=AJ(wait) | scr=AJ/create | ejb=WFControllerFacade.changeStateWFDIList,AdjuststockFacade.update
```
### GEN_MM_004_PriceChange
```
[1] สร้างใบปรับปรุงมูลค่าสินค้า | act=newFrom | src=PRC([INITIAL]) | scr=PRC/create | ejb=PricechangeFacade.create
[2] ใบปรับปรุงมูลค่าสินค้า (Auto ทันที) | act=confirm | src=PRC(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PricechangeFacade.getWFDIReferenceList,PluginControllerFacade.cancelPRC,PluginControllerFacade.confirmPRC
[4] ยืนยันใบปรับปรุงมูลค่าสินค้า | act=confirm | src=PRC(wait) | scr=/ | ejb=PluginControllerFacade.cancelPRC,WFControllerFacade.changeStateWFDIList,PricechangeFacade.getWFDIReferenceList,PluginControllerFacade.confirmPRC
[5] รอบันทึกรายการบัญชี | act=waitstate | src=PRC(success),PRC(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบปรับปรุงมูลค่าสินค้า | act=update | src=PRC(wait) | scr=PRC/create | ejb=WFControllerFacade.changeStateWFDIList,PricechangeFacade.update
```
### GEN_MM_004_PriceChange_NEW
```
[1] สร้างใบปรับปรุงมูลค่าสินค้า | act=newFrom | src=PRC([INITIAL]) | scr=PRC/create | ejb=PricechangeFacade.create
[2] ใบปรับปรุงมูลค่าสินค้า (Auto ทันที) | act=confirm | src=PRC(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PricechangeFacade.getWFDIReferenceList,PluginControllerFacade.cancelPRC,PluginControllerFacade.confirmPRC
[4] ยืนยันใบปรับปรุงมูลค่าสินค้า | act=confirm | src=PRC(wait) | scr=/ | ejb=PluginControllerFacade.cancelPRC,WFControllerFacade.changeStateWFDIList,PricechangeFacade.getWFDIReferenceList,PluginControllerFacade.confirmPRC
[5] รอบันทึกรายการบัญชี | act=waitstate | src=PRC(success),PRC(success) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แก้ไขใบปรับปรุงมูลค่าสินค้า | act=update | src=PRC(wait) | scr=PRC/create | ejb=WFControllerFacade.changeStateWFDIList,PricechangeFacade.update
```
### GEN_MM_005_TransferStockRequest [General]
```
[1] สร้างใบขอโอนย้ายสินค้า | act=newFrom | src=TSR([INITIAL]) | scr=TSR/create | ejb=TransferstockrequestFacade.create
[5] เลือกการยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
[7] ยืนยันใบขอโอนย้ายสินค้าอัตโนมัติ | act=confirm | src=TSR(active),TSR(active) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
[6] ยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR(wait) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
[8] ยืนยันการโอนสินค้า | act=confirm | src=TSR(active1) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
[9] สร้างใบโอนสินค้าอัตโนมัติ | act=waitstate | src=TSR(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_MM_006_TransferStock [General]
```
[1] สร้างใบขอโอนย้าย | act=newFrom | src=TSO([INITIAL]) | scr=TSO/create | ejb=TransferstockFacade.create
[2] อนุบัติใบขอโอนย้าย | act=confirm | src=TSO(new) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList,TransferstockFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[4] ยืนยันใบขอโอนย้าย | act=confirm | src=TSO(wait3),TSO(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList,GiFacade.update
[5] ยืนยันโอนออก | act=confirm | src=TSO(wait) | scr=/ | ejb=GiFacade.update,WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[14] แก้ไขยอดโอนสินค้า | act=update | src=TSO(wait) | scr=TSO/create | ejb=TransferstockFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[15] ปรับปรุงสินค้าออก | act=waitstate | src=TSO(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[16] ยืนยันใบโอนสินค้าฝากอัตโนมัติ | act=confirm | src=TSO(wait1) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[7] ยืนยันรับโอนเข้า(wait) | act=confirm | src=TSO(active1) | scr=/ | ejb=GiFacade.update,WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList,TransferstockFacade.update
[18] ยืนยันโอนสินค้าฝาก | act=confirm | src=TSO(active3) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[21] ยืนยันรับโอนสินค้าฝากอัตโนมัติ | act=confirm | src=TSO(active1) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[9] ยืนยันรับโอนสินค้า | act=confirm | src=TSO(active2) | scr=/ | ejb=GrFacade.update,WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
[10] แก้ไขยอดรับสินค้า | act=update | src=TSO(active2) | scr=TSO/create | ejb=TransferstockFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[11] ปรับปรุงรายการรับสินค้า | act=waitstate | src=TSO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
[19] ยืนยันรับสินค้าฝาก | act=confirm | src=TSO(active1) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[12] ปรับปรุงสินค้าจากการโอน | act=waitstate | src=TSO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
[20] ยืนยันรับสินค้าฝาก | act=confirm | src=TSO(active2) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
```
### GEN_MM_006_TransferStock_SKU
```
[1] สร้างใบโอนสินค้า | act=newFrom | src=TSO([INITIAL]) | scr=TSO/create | ejb=TransferstockFacade.create
[3] ยืนยันใบโอนสินค้า | act=confirm | src=TSO(new) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[5] ยืนยันใบโอนสินค้า | act=confirm | src=TSO(new2),TSO(new2) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[6] สร้างเอกสารโอนออก | act=confirm | src=TSO(wait2),TSO(wait2),TSO(wait2) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[4] ระบุข้อมูล SKUitem | act=update | src=TSO(new1) | scr=TSO/create | ejb=TransferstockFacade.update
[7] รอโอนออก | act=waitstate | src=TSO(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] ยืนยันใบโอนสินค้า | act=confirm | src=TSO(wait) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[10] ยกเลิกใบโอนสินค้า | act=confirm | src=TSO(wait) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
[9] สร้างเอกสารรับเข้า | act=confirm | src=TSO(active2) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
```
### GEN_MM_007_ReserveGR
```
[1] สร้างใบจองรับสินค้า | act=newFrom | src=RGR([INITIAL]) | scr=RGR/create | ejb=ReservestockFacade.create
[2] รับสินค้าจากการจอง | act=newFrom | src=RGR(new) | scr=GR/create | ejb=GrFacade.create
[3] ปิดใบจองรับสินค้า | act=confirm | src=RGR(new) | scr=/ | ejb=ReservestockFacade.getWFDIReferenceList
[4] ปิดใบจองรับสินค้าอัตโนมัติ | act=waitstate | src=GR(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_MM_008_ReserveGI
```
[1] สร้างใบจองเบิกสินค้า | act=newFrom | src=RGI([INITIAL]) | scr=RGI/create | ejb=ReservestockFacade.create
[2] เบิกสินค้าจากการจอง | act=newFrom | src=RGI(active) | scr=GI/create | ejb=GiFacade.create
[3] ปิดใบจองเบิกสินค้า | act=confirm | src=RGI(active) | scr=/ | ejb=ReservestockFacade.getWFDIReferenceList
[4] ปิดใบจองเบิกสินค้าอัตโนมัติ | act=waitstate | src=GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_MM_009_PeriodEnd
```
[1] สร้างใบปิดสิ้นงวดข้อมูลสินค้า | act=newFrom | src=PED([INITIAL]) | scr=PED/create | ejb=PeriodendFacade.create
[2] ใบปิดสิ้นงวดข้อมูลสินค้า (Auto ทันที) | act=confirm | src=PED(new) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList,GltxFacade.create,GltxFacade.update,WFControllerFacade.createDIPI
[4] ยืนยันใบปิดสิ้นงวดข้อมูลสินค้า | act=confirm | src=PED(wait) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList,GltxFacade.create,GltxFacade.update,WFControllerFacade.createDIPI
[5] รอบันทึกรายการบัญชี | act=waitstate | src=PED(success),PED(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_MM_010_StockUpdate [General]
```
[1] สร้างใบบันทึกสต๊อก | act=newFrom | src=STU([INITIAL]) | scr=STU/create | ejb=StockupdateFacade.create
[2] ยืนยันใบบันทึกสต๊อก | act=confirm | src=STU(new) | scr=/ | ejb=StockupdateFacade.getWFDIReferenceList
[5] แก้ไขใบบันทึกสต๊อก | act=update | src=STU(wait) | scr=STU/create | ejb=StockupdateFacade.update
[6] ยืนยันใบบันทึกสต๊อก | act=confirm | src=STU(wait) | scr=/ | ejb=StockupdateFacade.getWFDIReferenceList
```
### GEN_MM_011_MACostUpdate [General]
```
[1] สร้างใบบันทึก Moving Average Cost | act=newFrom | src=MCU([INITIAL]) | scr=MCU/create | ejb=MacostupdateFacade.create
[2] ยืนยันใบบันทึก Moving Average Cost | act=confirm | src=MCU(new) | scr=/ | ejb=MacostupdateFacade.getWFDIReferenceList
[5] แก้ไขใบบันทึก Moving Average Cost | act=update | src=MCU(wait) | scr=MCU/create | ejb=MacostupdateFacade.update
[6] ยืนยันใบบันทึก Moving Average Cost | act=confirm | src=MCU(wait) | scr=/ | ejb=MacostupdateFacade.getWFDIReferenceList
```
### GEN_MM_012_STCostUpdate [General]
```
[1] สร้างใบบันทึก Standard Cost | act=newFrom | src=SCU([INITIAL]) | scr=SCU/create | ejb=StcostupdateFacade.create
[2] ยืนยันใบบันทึก Standard Cost | act=confirm | src=SCU(new) | scr=/ | ejb=StcostupdateFacade.getWFDIReferenceList
[5] แก้ไขใบบันทึก Standard Cost | act=update | src=SCU(wait) | scr=SCU/create | ejb=StcostupdateFacade.update
[6] ยืนยันใบบันทึก Standard Cost | act=confirm | src=SCU(wait) | scr=/ | ejb=StcostupdateFacade.getWFDIReferenceList
```
### GEN_MM_013_MovingRequest [General]
```
[1] สร้างใบขอโอนย้ายสินค้า | act=newFrom | src=TSR2([INITIAL]) | scr=TSR2/create | ejb=TransferstockrequestFacade.create
[2] เลือกการยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR2(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList,TransferstockrequestFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[3] ยืนยันใบขอโอนย้ายสินค้าอัตโนมัติ | act=confirm | src=TSR2(active),TSR2(active) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
[12] ยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR2(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList,TransferstockrequestFacade.update
[13] แก้ไขใบขอโอนย้ายสินค้า | act=update | src=TSR2(wait) | scr=TSR2/create | ejb=TransferstockrequestFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[5] ยืนยันการโอนสินค้า | act=confirm | src=TSR2(active1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
[6] ยืนยันโอนออกสินค้าฝาก | act=confirm | src=TSR2(active2) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
[7] ยืนยันส่งสินค้าฝาก | act=confirm | src=TSR2(active3) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
[8] สร้างใบโอนสินค้าอัตโนมัติ | act=waitstate | src=TSR2(success) | scr=/ | ejb=WFControllerFacade.waitstate
[9] ตรวจสอบใบโอนสินค้าฝาก | act=confirm | src=TSR2(success1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
[10] โอนออกสินค้าฝาก | act=waitstate | src=TSR2(success1) | scr=/ | ejb=WFControllerFacade.waitstate
[11] รับโอนสินค้าฝาก | act=waitstate | src=TSR2(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_MM_014_CountStock
```
[1] สร้างใบนับสต๊อก | act=newFrom | src=CST([INITIAL]) | scr=CST/create | ejb=CountstockdataFacade.create
[2] ตรวจสอบเงื่อนไขยืนยัน | act=confirm | src=CST(new) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
[4] ยืนยันใบนับสต๊อก | act=confirm | src=CST(wait) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
[5] ยืนยันเริ่มนับสต๊อก | act=confirm | src=CST(active),CST(active) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
[6] แก้ไขใบนับสต๊อก | act=update | src=CST(wait) | scr=CST/create | ejb=CountstockdataFacade.update
[7] แก้ไขยอดนับสต๊อก | act=update | src=CST(active1) | scr=CST/create | ejb=CountstockdataFacade.update
[8] ยืนยันนับสต๊อกเสร็จ | act=confirm | src=CST(active1) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
```
### GEN_MM_015_SerialUpdate
```
[1] สร้างใบ SerialUpdate | act=newFrom | src=SNU([INITIAL]) | scr=SNU/create | ejb=SerialnumberupdateFacade.create
[2] SerialUpdate (Auto ทันที) | act=confirm | src=SNU(new) | scr=/ | ejb=SerialnumberupdateFacade.getWFDIReferenceList,SerialnumberupdateFacade.update,WFControllerFacade.changeStateWFDIList
[5] ยืนยันใบ SerialUpdate | act=confirm | src=SNU(wait) | scr=/ | ejb=SerialnumberupdateFacade.update,WFControllerFacade.changeStateWFDIList,SerialnumberupdateFacade.getWFDIReferenceList
[7] แก้ไขใบ SerialUpdate | act=update | src=SNU(wait) | scr=SNU/create | ejb=WFControllerFacade.changeStateWFDIList,SerialnumberupdateFacade.update
```
### GEN_MM_016_Work_In_Process
```
[1] สร้างใบ Work in process | act=newFrom | src=WIP([INITIAL]) | scr=WIP/create | ejb=WorkinprocessFacade.create
[3] ยืนยันใบ Work in process อัตโนมัติ | act=confirm | src=WIP(new) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
[5] ยืนยันใบ Work in process | act=confirm | src=WIP(wait) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
[7] แก้ไขใบ Work in process | act=update | src=WIP(wait) | scr=WIP/create | ejb=WorkinprocessFacade.update
```
### GEN_MM_016_Work_In_Process_customize
```
[1] สร้างใบ Work in process | act=newFrom | src=WIP([INITIAL]) | scr=WIP/create | ejb=WorkinprocessFacade.create,WorkinprocessFacade.update
[3] ยืนยันใบ Work in process อัตโนมัติ1 | act=confirm | src=WIP(new) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[5] โอนR/Mออก | act=confirm | src=WIP(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList,WorkinprocessFacade.update
[4] ยืนยัน Plan | act=confirm | src=WIP(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[6] แก้ไข Plan | act=update | src=WIP(wait1) | scr=WIP/create | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.update
[7] รอโอนR/Mออก | act=waitstate | src=WIP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] ตัด Stock R/M | act=confirm | src=WIP(success_gi1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[9] รอตัด Stock R/M | act=waitstate | src=WIP(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[10] ยืนยันตัด Stock R/M | act=confirm | src=WIP(success_gr1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[11] ตัด Stock R/M สำเร็จ | act=waitstate | src=WIP(activeA) | scr=/ | ejb=WFControllerFacade.waitstate
[19] ปิด WIP | act=confirm | src=WIP(activeM) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[21] แก้ไข Actual | act=update | src=WIP(activeM) | scr=WIP/create | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.update
[12] ยืนยันตัด R/M | act=confirm | src=WIP(success_gi2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[20] ตัด Stock R/M | act=confirm | src=WIP(activeMGI) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[13] รับF/G | act=confirm | src=WIP(activeAGI) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[16] ปิด WIP | act=confirm | src=WIP(activeAGIGR) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[18] แก้ไขF/G | act=update | src=WIP(activeAGIGR) | scr=WIP/create | ejb=WorkinprocessFacade.update
[22] ตัด Stock R/M สำเร็จ | act=waitstate | src=WIP(activeMGIGR) | scr=/ | ejb=WFControllerFacade.waitstate
[14] รอปิด WIP | act=waitstate | src=WIP(success) | scr=/ | ejb=WFControllerFacade.waitstate
[17] รอGR-35 | act=confirm | src=WIP(success1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList,WorkinprocessFacade.update
[25] รับ FG | act=confirm | src=WIP(success_gi3) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[15] ปิด WIP | act=confirm | src=WIP(success2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[26] รับ FG สำเร็จ | act=waitstate | src=WIP(active3) | scr=/ | ejb=WFControllerFacade.waitstate
[27] ปิด WIP | act=confirm | src=WIP(success_gr2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList,WorkinprocessFacade.update
```
### GEN_MM_016_Work_In_Process_standard
```
[1] สร้างใบ Work in process | act=newFrom | src=WIP2([INITIAL]) | scr=WIP2/create | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.create,WorkinprocessFacade.update
[3] ยืนยันใบ Work in process อัตโนมัติ1 | act=confirm | src=WIP2(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[5] โอนR/Mออก | act=confirm | src=WIP2(wait) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
[4] ยืนยัน Plan | act=confirm | src=WIP2(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[6] แก้ไข Plan | act=update | src=WIP2(wait1) | scr=WIP2/create | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.update
[7] โอนR/M ออก สำเร็จ | act=waitstate | src=WIP2(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] รับR/Mเข้า | act=confirm | src=WIP2(success_gi1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[9] รับ R/M เข้า สำเร็จ | act=waitstate | src=WIP2(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[10] ตัด Stock R/M | act=confirm | src=WIP2(success_gr1) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
[11] ตัด Stock R/M สำเร็จ | act=waitstate | src=WIP2(activeA) | scr=/ | ejb=WFControllerFacade.waitstate
[12] ยืนยันตัด R/M | act=confirm | src=WIP2(success_gi2) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
[13] รับ F/G | act=confirm | src=WIP2(activeAGI) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
[16] ปิด WIP | act=confirm | src=WIP2(activeAGIGR),WIP2(wait_success) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
[14] waitstate | act=waitstate | src=WIP2(success) | scr=/ | ejb=WFControllerFacade.waitstate
[17] รอปิด WIP | act=waitstate | src=WIP2(success1) | scr=/ | ejb=WFControllerFacade.waitstate
[15] ปิด WIP | act=confirm | src=WIP2(success2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
```
### GEN_MM_016_Work_In_Process_standard_FG
```
[1] สร้างเอกสารคุมอัตโนมัติ | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
[3] สร้างใบรับ R/M | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[4] รอยืนยันใบรับ R/M | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ตัด R/M | act=confirm | src=DC(wait1),DC(wait3),DC(wait1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[6] รอยืนยันตัด R/M | act=waitstate | src=DC(wait2) | scr=/ | ejb=WFControllerFacade.waitstate
[7] รับ F/G | act=confirm | src=DC(active),DC(active),DC(active) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
[8] รอรับ F/G สำเร็จ | act=waitstate | src=DC(success) | scr=/ | ejb=WFControllerFacade.waitstate
[11] รับ F/G สำเร็จ | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```
### GEN_MM_017_ActualCountStock
```
[1] สร้างใบนับ Actual Stock | act=newFrom | src=ACD([INITIAL]) | scr=ACD/create | ejb=ActualstockdataFacade.create,GrFacade.update
[2] ยืนยันใบตรวจนับ Actual Stock(Auto ทันที) | act=confirm | src=ACD(new) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
[4] ยืนยันปิดใบตรวจนับ Actual Stock | act=confirm | src=ACD(active),ACD(active) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
[5] ยืนยันใบตรวจนับ Actual Stock | act=confirm | src=ACD(wait) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
[7] แก้ไขใบตรวจนับ Actual Stock | act=update | src=ACD(wait) | scr=ACD/create | ejb=ActualstockdataFacade.update
```
### GEN_MM_018_PeriodicInventoryCalculate
```
[1] สร้างเอกสารปิดต้นทุนวัตถุดิบสิ้นงวด | act=newFrom | src=INC([INITIAL]) | scr=INC/create | ejb=InventorycalculateFacade.create
[3] auto ยืนยันเอกสารปิดต้นทุนวัตถุดิบสิ้นงวด | act=confirm | src=INC(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InventorycalculateFacade.getWFDIReferenceList
[4] ยืนยันเอกสารปิดต้นทุนวัตถุดิบสิ้นงวด | act=confirm | src=INC(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InventorycalculateFacade.getWFDIReferenceList
```
### GEN_MM_019_PerpetualCalculate
```
[1] สร้างเอกสารต้นทุน | act=newFrom | src=PEC([INITIAL]) | scr=PEC/create | ejb=PerpetualcalculateFacade.create
[3] auto ยืนยันเอกสารต้นทุน | act=confirm | src=PEC(new) | scr=/ | ejb=PerpetualcalculateFacade.getWFDIReferenceList
[4] ยืนยันเอกสารต้นทุน | act=confirm | src=PEC(wait) | scr=/ | ejb=PerpetualcalculateFacade.getWFDIReferenceList
```
## GEN_MW

### GEN_MW_InternalJobRequest [General]
```
[1] สร้างใบของานอื่น | act=newFrom | src=IJQ([INITIAL]) | scr=IJQ/create | ejb=InternaljobrequestFacade.create,ApproveFacade.create
[4] รับทราบการของานอื่น | act=approve | src=IJQ(approvestate) | scr=/ | ejb=InternaljobrequestFacade.getWFDIReferenceList
[3] NotifyInternalJobrequestIJQ | act=confirm | src=IJQ(wait),IJQ(new),IJQ(active) | scr=/ | ejb=InternaljobrequestFacade.getWFDIReferenceList,NotificationFacade.create,InternaljobrequestFacade.update
[5] ส่งงานอื่น | act=newFrom | src=IJQ(wait) | scr=IJD/create | ejb=WFControllerFacade.changeStateWFDIList,InternaljobdeliveryFacade.create,ApproveFacade.create,InternaljobdeliveryFacade.update
[7] รับงานอื่น | act=approve | src=IJD(approvestate) | scr=/ | ejb=InternaljobdeliveryFacade.getWFDIReferenceList,InternaljobrequestFacade.update,WFControllerFacade.changeStateWFDIList
[10] waitstate | act=waitstate | src=IJD(active) | scr=/ | ejb=WFControllerFacade.waitstate
[8] waitstate | act=waitstate | src=IJD(success1) | scr=/ | ejb=WFControllerFacade.waitstate
[9] รับทราบของานอื่นเพิ่มเติม | act=confirm | src=IJA(active) | scr=/ | ejb=InternaljobappendFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### GEN_MW_JobRequest [General]
```
[1] ของานภายใน | act=newFrom | src=JQI([INITIAL]) | scr=JQI/create | ejb=JobrequestFacade.create
[3] ส่งงานภายใน | act=newFrom | src=JQI(wait) | scr=JDI/create | ejb=WFControllerFacade.changeStateWFDIList,JobdeliveryFacade.create,ApproveFacade.create,JobdeliveryFacade.update
[5] รับงาน | act=approve | src=JDI(approvestate) | scr=/ | ejb=JobdeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[6] waitstate | act=waitstate | src=JDI(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[4] รับทราบของานเพิ่มเติมงาน | act=confirm | src=JAI(active) | scr=/ | ejb=JobappendFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### GEN_MW_JobTrack [General]
```
[1] สร้างทะเบียนคุมงาน | act=newFrom | src=JB([INITIAL]) | scr=JB/create | ejb=JobformFacade.create,JobformFacade.update
[2] ของาน | act=newFrom | src=JB(active) | scr=JQ/create | ejb=JobrequestFacade.create
[4] เปลี่ยนสถานะโปรเจค | act=newFrom | src=JB(active) | scr=JS/create | ejb=JobsubmitFacade.create,ApproveFacade.create,JobrequestFacade.create
[5] ส่งงาน | act=newFrom | src=JQ(wait),JQ(wait) | scr=JD/create | ejb=WFControllerFacade.changeStateWFDIList,JobdeliveryFacade.create,ApproveFacade.create,JobdeliveryFacade.update
[6] NotifyJobformJB | act=confirm | src=JB(active) | scr=/ | ejb=JobformFacade.getWFDIReferenceList,NotificationFacade.create,JobformFacade.update
[7] ยืนยันเปลี่ยนสถานะโปรเจค | act=approve | src=JS(approvestate) | scr=/ | ejb=JobsubmitFacade.getWFDIReferenceList
[12] NotifyJobRequestJQ | act=confirm | src=JQ(wait),JQ(active) | scr=/ | ejb=JobrequestFacade.getWFDIReferenceList,NotificationFacade.create,JobrequestFacade.update
[9] รับงาน | act=approve | src=JD(approvestate) | scr=/ | ejb=JobdeliveryFacade.getWFDIReferenceList
[8] waitstate | act=waitstate | src=JS(success) | scr=/ | ejb=WFControllerFacade.waitstate
[14] waitstate | act=waitstate | src=JD(active) | scr=/ | ejb=WFControllerFacade.waitstate
[10] waitstate | act=waitstate | src=JD(success1) | scr=/ | ejb=WFControllerFacade.waitstate
[11] รับทราบของานเพิ่มเติม | act=confirm | src=JA(active) | scr=/ | ejb=JobappendFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### GEN_MW_JobTrack2 [General]
```
[1] สร้างทะเบียนคุมงาน | act=newFrom | src=JB([INITIAL]) | scr=JB/create | ejb=JobformFacade.create
[2] ของาน | act=newFrom | src=JB(active) | scr=JQ/create | ejb=JobrequestFacade.create
[4] เปลี่ยนสถานะงาน | act=newFrom | src=JB(active) | scr=JS/create | ejb=JobsubmitFacade.create,ApproveFacade.create
[5] ส่งงาน | act=newFrom | src=JQ(wait),JQ(wait) | scr=JD/create | ejb=WFControllerFacade.changeStateWFDIList,JobdeliveryFacade.create,ApproveFacade.create,JobdeliveryFacade.update
[7] ยืนยันเปลี่ยนสถานะงาน | act=approve | src=JS(approvestate) | scr=/ | ejb=JobsubmitFacade.getWFDIReferenceList
[11] waitstate | act=waitstate | src=JS(active) | scr=/ | ejb=WFControllerFacade.waitstate
[9] รับงาน | act=approve | src=JD(approvestate) | scr=/ | ejb=JobdeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[10] waitstate | act=waitstate | src=JS(success) | scr=/ | ejb=WFControllerFacade.waitstate
[6] waitstate | act=waitstate | src=JD(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[8] รับทราบของานเพิ่มเติม | act=confirm | src=JA(active) | scr=/ | ejb=JobappendFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
## GEN_PC

### GEN_PC_001
```
[1] สร้างใบขอซื้อ | act=newFrom | src=PR([INITIAL]) | scr=PR/create | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.create,ApproveFacade.create,PrFacade.update
[2] แก้ไขใบขอซื้อ | act=update | src=PR(new) | scr=PR/create | ejb=PrFacade.update
[3] ส่งไปอนุมัติระดับหัวหน้าแผนก | act=confirm | src=PR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList,ApproveFacade.create
[4] อนุมัติใบขอซื้อระดับหัวหน้าแผนก | act=approve | src=PR(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList,PrFacade.update
[5] ระบุ ราคา,vendor | act=update | src=PR(wait1) | scr=PR/create | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.update
[6] เอกสารแนบการอนุมัติใบขอซื้อ | act=waitstate | src=PR(wait1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] แยกส่งไปขอซื้อตามกลุ่ม | act=confirm | src=PR(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList
[8] รออนุมัติขอซื้อตามกลุ่ม | act=waitstate | src=PR(wait2) | scr=/ | ejb=WFControllerFacade.waitstate
[9] ทำกระบวนการเมื่ออนุมัติครบทุกกลุ่ม | act=confirm | src=PR(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList
[10] รอสร้างใบสั่งซื้อ | act=waitstate | src=PR(active) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_PC_002_1
```
[1] สร้างใบขอซื้อแยกกลุ่ม A | act=newFrom | src=PIA([INITIAL]) | scr=PIA/create | ejb=PriFacade.create
[2] Auto ยืนยันใบขอซื้อแยกกลุ่ม A | act=confirm | src=PIA(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[3] รออนุมัติครบทุกกลุ่ม | act=waitstate | src=PIA(active) | scr=/ | ejb=WFControllerFacade.waitstate
[4] อนุมัติใบขอซื้อแยกกลุ่ม A เงื่อนไขแบบที่1 | act=approve | src=PIA(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
[5] อนุมัติใบขอซื้อแยกกลุ่ม A เงื่อนไขแบบที่2ระดับ1 | act=approve | src=PIA(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[6] เอกสารแนบการอนุมัติใบขอซื้อแยกกลุ่ม A | act=waitstate | src=PIA(wait2),PIA(active),PIA(active) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบขอซื้อแยกกลุ่ม A เงื่อนไขแบบที่2ระดับ2 | act=approve | src=PIA(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
```
### GEN_PC_002_2
```
[1] สร้างใบขอซื้อแยกกลุ่ม B | act=newFrom | src=PIB([INITIAL]),PR(wait)@GEN_PC_001 | scr=PIB/create | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.create
[2] Auto ยืนยันใบขอซื้อแยกกลุ่ม B | act=confirm | src=PIB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[3] อนุมัติใบขอซื้อแยกกลุ่ม B เงื่อนไขแบบที่1 | act=approve | src=PIB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
[4] อนุมัติใบขอซื้อแยกกลุ่ม B เงื่อนไขแบบที่2 ระดับ1 | act=approve | src=PIB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบขอซื้อแยกกลุ่ม B เงื่อนไขแบบที่2 ระดับ2 | act=approve | src=PIB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
```
### GEN_PC_002_3
```
[1] สร้างใบขอซื้อแยกกลุ่ม C | act=newFrom | src=PIC([INITIAL]),PR(wait)@GEN_PC_001 | scr=PIC/create | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.create
[2] Auto ยืนยันใบขอซื้อแยกกลุ่ม C | act=confirm | src=PIC(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[3] อนุมัติใบขอซื้อแยกกลุ่ม C เงื่อนไขแบบที่1 | act=approve | src=PIC(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
[4] อนุมัติใบขอซื้อแยกกลุ่ม C เงื่อนไขแบบที่2 ระดับ1 | act=approve | src=PIC(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบขอซื้อแยกกลุ่ม C เงื่อนไขแบบที่2 ระดับ2 | act=approve | src=PIC(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
```
### GEN_PC_002_4
```
[1] สร้างใบขอซื้อแยกกลุ่ม D | act=newFrom | src=PID([INITIAL]),PR(wait)@GEN_PC_001 | scr=PID/create | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.create
[2] Auto ยืนยันใบขอซื้อแยกกลุ่ม D | act=confirm | src=PID(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[3] อนุมัติใบขอซื้อแยกกลุ่ม D เงื่อนไขแบบที่1 | act=approve | src=PID(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
[4] อนุมัติใบขอซื้อแยกกลุ่ม D เงื่อนไขแบบที่2 ระดับ1 | act=approve | src=PID(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบขอซื้อแยกกลุ่ม D เงื่อนไขแบบที่2 ระดับ2 | act=approve | src=PID(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
```
### GEN_PC_002_5
```
[1] สร้างใบขอซื้อแยกกลุ่ม E | act=newFrom | src=PIE([INITIAL]),PR(wait)@GEN_PC_001 | scr=PIE/create | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.create
[2] Auto ยืนยันใบขอซื้อแยกกลุ่ม E | act=confirm | src=PIE(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[3] อนุมัติใบขอซื้อแยกกลุ่ม E เงื่อนไขแบบที่1 | act=approve | src=PIE(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
[4] อนุมัติใบขอซื้อแยกกลุ่ม Eเงื่อนไขแบบที่2 ระดับ1 | act=approve | src=PIE(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติใบขอซื้อแยกกลุ่ม E เงื่อนไขแบบที่2 ระดับ2 | act=approve | src=PIE(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
```
### GEN_PC_003
```
[1] สร้างใบสั่งซื้อ | act=newFrom | src=PO([INITIAL]),PR(active)@GEN_PC_001,PR(activeP)@GEN_PC_001 | scr=PO/create | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.create,PoFacade.update
[2] แก้ไขใบสั่งซื้อ | act=update | src=PO(new) | scr=PO/create | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.update
[3] ส่งไปอนุมัติใบสั่งซื้อ | act=confirm | src=PO(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList,ApproveFacade.create
[18] waitstate | act=waitstate | src=PO(deliver) | scr=/ | ejb=WFControllerFacade.waitstate
[11] ปิดใบสั่งซื้อ | act=confirm | src=PO(successAP1),PO(active2),PO(active3),PO(active4),PO(active5),PO(active1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[4] อนุมัติใบสั่งซื้อเงื่อนไขแบบที่1 | act=approve | src=PO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList
[5] อนุมัติใบสั่งซื้อเงื่อนไขแบบที่2 | act=approve | src=PO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList
[6] อนุมัติใบสั่งซื้อเงื่อนไขแบบที่3 | act=approve | src=PO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList
[7] Auto ยืนยันใบ PO | act=confirm | src=PO(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentPO
[8] เอกสารแนบการอนุมัติใบสั่งซื้อ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[14] ซื้อสินค้าเชื่อ | act=waitstate | src=PO(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[10] Auto ปิดถ้า Po หมดอายุ | act=confirm | src=PO(active1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[12] ซื้อเงินมัดจำ/ซื้อเงินสด | act=waitstate | src=PO(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ซื้อบริการ | act=waitstate | src=PO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
[17] ซื้อ Consignment | act=waitstate | src=PO(active4) | scr=/ | ejb=WFControllerFacade.waitstate
[16] ซื้อบริการชำระเงินตามสัญญา | act=waitstate | src=PO(active5) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_PC_004
```
[1] สร้างใบสัญญา | act=newFrom | src=CO([INITIAL]) | scr=CO/create | ejb=ContractFacade.create
[3] ใบสัญญา (Auto ทันที) | act=confirm | src=CO(new) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
[4] ยืนยันใบสัญญา | act=confirm | src=CO(new1) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
[6] ยืนยันใบสัญญา | act=confirm | src=CO(new2) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
[7] ยืนยันใบสัญญา | act=confirm | src=CO(active1) | scr=/ | ejb=ContractFacade.getWFDIReferenceList,ApproveFacade.create
[8] แก้ไขใบสัญญา | act=update | src=CO(active1) | scr=CO/create | ejb=ContractFacade.update
[5] อนุมัติใบสัญญาเงื่อนไขแบบที่ 1 | act=approve | src=CO(approvestate) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
[10] อนุมัติใบสัญญาเงื่อนไขแบบที่ 2 | act=approve | src=CO(approvestate) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
[12] อนุมัติใบสัญญาเงื่อนไขแบบที่ 3 | act=approve | src=CO(approvestate) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
```
### GEN_PC_005
```
[1] สร้างใบรับสินค้า | act=newFrom | src=IB([INITIAL]),PO(active1)@GEN_PC_003,PO(active1P)@GEN_PC_003,PO(active2)@GEN_PC_003,PO(active2P)@GEN_PC_003,PO(active4)@GEN_PC_003,PO(active4P)@GEN_PC_003,PO(successAP1)@GEN_PC_003,PO(successAP1P)@GEN_PC_003,PO(successAP2)@GEN_PC_003,PO(successAP2P)@GEN_PC_003 | scr=IB/create | ejb=InbounddeliveryFacade.create,InbounddeliveryFacade.update,WFControllerFacade.changeStateWFDIList
[2] ใบรับสินค้า (Auto ทันที) | act=confirm | src=IB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[4] ยืนยันใบรับสินค้า | act=confirm | src=IB(new1),IB(new3) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create,WFControllerFacade.changeStateWFDIList
[5] แก้ไขใบรับสินค้า | act=update | src=IB(new1) | scr=IB/create | ejb=InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[6] ยืนยันใบรับสินค้า | act=confirm | src=IB(new2) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[9] อนุมัติใบรับสินค้าที่ติด Tolerance | act=approve | src=IB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
[7] รอยืนยันใบรับสินค้า | act=waitstate | src=IB(wait_gr) | scr=/ | ejb=WFControllerFacade.waitstate
[17] แก้ไขใบรับสินค้า | act=update | src=IB(new3) | scr=IB/create | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[10] ยืนยันใบรับสินค้าที่ผ่านการอนุมัติ Tolerance | act=confirm | src=IB(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
[8] Auto ปรับปรุงใบรับสินค้า (สำเร็จ) | act=confirm | src=IB(success_gr) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentIB
[13] Auto ปรับปรุงใบรับสินค้า (ไม่สำเร็จ) | act=confirm | src=IB(unsuccess_gr) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
[11] รับสินค้าจากการซื้อ | act=waitstate | src=IB(wait_gr) | scr=/ | ejb=WFControllerFacade.waitstate
[12] ส่งคืนสินค้าจากการซื้อ | act=waitstate | src=IB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_PC_005_Inbound
```
[1] สร้างใบรับสินค้า | act=newFrom | src=IB([INITIAL]),PO(active1)@GEN_PC_003,PO(active2)@GEN_PC_003,PO(active4)@GEN_PC_003,PO(successAP1)@GEN_PC_003,PO(successAP2)@GEN_PC_003 | scr=IB/create | ejb=InbounddeliveryFacade.create,InbounddeliveryFacade.update
[2] ใบรับสินค้า (Auto ทันที) | act=confirm | src=IB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
[4] ยืนยันใบรับสินค้า | act=confirm | src=IB(new1) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create,WFControllerFacade.changeStateWFDIList
[5] แก้ไขใบรับสินค้า | act=update | src=IB(new1) | scr=IB/create | ejb=InbounddeliveryFacade.update
[6] ยืนยันใบรับสินค้า | act=confirm | src=IB(new2) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[9] อนุมัติใบรับสินค้าที่ติด Tolerance | act=approve | src=IB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
[7] Auto ยืนยันใบรับสินค้า | act=confirm | src=IB(active) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
[10] ยืนยันใบรับสินค้าที่ผ่านการอนุมัติ Tolerance | act=confirm | src=IB(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
[8] รับสินค้าจากการขาย | act=waitstate | src=IB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[11] ส่งคืนสินค้าจากการขาย | act=waitstate | src=IB(active1CN) | scr=/ | ejb=WFControllerFacade.waitstate
[12] รับสินค้าจากการซื้อฝาก | act=waitstate | src=IB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ส่งคืนสินค้าจากการซื้อฝาก | act=waitstate | src=IB(active2CN) | scr=/ | ejb=WFControllerFacade.waitstate
[14] ซื้อฝากสินค้า | act=waitstate | src=IB(active3) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_PC_006
```
[1] สร้างใบคืนสินค้า | act=newFrom | src=IB5([INITIAL]),PO(success)@GEN_PC_003,PO(successIBP)@GEN_PC_003,PO(successIB)@GEN_PC_003,PO(active1)@GEN_PC_003,PO(active2)@GEN_PC_003,PO(active1P)@GEN_PC_003,IB(active)@GEN_PC_005,IB(active1)@GEN_PC_005,IB(active1P)@GEN_PC_005,IB(active2)@GEN_PC_005,IB(active3)@GEN_PC_005,IB(success)@GEN_PC_005 | scr=IB5/create | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.create,InbounddeliveryFacade.update
[4] ใบส่งคืนสินค้า(Auto) ทันที | act=confirm | src=IB5(new),IB5(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[5] ยืนยันใบส่งคืนสินค้า | act=confirm | src=IB5(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
[7] ขอแก้ไขใบส่งคืนสินค้า | act=confirm | src=IB5(new1) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
[8] ยืนยันใบส่งคืนสินค้า | act=confirm | src=IB5(new2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
[6] ส่งคืนสินค้าจากการซื้อ | act=waitstate | src=IB5(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
[11] แก้ไขใบส่งคืนสินค้า | act=update | src=IB5(new3) | scr=IB5/create | ejb=InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[9] Auto ปรับปรุง ใบส่งคืน(สำเร็จ) | act=confirm | src=IB5(success_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentIB
[10] Auto ปรับปรุงใบส่งคืนสินค้า(ไม่สำเร็จ) | act=confirm | src=IB5(unsuccess_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
```
### GEN_PC_Purchase4 [General]
```
[1] สร้างใบขออนุมัติซื้อ | act=newFrom | src=Pr([INITIAL]) | scr=Pr/create | ejb=PrFacade.create,ApproveFacade.create,PrFacade.update
[2] อนุมัติใบขออนุมัติซื้อโดยหัวหน้างาน | act=approve | src=Pr(approvestate) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[4] ปรับปรุงราคาในใบขออนุมัติซื้อ | act=update | src=Pr(wait1) | scr=Pr/create | ejb=PrFacade.update
[5] ส่งขออนุมัติซื้อ | act=confirm | src=Pr(wait1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[6] รอสร้างใบสั่งซื้อ | act=waitstate | src=Pr(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[7] สร้างใบสั่งซื้อ | act=newFrom | src=Pr(active) | scr=Po/create | ejb=PoFacade.create,ApproveFacade.create
[8] สร้างใบรับสินค้า | act=newFrom | src=Po(active) | scr=IB/create | ejb=InbounddeliveryFacade.create
[10] อนุมัติใบสั่งซื้อ 1 | act=approve | src=Po(approvestate) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[12] อนุมัติใบสั่งซื้อ 2 | act=approve | src=Po(approvestate) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[14] อนุมัติใบสั่งซื้อ 3 | act=approve | src=Po(approvestate) | scr=/ | ejb=PoFacade.getWFDIReferenceList
```
## GEN_PMS

### GEN_PMS_001_Plan_Task_Update
```
[1] สร้างใบ Plan Task Update | act=newFrom | src=PTU([INITIAL]) | scr=PTU/create | ejb=PlantaskupdateFacade.create
[7] ยืนยันใบ Plan Task Update อัตโนมัติ | act=confirm | src=PTU(new) | scr=/ | ejb=PlantaskupdateFacade.getWFDIReferenceList
[3] ยืนยันใบ Plan Task Update | act=confirm | src=PTU(wait) | scr=/ | ejb=PlantaskupdateFacade.getWFDIReferenceList
[9] แก้ไขใบ Plan Task Update | act=update | src=PTU(wait) | scr=PTU/create | ejb=PlantaskupdateFacade.update
```
### GEN_PMS_002_Actual_Task_Update
```
[1] สร้างใบ Actual Task Update | act=newFrom | src=ATU([INITIAL]),AR5(active1)@GEN_FI_005_AR5,AR4(active)@GEN_FI_005_AR4 | scr=ATU/create | ejb=ActualtaskupdateFacade.create
[7] ยืนยันใบ Actual Task Update อัตโนมัติ | act=confirm | src=ATU(new) | scr=/ | ejb=ActualtaskupdateFacade.getWFDIReferenceList
[3] ยืนยันใบ Actual Task Update | act=confirm | src=ATU(wait) | scr=/ | ejb=ActualtaskupdateFacade.getWFDIReferenceList
[9] แก้ไขใบ Actual Task Update | act=update | src=ATU(wait) | scr=ATU/create | ejb=ActualtaskupdateFacade.update
[5] auto update task | act=confirm | src=ATU(active) | scr=/ | ejb=ActualtaskupdateFacade.getWFDIReferenceList
```
### GEN_PMS_003_Draft_Task_Update
```
[1] สร้างใบ Draft Task Update | act=newFrom | src=DTU([INITIAL]) | scr=DTU/create | ejb=DrafttaskupdateFacade.create
[4] รอยืนยันใบ Draft Task Update | act=confirm | src=DTU(new) | scr=/ | ejb=DrafttaskupdateFacade.getWFDIReferenceList
[5] ยืนยันใบ Draft Task Update | act=confirm | src=DTU(wait) | scr=/ | ejb=DrafttaskupdateFacade.getWFDIReferenceList
```
### GEN_PMS_003_Leaveform
```
[1] สร้างใบลา | act=newFrom | src=LF([INITIAL]) | scr=LF/create | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.create
[7] ยืนยันใบลา | act=confirm | src=LF(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.getWFDIReferenceList
[3] ยืนยันใบลา | act=confirm | src=LF(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.getWFDIReferenceList
[9] แก้ไขใบลา | act=update | src=LF(wait) | scr=LF/create | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.update
```
## GEN_POS

### GEN_POS_001_POSOB
```
[1] CreatePOSOB | act=newFrom | src=POSOB([INITIAL]) | scr=POSOB/create | ejb=WFControllerFacade.changeStateWFDIList,PosoutbounddeliveryFacade.create,ApproveFacade.create
[8] waitstate | act=waitstate | src=POSOB(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[3] Send | act=confirm | src=POSOB(wait) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
[9] VoidPOSOB | act=confirm | src=POSOB(wait) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
[7] auto ยืนยัน | act=confirm | src=POSOB(new1) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
[5] อนุมัติรายการ | act=approve | src=POSOB(approvestate) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
[4] ยืนยันรายการหลังอนุมัติ | act=confirm | src=POSOB(wait1) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
```
### GEN_POS_002_Outbound [gen]
```
[1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
[2] ใบส่งสินค้า (Auto ทันที) | act=confirm | src=OB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
[4] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
[5] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=OutbounddeliveryFacade.update
[6] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[8] waitstate | act=waitstate | src=OB(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_POS_002_Outbound_UPDATE [gen]
```
[1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(active4)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(successAR2)@GEN_SD_001 | scr=OB/create | ejb=OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
[2] ใบส่งสินค้า (Auto ทันที) | act=confirm | src=OB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
[4] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[5] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=OutbounddeliveryFacade.update
[6] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[8] waitstate | act=waitstate | src=OB(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_POS_003_POSOB5 [POS]
```
[1] CreatePOSOB5 | act=newFrom | src=POSOB5([INITIAL]),POSOB5(wait) | scr=POSOB5/create | ejb=PosoutbounddeliveryFacade.create
[5] waitstate | act=waitstate | src=POSOB5(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[6] Send | act=confirm | src=POSOB5(new) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
[7] VoidPOSOB5 | act=confirm | src=POSOB5(new) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
[8] EditPOSOB5 | act=update | src=POSOB5(new) | scr=POSOB5/create | ejb=PosoutbounddeliveryFacade.update
[10] auto confirm POSOB5 | act=confirm | src=POSOB5(new1) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
```
### GEN_POS_004_changePOSOB
```
[1] สร้างใบแก้ไขข้อมูลคู่ค้า | act=newFrom | src=CPOSOB([INITIAL]) | scr=CPOSOB/create | ejb=ChangeposoutbounddeliveryFacade.create
[2] AutoConfirmCPOSOB | act=confirm | src=CPOSOB(new) | scr=/ | ejb=ChangeposoutbounddeliveryFacade.getWFDIReferenceList
```
### GEN_POS_005_POSIV [POS]
```
[1] สร้างใบกำกับภาษีPOS | act=newFrom | src=POSIV([INITIAL]) | scr=POSIV/create | ejb=PossalestaxinvoiceFacade.create
[2] AutoConfirmPOSIV | act=confirm | src=POSIV(new) | scr=/ | ejb=PossalestaxinvoiceFacade.getWFDIReferenceList,PosoutbounddeliveryFacade.update
```
### GEN_POS_006_POSIB
```
[1] CreatePOSIB | act=newFrom | src=POSIB([INITIAL]) | scr=POSIB/create | ejb=PosinbounddeliveryFacade.create
[8] waitstate | act=waitstate | src=POSIB(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[3] Send | act=confirm | src=POSIB(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
[9] VoidPOSIB | act=confirm | src=POSIB(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
[5] auto ยืนยัน | act=confirm | src=POSIB(new1) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
[10] อนุมัติรายการ | act=approve | src=POSIB(approvestate) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
[4] ยืนยันรายการหลังอนุมัติ | act=confirm | src=POSIB(wait1) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
```
### GEN_POS_007_POSIB5
```
[1] CreatePOSIB | act=newFrom | src=POSIB([INITIAL]) | scr=POSIB5/create | ejb=PosinbounddeliveryFacade.create
[8] waitstate | act=waitstate | src=POSIB5(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[3] confirm | act=confirm | src=POSIB5(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[9] confirm | act=confirm | src=POSIB5(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[5] update | act=update | src=POSIB5(new) | scr=POSIB5/create | ejb=PosinbounddeliveryFacade.update
```
### GEN_POS_008_POSIBU
```
[1] CreatePOSIBU | act=newFrom | src=POSIB([INITIAL]) | scr=POSIBU/create | ejb=PosinbounddeliveryupdateFacade.create
[8] confirm | act=confirm | src=POSIBU(wait) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
[3] Send | act=confirm | src=POSIBU(wait) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
[9] VoidPOSIB | act=confirm | src=POSIBU(wait) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
[5] EditPOSIB | act=update | src=POSIBU(new) | scr=POSIBU/create | ejb=PosinbounddeliveryupdateFacade.update
```
## GEN_Reminder

### GEN_Reminder [Reminder]
```
[1] Create Reminder | act=newFrom | src=REM([INITIAL]) | scr=REM/create | ejb=ReminderFacade.create
[2] waitstate | act=waitstate | src=REM(new) | scr=/ | ejb=WFControllerFacade.waitstate
```
## GEN_SD

### GEN_SD_001 [General]
```
[1] สร้างใบสั่งขาย | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.create,SaleorderFacade.update
[2] แก้ไขใบสั่งขาย | act=update | src=SO(new) | scr=SO/create | ejb=SaleorderFacade.update
[3] ส่งไปอนุมัติใบสั่งขาย | act=confirm | src=SO(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,SaleorderFacade.getWFDIReferenceList,ApproveFacade.create
[4] อนุมัติใบสั่งขายเงื่อนไขแบบที่1 | act=approve | src=SO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.getWFDIReferenceList
[5] อนุมัติใบสั่งขายเงื่อนไขแบบที่2 | act=approve | src=SO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.getWFDIReferenceList
[6] อนุมัติใบสั่งขายเงื่อนไขแบบที่3 | act=approve | src=SO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.getWFDIReferenceList
[7] Auto ยืนยันใบ SD | act=confirm | src=SO(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,SaleorderFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentSO
[11] ปิดใบสั่งขาย | act=confirm | src=SO(active2),SO(active3),SO(active4),SO(active5),SO(active1),SO(active1P),SO(active2P),SO(active3P),SO(active4P),SO(active5P) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[8] เอกสารแนบการอนุมัติใบสั่งขาย | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[9] ขายเชื่อ | act=waitstate | src=SO(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[10] Auto ปิดถ้า SO หมดอายุ | act=confirm | src=SO(active1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[12] ขายเงินมัดจำ/ขายเงินสด | act=waitstate | src=SO(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ขายบริการ | act=waitstate | src=SO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
[14] ขาย Consignment | act=waitstate | src=SO(active4) | scr=/ | ejb=WFControllerFacade.waitstate
[17] ขายบริการชำระเป็นงวด | act=waitstate | src=SO(active5) | scr=/ | ejb=WFControllerFacade.waitstate
[16] รอปิดเอกสาร | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
[18] รอปิดเอกสาร2 | act=waitstate | src=SO(active1P) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_SD_002 [gen]
```
[1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(active4)@GEN_SD_001,SO(successAR2)@GEN_SD_001 | scr=OB/create | ejb=OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
[2] ใบส่งสินค้า (Auto ทันที) | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[4] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create,WFControllerFacade.changeStateWFDIList
[5] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=OutbounddeliveryFacade.update
[6] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[9] อนุมัติใบส่งสินค้าที่ติด Tolerance | act=approve | src=OB(approvestate) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[10] ยืนยันใบส่งสินค้าที่ผ่านการอนุมัติ Tolerance | act=confirm | src=OB(active) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[11] ส่งสินค้าจากการขาย | act=waitstate | src=OB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[12] รับคืนสินค้าจากการขาย | act=waitstate | src=OB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_SD_002_Outbound [gen]
```
[1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(active4)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(successAR2)@GEN_SD_001,SO(active1P)@GEN_SD_001,SO(active2P)@GEN_SD_001,SO(successAR1P)@GEN_SD_001,SO(active4P)@GEN_SD_001,SO(successAR2P)@GEN_SD_001 | scr=OB/create | ejb=OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
[2] ใบส่งสินค้า (Auto ทันที) | act=confirm | src=OB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[4] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1),OB(new3) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
[5] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[6] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
[9] อนุมัติใบส่งสินค้าที่ติด Tolerance | act=approve | src=OB(approvestate),OB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
[8] Auto ยืนยันใบส่งสินค้า | act=confirm | src=OB(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentOB
[18] แก้ไขใบส่งสินค้า | act=update | src=OB(new3) | scr=OB/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[10] ยืนยันใบส่งสินค้าที่ผ่านการอนุมัติ Tolerance | act=waitstate | src=OB(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
[11] ส่งสินค้าจากการขาย | act=waitstate | src=OB(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
[12] ส่งสินค้าจากการขายฝาก | act=waitstate | src=OB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ขายสินค้าฝาก | act=waitstate | src=OB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
[7] settle บางส่วน | act=waitstate | src=OB(success1st) | scr=/ | ejb=WFControllerFacade.waitstate
[14] เบิกสินค้าเพื่อขาย | act=waitstate | src=OB(success2st) | scr=/ | ejb=WFControllerFacade.waitstate
[15] Auto ปรับปรุงใบส่งสินค้า(สำเร็จ) | act=confirm | src=OB(success_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentOB
[16] Auto ปรับปรุงใบส่งสินค้า(ไม่สำเร็จ) | act=confirm | src=OB(unsuccess_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
```
### GEN_SD_003_RepairOrder [General]
```
[1] สร้างใบสั่งซ่อมสินค้า | act=newFrom | src=RO([INITIAL]),SO(active1DL)@GEN_SD_001,SO(active1DL_R)@GEN_SD_001,SO(active2DL)@GEN_SD_001,SO(active2DL_R)@GEN_SD_001,SO(success_R)@GEN_SD_001,SO(success)@GEN_SD_001 | scr=RO/create | ejb=RepairorderFacade.create
[2] ยืนยันใบสั่งซ่อมสินค้า | act=confirm | src=RO(new) | scr=/ | ejb=RepairorderFacade.getWFDIReferenceList,ApproveFacade.create
[5] แก้ไขใบสั่งซ่อมสินค้า | act=update | src=RO(wait) | scr=RO/create | ejb=RepairorderFacade.update
[4] อนุมัติใบสั่งซ่อมสินค้า | act=approve | src=RO(approvestate) | scr=/ | ejb=RepairorderFacade.getWFDIReferenceList
```
### GEN_SD_004_RebateUpdate [General]
```
[1] สร้างใบปรับปรุงคะแนนสะสม | act=newFrom | src=RBU([INITIAL]) | scr=RBU/create | ejb=RebateupdateFacade.create
[2] ยืนยันใบปรับปรุงคะแนนสะสม | act=confirm | src=RBU(new) | scr=/ | ejb=RebateupdateFacade.getWFDIReferenceList
[5] แก้ไขใบปรับปรุงคะแนนสะสม | act=update | src=RBU(wait) | scr=RBU/create | ejb=RebateupdateFacade.update
[6] ยืนยันใบปรับปรุงคะแนนสะสม | act=confirm | src=RBU(wait) | scr=/ | ejb=RebateupdateFacade.getWFDIReferenceList
```
### GEN_SD_005_SaleOperationPlan
```
[1] สร้างใบประมาณการยอดขาย | act=newFrom | src=SOP([INITIAL]) | scr=SOP/create | ejb=SopFacade.create
[2] ยืนยันใบประมาณการยอดขาย (Auto ทันที) | act=confirm | src=SOP(new) | scr=/ | ejb=SopFacade.getWFDIReferenceList
[3] ยืนยันใบประมาณการยอดขาย | act=confirm | src=SOP(wait) | scr=/ | ejb=SopFacade.getWFDIReferenceList
[5] รอบันทึกรายการบัญชี | act=waitstate | src=SOP(success),SOP(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_SD_006 [General]
```
[1] สร้างใบรับคืนสินค้า | act=newFrom | src=OB5([INITIAL]) | scr=OB5/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
[4] ใบรับคืนสินค้า(Auto) ทันที | act=confirm | src=OB5(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber,OutbounddeliveryFacade.update
[6] Auto ยืนยันคืนสินค้า | act=confirm | src=OB5(new2),OB5(active2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,OutbounddeliveryFacade.update,PluginControllerFacade.changeStateParentOB5
[5] ยืนยันใบรับคืนสินค้า | act=confirm | src=OB5(new1),OB5(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,OutbounddeliveryFacade.update
[7] ขอแก้ไขใบรับคืนสินค้า | act=confirm | src=OB5(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[3] ดึงใบกำกับภาษีอ้างอิงใหม่ | act=confirm | src=OB5(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[12] แก้ไขใบรับคืนสินค้า | act=update | src=OB5(new3) | scr=OB5/create | ejb=OutbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
[9] รับคืนสินค้าจากการขาย | act=waitstate | src=OB5(wait_gr) | scr=/ | ejb=WFControllerFacade.waitstate
[10] รับคืนจากการฝากสินค้า | act=waitstate | src=OB5(active2CN) | scr=/ | ejb=WFControllerFacade.waitstate
[11] รับคืนากการฝากสินค้าจ | act=waitstate | src=OB5(active2CN) | scr=/ | ejb=WFControllerFacade.waitstate
[13] Auto ยืนยันคืนสินค้า2 | act=confirm | src=OB5(success_gr) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentOB5
[14] Auto ยืนยันคืนสินค้าฝาก2 | act=confirm | src=OB5(unsuccess_gr) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
```
### GEN_SD_007_Dayend
```
[1] สร้างใบปิดสิ้นวัน | act=newFrom | src=DE([INITIAL]) | scr=DE/create | ejb=DayendtransactionFacade.create
[2] ยืนยันใบปิดสิ้นวัน(Auto ทันที) | act=confirm | src=DE(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,DayendtransactionFacade.getWFDIReferenceList
[3] ยืนยันใบปิดสิ้นวัน | act=confirm | src=DE(wait) | scr=/ | ejb=DayendtransactionFacade.getWFDIReferenceList
[5] รอบันทึกรายการบัญชี | act=waitstate | src=DE(success),DE(success) | scr=/ | ejb=WFControllerFacade.waitstate
```
### GEN_SD_008_POSDayend
```
[1] สร้างใบปิดสิ้นวันจากPOS | act=newFrom | src=PDE([INITIAL]) | scr=PDE/create | ejb=PosdayendFacade.create
[3] ยืนยันใบปิดสิ้นวันจากPOS(Auto ทันที) | act=confirm | src=PDE(new) | scr=/ | ejb=PosdayendFacade.getWFDIReferenceList
[4] แก้ไขใบปิดสิ้นวันจากPOS | act=update | src=PDE(wait) | scr=PDE/create | ejb=PosdayendFacade.update
[9] ยืนยันใบปิดสิ้นวันจากPOS | act=confirm | src=PDE(wait) | scr=/ | ejb=PosdayendFacade.getWFDIReferenceList
```
### GEN_SD_009_Memberpoint
```
[1] สร้างใบสะสมแต้ม | act=newFrom | src=MP([INITIAL]) | scr=MP/create | ejb=MemberpointFacade.create
[2] ใบสะสมแต้ม (Auto ทันที) | act=confirm | src=MP(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,MemberpointFacade.getWFDIReferenceList
[5] ยืนยันใบสะสมแต้ม | act=confirm | src=MP(wait) | scr=/ | ejb=MemberpointFacade.getWFDIReferenceList
[7] แก้ไขใบสะสมแต้ม | act=update | src=MP(wait) | scr=MP/create | ejb=MemberpointFacade.update
```
## GEN_SUN

### GEN_SUN_001_PowerOfAttorney
```
[1] สร้างหนังสือมอบอำนาจ | act=newFrom | src=PA([INITIAL]) | scr=PA/create | ejb=PowerofattorneyFacade.create
[3] แก้ไขหนังสือมอบอำนาจ | act=update | src=PA(success) | scr=PA/create | ejb=PowerofattorneyFacade.update
```
### GEN_SUN_002_Loanform
```
[1] สร้างใบคำขอสินเชื่อ | act=newFrom | src=LAF([INITIAL]) | scr=LAF/create | ejb=FormsunFacade.create
[3] แก้ไขใบคำขอสินเชื่อ | act=update | src=LAF(success) | scr=LAF/create | ejb=FormsunFacade.update
```
### GEN_SUN_003_LoanAccountStatus
```
[1] สร้างเอกสารสถานะบัญชีเงินกู้ | act=newFrom | src=LAS([INITIAL]) | scr=LAS/create | ejb=LoanaccountstatusFacade.create
[3] ยืนยันเอกสารสถานะบัญชีเงินกู้ | act=confirm | src=LAS(new) | scr=/ | ejb=LoanaccountstatusFacade.getWFDIReferenceList
```
### GEN_SUN_004_SunInquiry
```
[3] สร้างเอกสารสอบถามข้อมูลทรัพย์ | act=newFrom | src=SIQ([INITIAL]) | scr=SIQ/create | ejb=SuninquiryFacade.create
[4] auto เอกสารสอบถามข้อมูลทรัพย์ | act=confirm | src=SIQ(new) | scr=/ | ejb=SuninquiryFacade.getWFDIReferenceList
```
## PM

### PM_Repair_ASSET [PM]
```
[1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=newFrom | src=WOA([INITIAL]) | scr=WOA/create | ejb=WorkorderFacade.create,JobticketFacade.create,WFControllerFacade.changeStateWFDIList
[2] นัดหมายซ่อมสินทรัพย์ | act=newFrom | src=WOA(new) | scr=JTA/create | ejb=JobticketFacade.create,WFControllerFacade.changeStateWFDIList
[4] ดำเนินการซ่อมสินทรัพย์ | act=update | src=JTA(new),JTA(wait) | scr=JTA/create | ejb=JobticketFacade.update,WFControllerFacade.changeStateWFDIList
[5] ปิดงานซ่อมสินทรัพย์ | act=update | src=JTA(active) | scr=JTA/create | ejb=JobticketFacade.update,WFControllerFacade.changeStateWFDIList
```
### PM_Repair_ASSET_TMP [PM]
```
[1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=newFrom | src=WOA([INITIAL]) | scr=WOA/create | ejb=WorkorderFacade.create,JobticketFacade.create,WFControllerFacade.changeStateWFDIList
[2] นัดหมายซ่อมสินทรัพย์ | act=newFrom | src=WOA(new) | scr=JTA/create | ejb=JobticketFacade.create,WFControllerFacade.changeStateWFDIList
[4] ดำเนินการซ่อมสินทรัพย์ | act=update | src=JTA(new),JTA(wait) | scr=JTA/create | ejb=JobticketFacade.update,WFControllerFacade.changeStateWFDIList
[5] ปิดงานซ่อมสินทรัพย์ | act=update | src=JTA(active) | scr=JTA/create | ejb=JobticketFacade.update,WFControllerFacade.changeStateWFDIList
```
## POS

### POS_002_Outbound [POS]
```
[1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.create
[2] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new),OB(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
[4] แก้ไขใบส่งสินค้า | act=update | src=OB(new) | scr=OB/create | ejb=OutbounddeliveryFacade.update
[5] ทำใบ Update OB | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[6] Auto ยืนยันใบส่งสินค้า | act=confirm | src=OB(active) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
[7] สร้าง RV | act=waitstate | src=OB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```
### POS_002_Outbound_UPDATE [POS]
```
[1] สร้างใบอัพเดตใบส่งสินค้า | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
[2] อัพเดตไปยังใบรับสินค้า | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
```
## QUICK_AC

### QUICK_AC_001_GLTX [Test]
```
[1] บันทึกบัญชี | act=newFrom | src=QGL([INITIAL]) | scr=QGL/create | ejb=GltxFacade.create
[6] auto action | act=confirm | src=QGL(new) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update
[3] แก้ไขบันทึกบัญชี | act=update | src=QGL(wait) | scr=QGL/create | ejb=GltxFacade.update
[4] บันทึกบัญชี | act=confirm | src=QGL(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update
[5] ยกเลิก | act=confirm | src=QGL(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
```
## QUICK_PC

### QUICK_PC_001_PR
```
[1] สร้างใบขอซื้อ | act=newFrom | src=QPR([INITIAL]) | scr=QPR/create | ejb=PrFacade.create
[3] auto action | act=confirm | src=QPR(new) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QPR(new1) | scr=QPR/create | ejb=PrFacade.update
[5] ปิดใบใบขอซื้อ | act=confirm | src=QPR(new1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QPR(new1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QPR(new1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QPR(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบขอซื้อ | act=confirm | src=QPR(wait) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบขอซื้อ | act=confirm | src=QPR(wait) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QPR(wait) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[10] ปิดใบขอซื้อ | act=confirm | src=QPR(active) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QPR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QPR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบขอซื้อ | act=confirm | src=QPR(new1_patial) | scr=/ | ejb=PrFacade.getWFDIReferenceList
[14] ปิดใบขอซื้อ | act=confirm | src=QPR(active_patial) | scr=/ | ejb=PrFacade.getWFDIReferenceList
```
### QUICK_PC_002_PO
```
[1] สร้างใบขอซื้อ | act=newFrom | src=QPO([INITIAL]),QPR(new1)@QUICK_PC_001_PR,QPR(new1_patial)@QUICK_PC_001_PR,QPR(active)@QUICK_PC_001_PR,QPR(active_patial)@QUICK_PC_001_PR | scr=QPO/create | ejb=PoFacade.create
[3] auto action | act=confirm | src=QPO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QPO(new1),QPO(new1) | scr=QPO/create | ejb=PoFacade.update
[5] ปิดใบใบสั่งซื้อ | act=confirm | src=QPO(new1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QPO(new1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QPO(new1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QPO(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบสั่งซื้อ | act=confirm | src=QPO(wait) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบสั่งซื้อ | act=confirm | src=QPO(wait) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QPO(wait) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[10] ปิดใบสั่งซื้อ | act=confirm | src=QPO(active) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QPO(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QPO(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบสั่งซื้อ | act=confirm | src=QPO(new1_patial) | scr=/ | ejb=PoFacade.getWFDIReferenceList
[14] ปิดใบสั่งซื้อ | act=confirm | src=QPO(active_patial) | scr=/ | ejb=PoFacade.getWFDIReferenceList
```
### QUICK_PC_003_AP
```
[1] สร้างใบแจ้งหนี้ | act=newFrom | src=QAP([INITIAL]),QPO(new1)@QUICK_PC_002_PO,QPO(new1_patial)@QUICK_PC_002_PO,QPO(active)@QUICK_PC_002_PO,QPO(active_patial)@QUICK_PC_002_PO | scr=QAP/create | ejb=ApFacade.create,ApFacade.update
[3] auto action | act=confirm | src=QAP(new) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QAP(new1),QAP(new1) | scr=QAP/create | ejb=ApFacade.update
[5] ปิดใบแจ้งหนี้ | act=confirm | src=QAP(new1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QAP(new1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QAP(new1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QAP(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบแจ้งหนี้ | act=confirm | src=QAP(wait) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบแจ้งหนี้ | act=confirm | src=QAP(wait) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QAP(wait) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[10] ปิดใบแจ้งหนี้ | act=confirm | src=QAP(active) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QAP(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QAP(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบแจ้งหนี้ | act=confirm | src=QAP(new1_patial) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[14] ปิดใบแจ้งหนี้ | act=confirm | src=QAP(active_patial) | scr=/ | ejb=ApFacade.getWFDIReferenceList
```
### QUICK_PC_004_TAXINVOICE
```
[1] สร้างใบกำกับภาษีซื้อ | act=newFrom | src=QPTX([INITIAL]),QPO(new1)@QUICK_PC_002_PO,QPO(new1_patial)@QUICK_PC_002_PO,QPO(active)@QUICK_PC_002_PO,QPO(active_patial)@QUICK_PC_002_PO,QPO(pv_patial)@QUICK_PC_002_PO,QPO(pv_success)@QUICK_PC_002_PO,QAP(new1)@QUICK_PC_003_AP,QAP(new1_patial)@QUICK_PC_003_AP,QAP(active)@QUICK_PC_003_AP,QAP(active_patial)@QUICK_PC_003_AP,QAP(pv_patial)@QUICK_PC_003_AP,QAP(pv_success)@QUICK_PC_003_AP | scr=QPTX/create | ejb=PurchasetaxinvoiceFacade.create
[3] auto action | act=confirm | src=QPTX(new) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QPTX(new1),QPTX(new1) | scr=QPTX/create | ejb=PurchasetaxinvoiceFacade.update
[5] ปิดใบกำกับภาษีซื้อ | act=confirm | src=QPTX(new1) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QPTX(new1) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QPTX(new1) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QPTX(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบกำกับภาษีซื้อ | act=confirm | src=QPTX(wait) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบกำกับภาษีซื้อ | act=confirm | src=QPTX(wait) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QPTX(wait) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[10] ปิดใบกำกับภาษีซื้อ | act=confirm | src=QPTX(active) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QPTX(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QPTX(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบกำกับภาษีซื้อ | act=confirm | src=QPTX(new1_patial) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
[14] ปิดใบกำกับภาษีซื้อ | act=confirm | src=QPTX(active_patial) | scr=/ | ejb=PurchasetaxinvoiceFacade.getWFDIReferenceList
```
### QUICK_PC_006_PV
```
[1] สร้างใบสั่งจ่าย | act=newFrom | src=QPV([INITIAL]),QPO(new1)@QUICK_PC_002_PO,QPO(new1_patial)@QUICK_PC_002_PO,QPO(active)@QUICK_PC_002_PO,QPO(active_patial)@QUICK_PC_002_PO,QPO(pv_patial)@QUICK_PC_002_PO,QPO(pv_success)@QUICK_PC_002_PO,QAP(new1)@QUICK_PC_003_AP,QAP(new1_patial)@QUICK_PC_003_AP,QAP(active)@QUICK_PC_003_AP,QAP(active_patial)@QUICK_PC_003_AP,QAP(pv_patial)@QUICK_PC_003_AP,QAP(pv_success)@QUICK_PC_003_AP,QPTX(new1)@QUICK_PC_004_TAXINVOICE,QPTX(new1_patial)@QUICK_PC_004_TAXINVOICE,QPTX(active)@QUICK_PC_004_TAXINVOICE,QPTX(active_patial)@QUICK_PC_004_TAXINVOICE,QPTX(pv_patial)@QUICK_PC_004_TAXINVOICE,QPTX(pv_success)@QUICK_PC_004_TAXINVOICE | scr=QPV/create | ejb=PvFacade.create
[3] auto action | act=confirm | src=QPV(new) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QPV(new1),QPV(new1) | scr=QPV/create | ejb=PvFacade.update
[5] ปิดใบสั่งจ่าย | act=confirm | src=QPV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QPV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QPV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QPV(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบสั่งจ่าย | act=confirm | src=QPV(wait) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบสั่งจ่าย | act=confirm | src=QPV(wait) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QPV(wait) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[10] ปิดใบสั่งจ่าย | act=confirm | src=QPV(active) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QPV(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QPV(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบสั่งจ่าย | act=confirm | src=QPV(new1_patial) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[14] ปิดใบสั่งจ่าย | act=confirm | src=QPV(active_patial) | scr=/ | ejb=PvFacade.getWFDIReferenceList
```
### QUICK_PC_007_TAXTX
```
[1] ใบภาษีหัก ณ ที่จ่าย | act=newFrom | src=QWHT([INITIAL]) | scr=QWHT/create | ejb=TaxtxFacade.create
[3] autoaction | act=confirm | src=QWHT(new) | scr=/ | ejb=TaxtxFacade.getWFDIReferenceList
[4] นำส่งแล้ว | act=waitstate | src=QWHT(active) | scr=/ | ejb=WFControllerFacade.waitstate
[5] ยกเลิกใบภาษีหัก ณ ที่จ่าย | act=confirm | src=QWHT(active) | scr=/ | ejb=TaxtxFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### QUICK_PC_009_GR
```
[1] สร้างใบรับสินค้า | act=newFrom | src=QGR([INITIAL]),QPO(new1)@QUICK_PC_002_PO,QPO(new1_patial)@QUICK_PC_002_PO,QPO(active)@QUICK_PC_002_PO,QPO(active_patial)@QUICK_PC_002_PO,QPO(pv_patial)@QUICK_PC_002_PO,QPO(pv_success)@QUICK_PC_002_PO,QPO(success)@QUICK_PC_002_PO | scr=QGR/create | ejb=GrFacade.create
[3] auto actioin | act=confirm | src=QGR(new) | scr=/ | ejb=GrFacade.getWFDIReferenceList,PluginControllerFacade.Update_Macost_from_GR,GrFacade.update,PluginControllerFacade.confirmGR
[4] บันทึกการแก้ไข | act=update | src=QGR(new1),QGR(new1) | scr=QGR/create | ejb=GrFacade.update
[5] ปิดใบรับสินค้า | act=confirm | src=QGR(new1) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QGR(new1) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QGR(new1) | scr=/ | ejb=GrFacade.getWFDIReferenceList,PluginControllerFacade.Update_Macost_from_GR,GrFacade.update,PluginControllerFacade.confirmGR
[6] ส่งอนุมัติ | act=waitstate | src=QGR(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบรับสินค้า | act=confirm | src=QGR(wait) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบรับสินค้า | act=confirm | src=QGR(wait) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QGR(wait) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[10] ปิดใบรับสินค้า | act=confirm | src=QGR(active) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QGR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QGR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบรับสินค้า | act=confirm | src=QGR(new1_patial) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[14] ปิดใบรับสินค้า | act=confirm | src=QGR(active_patial) | scr=/ | ejb=GrFacade.getWFDIReferenceList
```
## QUICK_SD

### QUICK_SD_001_QUOTATION_NEW
```
[1] สร้างใบเสนอราคา | act=newFrom | src=QQT([INITIAL]) | scr=QQT/create | ejb=QuotationquickFacade.create
[3] auto action | act=confirm | src=QQT(new) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QQT(new1),QQT(new1) | scr=QQT/create | ejb=QuotationquickFacade.update
[5] ปิดใบเสนอราคา | act=confirm | src=QQT(new1) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[6] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QQT(new1) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[7] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QQT(new1) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[8] ส่งอนุมัติ | act=waitstate | src=QQT(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[9] อนุมัติใบเสนอราคา | act=confirm | src=QQT(wait) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[10] ไม่อนุมัติใบเสนอราคา | act=confirm | src=QQT(wait) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[11] ส่งคืนแก้ไข | act=confirm | src=QQT(wait) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[12] ปิดใบเสนอราคา | act=confirm | src=QQT(active) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[13] New Patial | act=waitstate | src=QQT(success) | scr=/ | ejb=WFControllerFacade.waitstate
[14] Approve Patial | act=waitstate | src=QQT(success) | scr=/ | ejb=WFControllerFacade.waitstate
[15] ปิดใบเสนอราคา | act=confirm | src=QQT(new1_patial) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
[16] ปิดใบเสนอราคา | act=confirm | src=QQT(active_patial) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
```
### QUICK_SD_002_SALEORDER
```
[1] สร้างใบสั่งขาย | act=newFrom | src=QSO([INITIAL]),QQT(new1)@QUICK_SD_001_QUOTATION_NEW,QQT(active)@QUICK_SD_001_QUOTATION_NEW,QQT(new1_patial)@QUICK_SD_001_QUOTATION_NEW,QQT(active_patial)@QUICK_SD_001_QUOTATION_NEW | scr=QSO/create | ejb=SaleorderFacade.create
[3] auto action | act=confirm | src=QSO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QSO(new1),QSO(new1) | scr=QSO/create | ejb=SaleorderFacade.update
[5] ปิดใบสั่งขาย | act=confirm | src=QSO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QSO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QSO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QSO(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบสั่งซื้อ | act=confirm | src=QSO(wait) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบสั่งซื้อ | act=confirm | src=QSO(wait) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QSO(wait) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[10] ปิดใบสั่งซื้อ | act=confirm | src=QSO(active) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QSO(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] Approve Patial | act=waitstate | src=QSO(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] ปิดใบสั่งซื้อ | act=confirm | src=QSO(new1_patial) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
[14] ปิดใบสั่งซื้อ | act=confirm | src=QSO(active_patial) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
```
### QUICK_SD_003_AR
```
[1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=QAR([INITIAL]),QSO(new1)@QUICK_SD_002_SALEORDER,QSO(new1_patial)@QUICK_SD_002_SALEORDER,QSO(active)@QUICK_SD_002_SALEORDER,QSO(active_patial)@QUICK_SD_002_SALEORDER | scr=QAR/create | ejb=ArFacade.create
[3] auto action | act=confirm | src=QAR(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QAR(new1),QAR(new1) | scr=QAR/create | ejb=ArFacade.update
[5] ปิดใบตั้งลูกหนี้ | act=confirm | src=QAR(new1) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QAR(new1) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QAR(new1) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QAR(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบตั้งลูกหนี้ | act=confirm | src=QAR(wait) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบตั้งลูกหนี้ | act=confirm | src=QAR(wait) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QAR(wait) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[10] ปิดใบตั้งลูกหนี้ | act=confirm | src=QAR(active) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QAR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QAR(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบตั้งลูกหนี้ | act=confirm | src=QAR(new1_patial) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[14] ปิดใบตั้งลูกหนี้ | act=confirm | src=QAR(active_patial) | scr=/ | ejb=ArFacade.getWFDIReferenceList
```
### QUICK_SD_004_STX
```
[1] สร้างใบกำกับภาษีขาย | act=newFrom | src=QSTX([INITIAL]),QSO(new1)@QUICK_SD_002_SALEORDER,QSO(new1_patial)@QUICK_SD_002_SALEORDER,QSO(active)@QUICK_SD_002_SALEORDER,QSO(active_patial)@QUICK_SD_002_SALEORDER,QSO(rv_patial)@QUICK_SD_002_SALEORDER,QSO(rv_success)@QUICK_SD_002_SALEORDER,QAR(new1)@QUICK_SD_003_AR,QAR(new1_patial)@QUICK_SD_003_AR,QAR(active)@QUICK_SD_003_AR,QAR(active_patial)@QUICK_SD_003_AR,QAR(rv_patial)@QUICK_SD_003_AR,QAR(rv_success)@QUICK_SD_003_AR | scr=QSTX/create | ejb=SalestaxinvoiceFacade.create
[3] auto action | act=confirm | src=QSTX(new) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QSTX(new1),QSTX(new1) | scr=QSTX/create | ejb=SalestaxinvoiceFacade.update
[5] ปิดใบกำกับภาษีขาย | act=confirm | src=QSTX(new1) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QSTX(new1) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QSTX(new1) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[6] ส่งอนุมติ | act=waitstate | src=QSTX(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบกำกับภาษีขาย | act=confirm | src=QSTX(wait) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบกำกับภาษีขาย | act=confirm | src=QSTX(wait) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QSTX(wait) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[10] ปิดใบกำกับภาษีขาย | act=confirm | src=QSTX(active) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QSTX(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QSTX(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบกำกับภาษีขาย | act=confirm | src=QSTX(new1_patial) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
[14] ปิดใบกำกับภาษีขาย | act=confirm | src=QSTX(active_patial) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
```
### QUICK_SD_005_RV
```
[1] สร้างใบรับเงิน | act=newFrom | src=QRV([INITIAL]),QSO(new1)@QUICK_SD_002_SALEORDER,QSO(new1_patial)@QUICK_SD_002_SALEORDER,QSO(active)@QUICK_SD_002_SALEORDER,QSO(active_patial)@QUICK_SD_002_SALEORDER,QSO(rv_patial)@QUICK_SD_002_SALEORDER,QSO(rv_success)@QUICK_SD_002_SALEORDER,QAR(new1)@QUICK_SD_003_AR,QAR(new1_patial)@QUICK_SD_003_AR,QAR(active)@QUICK_SD_003_AR,QAR(active_patial)@QUICK_SD_003_AR,QAR(rv_patial)@QUICK_SD_003_AR,QAR(rv_success)@QUICK_SD_003_AR,QSTX(new1)@QUICK_SD_004_STX,QSTX(new1_patial)@QUICK_SD_004_STX,QSTX(active)@QUICK_SD_004_STX,QSTX(active_patial)@QUICK_SD_004_STX,QSTX(rv_patial)@QUICK_SD_004_STX,QSTX(rv_success)@QUICK_SD_004_STX | scr=QRV/create | ejb=RvFacade.create
[3] auto action | act=confirm | src=QRV(new) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QRV(new1),QRV(new1) | scr=QRV/create | ejb=RvFacade.update
[5] ปิดใบรับเงิน | act=confirm | src=QRV(new1) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QRV(new1) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QRV(new1) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QRV(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบรับเงิน | act=confirm | src=QRV(wait) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบรับเงิน | act=confirm | src=QRV(wait) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QRV(wait) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[10] ปิดใบรับเงิน | act=confirm | src=QRV(active) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QRV(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QRV(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบรับเงิน | act=confirm | src=QRV(new1_patial) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[14] ปิดใบรับเงิน | act=confirm | src=QRV(active_patial) | scr=/ | ejb=RvFacade.getWFDIReferenceList
```
### QUICK_SD_006_GI
```
[1] สร้างใบเบิกสินค้า | act=newFrom | src=QGI([INITIAL]),QSO(new1)@QUICK_SD_002_SALEORDER,QSO(new1_patial)@QUICK_SD_002_SALEORDER,QSO(active)@QUICK_SD_002_SALEORDER,QSO(active_patial)@QUICK_SD_002_SALEORDER,QSO(rv_patial)@QUICK_SD_002_SALEORDER,QSO(rv_success)@QUICK_SD_002_SALEORDER | scr=QGI/create | ejb=GiFacade.create
[3] auto action | act=confirm | src=QGI(new) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[4] บันทึกการแก้ไข | act=update | src=QGI(new1),QGI(new1) | scr=QGI/create | ejb=GiFacade.update
[5] ปิดใบเบิกสินค้า | act=confirm | src=QGI(new1) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QGI(new1) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QGI(new1) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[6] ส่งอนุมัติ | act=waitstate | src=QGI(new1) | scr=/ | ejb=WFControllerFacade.waitstate
[7] อนุมัติใบเบิกสินค้า | act=confirm | src=QGI(wait) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบเบิกสินค้า | act=confirm | src=QGI(wait) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[9] ส่งคืนแก้ไข | act=confirm | src=QGI(wait) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[10] ปิดใบเบิกสินค้า | act=confirm | src=QGI(active) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[11] New Patial | act=waitstate | src=QGI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Approve Patial | act=waitstate | src=QGI(success) | scr=/ | ejb=WFControllerFacade.waitstate
[13] ปิดใบเบิกสินค้า | act=confirm | src=QGI(new1_patial) | scr=/ | ejb=GiFacade.getWFDIReferenceList
[14] ปิดใบเบิกสินค้า | act=confirm | src=QGI(active_patial) | scr=/ | ejb=GiFacade.getWFDIReferenceList
```
## TRADE_MM

### TRADE_MM_001_GD
```
[1] สร้างใบรับสินค้า ฝาก-ค้ำประกัน | act=newFrom | src=GD([INITIAL]) | scr=GD/create | ejb=GdFacade.create,PluginControllerFacade.Update_Macost_from_GR
[2] ใบรับสินค้า ฝาก-ค้ำประกัน (Auto ทันที) | act=confirm | src=GD(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GdFacade.getWFDIReferenceList
[4] อนุมัติใบรับสินค้า ฝาก-ค้ำประกัน(auto) | act=confirm | src=GD(active1),GD(active2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GdFacade.getWFDIReferenceList
[9] upload File เพิ่มเติม | act=update | src=GD(success),GD(success) | scr=GD/create | ejb=GdFacade.update
[6] ยืนยันใบรับสินค้า ฝาก-ค้ำประกัน | act=confirm | src=GD(wait) | scr=/ | ejb=GdFacade.getWFDIReferenceList
[7] แก้ไขใบรับสินค้า ฝาก-ค้ำประกัน | act=update | src=GD(wait) | scr=GD/create | ejb=WFControllerFacade.changeStateWFDIList,GdFacade.update
[5] อนุมัติใบรับสินค้า ฝาก-ค้ำประกัน | act=confirm | src=GD(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GdFacade.getWFDIReferenceList
[8] ไม่อนุมัติใบรับสินค้า ฝาก-ค้ำประกัน | act=confirm | src=GD(active) | scr=/ | ejb=GdFacade.getWFDIReferenceList
```
### TRADE_MM_001_GI
```
[1] สร้างใบเบิกสินค้า | act=newFrom | src=GI([INITIAL]),GD(success)@TRADE_MM_001_GD | scr=GI/create | ejb=GiFacade.create
[2] ยืนยันใบเบิกสินค้า (Auto ทันที) | act=confirm | src=GI(new) | scr=/ | ejb=GiFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
[4] ยืนยันใบเบิกสินค้า | act=confirm | src=GI(active1),GI(active2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,PluginControllerFacade.cancelGI,PluginControllerFacade.confirmGI
[5] แนบ File เพิ่มเติม | act=update | src=GI(success),GI(success) | scr=GI/create | ejb=GiFacade.update
[7] ยืนยันใบเบิกสินค้า | act=confirm | src=GI(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList
[8] แก้ไขใบเบิกสินค้า | act=update | src=GI(wait) | scr=GI/create | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.update
[10] ยืนยันใบเบิกสินค้า(approve) | act=confirm | src=GI(active) | scr=/ | ejb=PluginControllerFacade.cancelGI,WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,PluginControllerFacade.confirmGI
[11] ไม่อนุมัติใบเบิกสินค้า | act=confirm | src=GI(active) | scr=/ | ejb=GiFacade.getWFDIReferenceList
```
## อื่นๆ

### AD_002_Schedule
```
[1] สร้างใบนัดลูกค้า | act=create | src=SCD([INITIAL]) | scr=SCD/create | ejb=ScheduleFacade.create
[2] ยืนยันใบนัดลูกค้า (auto) | act=confirm | src=SCD(new) | scr=/ | ejb=ScheduleFacade.getWFDIReferenceList
[4] แก้ไขใบนัดลูกค้า | act=update | src=SCD(wait) | scr=SCD/create | ejb=ScheduleFacade.update
[5] Approve ใบนัดลูกค้า | act=confirm | src=SCD(wait) | scr=/ | ejb=ScheduleFacade.getWFDIReferenceList
[6] ยกเลิกใบนัดลูกค้า | act=confirm | src=SCD(wait) | scr=/ | ejb=ScheduleFacade.getWFDIReferenceList
```
### AD_003_Lead
```
[1] สร้าง Lead | act=create | src=LD([INITIAL]) | scr=LD/create | ejb=LeadFacade.create
[2] ยืนยัน Lead (auto) | act=confirm | src=LD(new),LD(wait1) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
[4] แก้ไข Lead | act=update | src=LD(wait) | scr=LD/create | ejb=LeadFacade.update
[5] Approve Lead | act=confirm | src=LD(wait) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
[6] ยกเลิก Lead | act=confirm | src=LD(wait) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
[7] wait_send | act=waitstate | src=LD(wait) | scr=/ | ejb=WFControllerFacade.waitstate
[8] ยืนยัน Lead | act=confirm | src=LD(wait_send) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
[9] ยกเลิก Lead | act=confirm | src=LD(wait_send) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
[10] Approve Lead | act=confirm | src=LD(wait_send) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
```
### AD_004_Activity
```
[1] สร้างการติดต่อลูกค้า | act=create | src=ACD([INITIAL]) | scr=ACD/create | ejb=ActualstockdataFacade.create
[2] ยืนยันติดต่อลูกค้า (auto) | act=confirm | src=ACD(new) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
[4] แก้ไขการติดต่อลูกค้า | act=update | src=ACD(wait) | scr=ACD/create | ejb=ActualstockdataFacade.update
[5] ยกเลิกการติดต่อลูกค้า | act=confirm | src=ACD(wait) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
```
### AD_005_ContactActivity
```
[1] สร้างการติดต่อลูกค้า | act=newFrom | src=CAC([INITIAL]) | scr=CAC/create | ejb=ContactactivityFacade.create
[3] auto ยืนยันเอกสารติดต่อลูกค้า | act=confirm | src=CAC(new) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[4] In progress | act=confirm | src=CAC(new1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[5] Resolved | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[6] แก้ไข | act=update | src=CAC(wait1) | scr=CAC/create | ejb=ContactactivityFacade.update
[7] Pending | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[8] Canceled | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[9] Escalated to approve | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList,ApproveFacade.create
[18] Approve | act=approve | src=CAC(approvestate),CAC(approvestate) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[10] Wait for customer | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[12] Wait for customer | act=confirm | src=CAC(wait2),CAC(new2) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[15] Escalated to approve | act=confirm | src=CAC(wait2),CAC(new2) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList,ApproveFacade.create
[13] In progress#2 | act=confirm | src=CAC(wait2) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[19] Approve | act=confirm | src=CAC(approve) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[20] Wait for customer | act=confirm | src=CAC(active1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
[24] In progress#1 | act=confirm | src=CAC(active1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
```
### AD_009_CampaignSocial
```
[1] สร้างเอกสาร Campaign | act=newFrom | src=CPS([INITIAL]) | scr=CPS/create | ejb=CampaignsocialFacade.create
[2] ยืนยันเอกสาร Campaign (auto) | act=confirm | src=CPS(new) | scr=/ | ejb=CampaignsocialFacade.getWFDIReferenceList
[6] ยกเลิกเอกสาร Campaign | act=confirm | src=CPS(active),CPS(wait) | scr=/ | ejb=CampaignsocialFacade.getWFDIReferenceList
[4] อนุมัติเอกสาร Campaign | act=confirm | src=CPS(wait) | scr=/ | ejb=CampaignsocialFacade.getWFDIReferenceList
[5] แก้ไขเอกสาร Campaign | act=update | src=CPS(wait) | scr=CPS/create | ejb=CampaignsocialFacade.update
```
### AP7_DRAFT [pr]
```
[1] create | act=create | src=AP7_DRAFT([INITIAL]) | scr=AP7_DRAFT/create | ejb=ApFacade.create
[3] waitstate | act=waitstate | src=AP7_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```
### AR7_DRAFT [AR7]
```
[1] create | act=create | src=AR7_DRAFT([INITIAL]) | scr=AR7_DRAFT/create | ejb=ArFacade.create
[3] waitstate | act=waitstate | src=AR7_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```
### CANCEL_GI
```
[1] create cancel gi | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
[4] cancel gi | act=confirm | src=GI(success) | scr=/ | ejb=GiFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### CANCEL_GR
```
[1] create cancel gr | act=newFrom | src=GR([INITIAL]) | scr=GR/create | ejb=GrFacade.create
[4] cancel gr | act=confirm | src=GR(success) | scr=/ | ejb=GrFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```
### CANCEL_STX
```
[1] create cancel stx | act=newFrom | src=STX([INITIAL]) | scr=STX/create | ejb=SalestaxinvoiceFacade.create
[3] cancel stx | act=confirm | src=STX(success) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList
```
### CR_001_KycCustomer
```
[1] สร้างเอกสาร KYC ลูกค้า | act=newFrom | src=KC([INITIAL]) | scr=KC/create | ejb=KyccustomerFacade.create
[3] เอกสาร KYC ลูกค้า | act=confirm | src=KC(new) | scr=/ | ejb=KyccustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
[4] ยืนยันเอกสาร KYC ลูกค้า | act=confirm | src=KC(wait) | scr=/ | ejb=KyccustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
```
### GL_DRAFT [AR7]
```
[1] create | act=create | src=GL_DRAFT([INITIAL]) | scr=GL_DRAFT/create | ejb=GltxFacade.create
[3] waitstate | act=waitstate | src=GL_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```
### PDPA_Customer
```
[1] สร้างเอกสาร PDPA ลูกค้า | act=newFrom | src=PDC([INITIAL]) | scr=PDC/create | ejb=PdpacustomerFacade.create
[2] เอกสาร PDPA ลูกค้า | act=confirm | src=PDC(new) | scr=/ | ejb=PdpacustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
[4] ยืนยันเอกสาร PDPA ลูกค้า | act=confirm | src=PDC(wait) | scr=/ | ejb=PdpacustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
```
### PR001_DRAFT [pr]
```
[1] create | act=create | src=PR001_DRAFT([INITIAL]) | scr=PR001_DRAFT/create | ejb=PrFacade.create
[3] waitstate | act=waitstate | src=PR001_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```
### SCL_001_CREATE
```
[1] สร้างSerialnumber | act=newFrom | src=SCL([INITIAL]) | scr=SCL/create | ejb=SerialcontrolFacade.create
[2] confirm | act=confirm | src=SCL(new),SCL(new) | scr=/ | ejb=SerialcontrolFacade.getWFDIReferenceList
[4] confirmbyuser | act=confirm | src=SCL(wait) | scr=/ | ejb=SerialcontrolFacade.getWFDIReferenceList
```
### Special_Create_GL
```
[1] เริ่มต้น | act=newFrom | src=GL([INITIAL]) | scr=GI/create | ejb=GrFacade.create,GiFacade.create
[3] create GL_GR | act=confirm | src=GR(success1) | scr=/ | ejb=GrFacade.getWFDIReferenceList
[4] create GL_GI | act=confirm | src=GI(success1) | scr=/ | ejb=GiFacade.getWFDIReferenceList
```
### Special_Create_GLC_GLP
```
[1] เริ่มต้น | act=newFrom | src=GL([INITIAL]) | scr=GL/create | ejb=GltxFacade.create
[3] create GLC | act=confirm | src=GL(active1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxcostcenterFacade.update,PostgltxcostcenterFacade.unpost_None2Begin,PostgltxcostcenterFacade.repost_None2Begin
[4] create GLP | act=confirm | src=GL(active2) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxprofitcenterFacade.update,PostgltxprofitcenterFacade.unpost_None2Begin,PostgltxprofitcenterFacade.repost_None2Begin
```
### Team
```

```
### Test_GL [Test]
```
[1] Create AP3 | act=newFrom | src=AP3([INITIAL]) | scr=AP3/create | ejb=ApFacade.create
[2] Confirm AP3 | act=confirm | src=AP3(new) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[7] Create Pv | act=newFrom | src=AP3(new) | scr=PV/create | ejb=PvFacade.create
[4] waitstate | act=waitstate | src=AP3(new) | scr=/ | ejb=WFControllerFacade.waitstate
[8] Confirm Pv | act=confirm | src=PV(new) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[5] Confirm GL | act=confirm | src=GL(wait1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,SpecialledgerupdateFacade.create,PostspecialledgerFacade.repost_None2Begin
[9] waitstate | act=waitstate | src=PV(new) | scr=/ | ejb=WFControllerFacade.waitstate
```
### Test_GL_AP [Test]
```
[1] Create AP3 | act=newFrom | src=AP3([INITIAL]) | scr=AP3/create | ejb=ApFacade.create
[2] Confirm AP3 | act=confirm | src=AP3(new) | scr=/ | ejb=ApFacade.getWFDIReferenceList
[7] Create Pv | act=newFrom | src=AP3(new) | scr=PV/create | ejb=PvFacade.create
[6] Create CAP | act=confirm | src=AP3(new) | scr=/ | ejb=ApFacade.getWFDIReferenceList,ClearingFacade.create,WFControllerFacade.changeStateWFDIList
[4] waitstate | act=waitstate | src=AP3(new) | scr=/ | ejb=WFControllerFacade.waitstate
[8] Confirm Pv | act=confirm | src=PV(new) | scr=/ | ejb=PvFacade.getWFDIReferenceList
[9] Create APM | act=confirm | src=PV(new) | scr=/ | ejb=PvFacade.getWFDIReferenceList,ApmediumFacade.create,WFControllerFacade.createDIPIByDocList
[10] waitstate | act=waitstate | src=AP3(new) | scr=/ | ejb=WFControllerFacade.waitstate
[5] Confirm GL | act=confirm | src=GL(wait1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,SpecialledgerupdateFacade.create,PostspecialledgerFacade.repost_None2Begin
[11] waitstate | act=waitstate | src=PV(new) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Confirm CAP | act=confirm | src=CAP(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
[13] Create QP | act=newFrom | src=APM(new) | scr=QP/create | ejb=QpFacade.create
[14] Confirm QP | act=confirm | src=QP(new) | scr=/ | ejb=QpFacade.getWFDIReferenceList
```
### Test_GL_AR [Test]
```
[1] Create AR3 | act=newFrom | src=AR3([INITIAL]) | scr=AR3/create | ejb=ArFacade.create
[2] Confirm AR3 | act=confirm | src=AR3(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[7] Create RV | act=newFrom | src=AR3(new) | scr=RV/create | ejb=RvFacade.create
[6] Create CAR | act=confirm | src=AR3(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList,ClearingFacade.create,WFControllerFacade.changeStateWFDIList
[4] waitstate | act=waitstate | src=AR3(new) | scr=/ | ejb=WFControllerFacade.waitstate
[8] Confirm RV | act=confirm | src=RV(new) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[9] Create ARM | act=confirm | src=RV(new) | scr=/ | ejb=RvFacade.getWFDIReferenceList,ArmediumFacade.create,WFControllerFacade.createDIPIByDocList
[10] waitstate | act=waitstate | src=AR3(new) | scr=/ | ejb=WFControllerFacade.waitstate
[5] Confirm GL | act=confirm | src=GL(wait1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,SpecialledgerupdateFacade.create,PostspecialledgerFacade.repost_None2Begin
[11] waitstate | act=waitstate | src=RV(new) | scr=/ | ejb=WFControllerFacade.waitstate
[12] Confirm CAR | act=confirm | src=CAR(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
[13] Create QR | act=newFrom | src=ARM(new) | scr=QR/create | ejb=QrFacade.create
[14] Confirm QR | act=confirm | src=QR(new) | scr=/ | ejb=QrFacade.getWFDIReferenceList
```
### Test_GL_AR2 [Test]
```
[1] Create AR3 | act=newFrom | src=AR3([INITIAL]) | scr=AR3/create | ejb=ArFacade.create
[2] Confirm AR3 | act=confirm | src=AR3(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList
[7] Create RV | act=newFrom | src=AR3(new) | scr=RV/create | ejb=RvFacade.create
[4] waitstate | act=waitstate | src=AR3(new) | scr=/ | ejb=WFControllerFacade.waitstate
[8] Confirm RV | act=confirm | src=RV(new) | scr=/ | ejb=RvFacade.getWFDIReferenceList
[5] Confirm GL | act=confirm | src=GL(wait1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,SpecialledgerupdateFacade.create,PostspecialledgerFacade.repost_None2Begin
[9] waitstate | act=waitstate | src=RV(new) | scr=/ | ejb=WFControllerFacade.waitstate
```
### Test_Settlement [Test]
```
[1] Create STM | act=newFrom | src=STM([INITIAL]) | scr=STM/create | ejb=SettlementFacade.create
[2] Confirm STM | act=confirm | src=STM(new) | scr=/ | ejb=SettlementFacade.getWFDIReferenceList
[7] Update STM | act=update | src=STM(new) | scr=STM/create | ejb=SettlementFacade.update
[4] waitstate | act=waitstate | src=STM(new) | scr=/ | ejb=WFControllerFacade.waitstate
[5] Confirm CAP | act=confirm | src=CAP(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList,SpecialledgerupdateFacade.create,PostspecialledgerFacade.repost_None2Begin
[6] Confirm CAR | act=confirm | src=CAR(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
```
### UserAgreementRegister
```
[1] สร้างใบยอมรับข้อตกลง | act=create | src=UAR([INITIAL]) | scr=UAR/create | ejb=UseragreementregisterFacade.create
```
### runMRP
```
[1] MRP Run | act=newFrom | src=Mrprun([INITIAL]) | scr=MRP/create | ejb=MrprunFacade.create
[2] สร้างเอกสารตาม MRP | act=confirm | src=MRP(new) | scr=/ | ejb=MrprunFacade.getWFDIReferenceList
```
