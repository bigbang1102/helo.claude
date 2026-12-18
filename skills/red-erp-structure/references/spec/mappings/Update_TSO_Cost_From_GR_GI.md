# mapping Update_TSO_Cost_From_GR_GI

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/Update_TSO_Cost_From_GR_GI.xml`

- จาก `-` → `Transferstock`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Transferstock`

- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailOrderNo=$ITEM.flow_refdetailorderno,$P.txNo=$ITEM.flow_refdocno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| costing_model | `$ITEM.{"costing_model"}` |  |  |
| st_cost_per_unit | `$ITEM.{"st_cost_per_unit"}` |  |  |
| ma_cost_per_unit | `($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?$ITEM.{"ma_cost_per_unit"}:$ITEM.{"ma_cost_per_unit"}` |  |  |
| cost_per_unit | `($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?$ITEM.{"cost_per_unit"}:$ITEM.{"cost_per_unit"}` |  |  |
| cost_amount | `$ITEM.getDouble("cost_per_unit")*((red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("issue_quantity_gi")?$DESTITEM.getDouble("issue_quantity_gi")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("issue_quantity_gi"))+(red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_issue_increase_quantity")?$DESTITEM.getDouble("adj_issue_increase_quantity")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("adj_issue_increase_quantity"))-(red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_issue_decrease_quantity")?$DESTITEM.getDouble("adj_issue_decrease_quantity")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("adj_issue_decrease_quantity")))` |  |  |
| base_cost_quantity | `$ITEM.{"base_cost_quantity"}` |  |  |
| base_cost_price | `($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?$ITEM.{"base_cost_price"}:$ITEM.{"base_cost_price"}` |  |  |
| adj_issue_increase_quantity | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_issue_increase_quantity")?$DESTITEM.getDouble("adj_issue_increase_quantity")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("adj_issue_increase_quantity")` |  |  |
| adj_issue_decrease_quantity | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_issue_decrease_quantity")?$DESTITEM.getDouble("adj_issue_decrease_quantity")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("adj_issue_decrease_quantity")` |  |  |
| adj_receive_increase_quantity | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_receive_increase_quantity")?$DESTITEM.getDouble("adj_receive_increase_quantity")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("adj_receive_increase_quantity")` |  |  |
| adj_receive_decrease_quantity | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_receive_decrease_quantity")?$DESTITEM.getDouble("adj_receive_decrease_quantity")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("adj_receive_decrease_quantity")` |  |  |
| issue_quantity_gi | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("issue_quantity_gi")?$DESTITEM.getDouble("issue_quantity_gi")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("issue_quantity_gi")` |  |  |
| receive_quantity_gr | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("receive_quantity_gr")?$DESTITEM.getDouble("receive_quantity_gr")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")):$DESTITEM.getDouble("receive_quantity_gr")` |  |  |
| adj_issue_increase_quantity2 | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_issue_increase_quantity")?$DESTITEM.getDouble("adj_issue_increase_quantity2")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity2"),$ITEM.getString("order_unit2Code"),$DESTITEM.getString("order_unit2Code")):$DESTITEM.getDouble("adj_issue_increase_quantity2")` |  |  |
| adj_issue_decrease_quantity2 | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_issue_decrease_quantity")?$DESTITEM.getDouble("adj_issue_decrease_quantity2")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity2"),$ITEM.getString("order_unit2Code"),$DESTITEM.getString("order_unit2Code")):$DESTITEM.getDouble("adj_issue_decrease_quantity2")` |  |  |
| adj_receive_increase_quantity2 | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_receive_increase_quantity")?$DESTITEM.getDouble("adj_receive_increase_quantity2")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity2"),$ITEM.getString("order_unit2Code"),$DESTITEM.getString("order_unit2Code")):$DESTITEM.getDouble("adj_receive_increase_quantity2")` |  |  |
| adj_receive_decrease_quantity2 | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("adj_receive_decrease_quantity")?$DESTITEM.getDouble("adj_receive_decrease_quantity2")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity2"),$ITEM.getString("order_unit2Code"),$DESTITEM.getString("order_unit2Code")):$DESTITEM.getDouble("adj_receive_decrease_quantity2")` |  |  |
| issue_quantity_gi2 | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("issue_quantity_gi")?$DESTITEM.getDouble("issue_quantity_gi2")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity2"),$ITEM.getString("order_unit2Code"),$DESTITEM.getString("order_unit2Code")):$DESTITEM.getDouble("issue_quantity_gi2")` |  |  |
| receive_quantity_gr2 | `red.plugin.core.CoreFunction.fieldNameUpdateQTYTransfer(((Model)$M)).equals("receive_quantity_gr")?$DESTITEM.getDouble("receive_quantity_gr2")+red.plugin.core.CoreFunction.F15_01_convertUnit($ITEM.getString("materialCode"),$ITEM.getDouble("quantity2"),$ITEM.getString("order_unit2Code"),$DESTITEM.getString("order_unit2Code")):$DESTITEM.getDouble("receive_quantity_gr2")` |  |  |
| handling_unitCode | `$ITEM.{"handling_unitCode"}` |  |  |
| base_cost_unitCode | `$ITEM.{"base_cost_unitCode"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branch_toID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branch_toCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branch_toName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| confirmbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| confirmbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| confirmbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| storagelocation_fromID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_fromCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_fromName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| deliveryplaceID | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplace_toID | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplace_toCode | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplace_toName | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=TRANSFERSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| from_storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| from_storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| from_storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| to_storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| to_storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| to_storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| from_batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| from_batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| from_batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| to_batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| to_batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| to_batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| from_stockstatusID | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| from_stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| from_stockstatusName | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| to_stockstatusID | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| to_stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| to_stockstatusName | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| from_serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| from_serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| from_serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| to_serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| to_serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| to_serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AttachItem** — refMasterField=TRANSFERSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**SerialNumberItem** — refMasterField=TRANSFERSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| weightunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
