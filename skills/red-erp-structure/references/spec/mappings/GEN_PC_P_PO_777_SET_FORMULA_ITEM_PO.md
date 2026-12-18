# mapping GEN_PC_P_PO_777_SET_FORMULA_ITEM_PO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_P_PO_777_SET_FORMULA_ITEM_PO.xml`

- จาก `-` → `Po`
- description: GEN_PC_P_PO_777_SET_FORMULA_ITEM_PO

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Po`

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `1 == 1` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `red.kernel.util.MyMath.round($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price"),2)` |  |  |
| discount_amount | `$DESTITEM.getDouble("price")*$DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("discount_rate")*0.01` |  |  |
| discount_value | `($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price")*($DESTITEM.getDouble("discount_rate")*0.01))+$DESTITEM.getDouble("discount_cash")+($DESTITEM.getDouble("price")*$DESTITEM.getDouble("discount_unit"))` |  |  |
| netamount_before_vat | `($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price"))-($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price")*($DESTITEM.getDouble("discount_rate")*0.01))-$DESTITEM.getDouble("discount_cash")-($DESTITEM.getDouble("price")*$DESTITEM.getDouble("discount_unit"))` |  |  |
| vat_amount | `(($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price"))-($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price")*($DESTITEM.getDouble("discount_rate")*0.01))-$DESTITEM.getDouble("discount_cash")-($DESTITEM.getDouble("price")*$DESTITEM.getDouble("discount_unit")))*($DESTITEM.getDouble("vat_rate")*0.01)` |  |  |
| netamount_after_vat | `(($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price"))-($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price")*($DESTITEM.getDouble("discount_rate")*0.01))-$DESTITEM.getDouble("discount_cash")-($DESTITEM.getDouble("price")*$DESTITEM.getDouble("discount_unit")))+((($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price"))-($DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("price")*($DESTITEM.getDouble("discount_rate")*0.01))-$DESTITEM.getDouble("discount_cash")-($DESTITEM.getDouble("price")*$DESTITEM.getDouble("discount_unit")))*($DESTITEM.getDouble("vat_rate")*0.01))` |  |  |
| over_tolerance_amount | `($DESTITEM.getDouble("price")*$DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("over_tolerance_percentage")*0.01)+($DESTITEM.getDouble("over_tolerance_unit")*$DESTITEM.getDouble("price"))` |  |  |
| under_tolerance_amount | `($DESTITEM.getDouble("price")*$DESTITEM.getDouble("quantity")*$DESTITEM.getDouble("under_tolerance_percentage")*0.01)+($DESTITEM.getDouble("under_tolerance_unit")*$DESTITEM.getDouble("price"))` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| purchasegroupID | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupCode | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupName | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| purchase_personID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| purchase_personCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| purchase_personName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| materialtypeID | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| purchasegroupID | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupCode | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupName | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| requisition_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| requisition_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| requisition_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| requisitionerID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| requisitionerCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| requisitionerName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| batchprofileID | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| batchprofileCode | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| batchprofileName | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| serialprofileID | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileCode | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileName | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
