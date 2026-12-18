# mapping SS_AutoCreate_Gi_From_Saleorder

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_AutoCreate_Gi_From_Saleorder.xml`

- จาก `-` → `Gi`
- description: SS_AutoCreate_Gi_From_Saleorder

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gi`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Gi"` |  |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| flow_refdocdate | `$M.getDate("txDate")` |  |  |

- **ตารางลูก `ChangeStateItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PrintItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select a1.parent_orderdocno, a1.detailorderno, a1.order_quantity, a1.base_quantity, d.use_quantity, d.cost_amount, e.code as ingredientCode, if(i.code is not null,i.code,'') as materialtypeCode, if(f.code is not null, f.code, '') as orderunitCode, if(l.code is not null, l.code, '') as warehouseCode from (select a.parent_orderdocno, b.detailorderno, sum(b.order_quantity) as order_quantity, a.kitchenid, c.id as recipeid, c.base_quantity from pdopdo a left join pdopdomaterialitem b on a.id=b.pdoid left join reciperecipe c on c.code=(select z.code from reciperecipe z where b.materialid=z.materialid and z.startdate<=a.txdate and z.enddate>=a.txdate order by z.startdate desc limit 1) where a.parent_orderdocno='" + $M.getProperty("txNo") + "' and b.materialid is not null group by b.materialid having c.id is not null) as a1 left join reciperecipeingredientitem d on a1.recipeid=d.recipeid left join materialmaterial e on d.ingredientid=e.id left join unitofmeasureunitofmeasure f on d.use_unitid=f.id left join kitchenkitchen g on a1.kitchenid=g.id left join warehousewarehouse h on g.warehouseid=h.id left join materialtypematerialtype i on e.materialtypeid=i.id left join materialtypematerialtype i on e.materialtypeid=i.id left join saleordersaleorder j on a1.parent_orderdocno=j.txno left join outletoutlet k on j.outletid=k.id left join warehousewarehouse l on k.warehouseid=l.id", "")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("use_quantity"),2)` |  |  |
| handling_quantity | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("use_quantity"),2)` |  |  |
| price | `red.kernel.util.MyMath.round($RESULT.getDouble("cost_amount")/$RESULT.getDouble("use_quantity"),2)` |  |  |
| amount | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("cost_amount"),2)` |  |  |
| after_exchange_amount | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("cost_amount"),2)` |  |  |
| netamount_before_vat | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("cost_amount"),2)` |  |  |
| after_exchange_netamount_before_vat | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("cost_amount"),2)` |  |  |
| netamount_after_vat | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("cost_amount"),2)` |  |  |
| after_exchange_netamount_after_vat | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("cost_amount"),2)` |  |  |
| cost_per_unit | `red.kernel.util.MyMath.round($RESULT.getDouble("cost_amount")/$RESULT.getDouble("use_quantity"),2)` |  |  |
| cost_amount | `red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("cost_amount"),2)` |  |  |
| materialCode | `$RESULT.getProperty("ingredientCode")` |  |  |
| order_unitCode | `$RESULT.getProperty("orderunitCode")` |  |  |
| materialtypeCode | `$RESULT.getProperty("materialtypeCode")` |  |  |
| handling_unitCode | `$RESULT.getProperty("orderunitCode")` |  |  |
| warehouseCode | `$RESULT.getProperty("warehouseCode")` |  |  |
| stocktypeCode | `"001"` |  |  |
| movementtypeCode | `"002"` |  |  |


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
