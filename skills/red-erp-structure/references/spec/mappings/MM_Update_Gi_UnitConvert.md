# mapping MM_Update_Gi_UnitConvert

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/MM_Update_Gi_UnitConvert.xml`

- จาก `-` → `Gi`
- description: MM_Update_Gi_UnitConvert

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gi`

- **ตารางลูก `ChangeStateItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PrintItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| handling_quantity | `red.plugin.mm.stock.Stock.convertUnit($DESTITEM.getProperty("materialCode"),$DESTITEM.getProperty("order_unitCode"),$F.getModel("MaterialFacade",$DESTITEM.getProperty("materialCode")).getProperty("baseunitCode"),$DESTITEM.getProperty("quantity"))` |  |  |
| materialtypeCode | `$F.getModel("MaterialFacade",$DESTITEM.getProperty("materialCode")).getProperty("materialtypeCode")` |  |  |
| handling_unitCode | `($DESTITEM.getProperty("materialCode").equals("") \|\| $F.getModel("MaterialFacade",$DESTITEM.getProperty("materialCode"))==null)?"":$F.getModel("MaterialFacade",$DESTITEM.getProperty("materialCode")).getProperty("baseunitCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=GIID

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
| valuationclassID | (ชื่อเดียวกัน) |  |  | reference=valuationclassvaluationclass referenceName=valuationclass |
| valuationclassCode | (ชื่อเดียวกัน) |  |  | reference=valuationclassvaluationclass referenceName=valuationclass |
| valuationclassName | (ชื่อเดียวกัน) |  |  | reference=valuationclassvaluationclass referenceName=valuationclass |
| valuationareaID | (ชื่อเดียวกัน) |  |  | reference=valuationareavaluationarea referenceName=valuationarea |
| valuationareaCode | (ชื่อเดียวกัน) |  |  | reference=valuationareavaluationarea referenceName=valuationarea |
| valuationareaName | (ชื่อเดียวกัน) |  |  | reference=valuationareavaluationarea referenceName=valuationarea |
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
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

**ChangeStateItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| action_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| action_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| action_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PrintItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| print_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
