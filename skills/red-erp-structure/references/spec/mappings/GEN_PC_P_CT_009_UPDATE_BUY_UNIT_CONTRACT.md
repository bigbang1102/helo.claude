# mapping GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT.xml`

- จาก `-` → `Contract`
- description: GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Contract`

- **ตารางลูก `ShippingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.getProperty("MaterialItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `($DESTITEM.getProperty("detailOrderNo").equals($ITEM.getProperty("flow_refdetailordernocontract")) && $P.getProperty("txNo").equals($ITEM.getProperty("flow_refdocnocontract")))` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| buy_unit | `$DESTITEM.getDouble("buy_unit")+$ITEM.getDouble("quantity")` |  |  |
| yetnotbuy_unit | `$DESTITEM.getDouble("yetnotbuy_unit")-$ITEM.getDouble("quantity")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| purchasegroupID | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupCode | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupName | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchase_personID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| purchase_personCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| purchase_personName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=CONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| batchprofileID | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| batchprofileCode | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| batchprofileName | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| serialprofileID | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileCode | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileName | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**ShippingItem** — refMasterField=CONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| base_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| consigneeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| consigneeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| consigneeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
