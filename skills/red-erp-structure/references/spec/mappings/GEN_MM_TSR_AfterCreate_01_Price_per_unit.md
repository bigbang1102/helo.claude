# mapping GEN_MM_TSR_AfterCreate_01_Price_per_unit

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MM_TSR_AfterCreate_01_Price_per_unit.xml`

- จาก `-` → `Transferstockrequest`
- description: Update discount value

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Transferstockrequest`

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| discount_value | `red.plugin.core.CoreFunction.F02_02_getPriceConditionData("OB", $M.getDate("txDate"), "OB-05" , Integer.parseInt($VG.getString("COMPANY_VAT_TYPE")), "discount_value", QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("branchcode"):"",QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("outletcode"):"", QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").size()!=0?((Model)QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").get(0)).getString("customercode"):"", $DESTITEM.getString("materialCode"), 0 ,red.plugin.core.CoreFunction.F02_02_getPriceConditionData("OB",$M.getDate("txDate"), "OB-05", Integer.parseInt($VG.getString("COMPANY_VAT_TYPE")), "tag_price", QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("branchcode"):"",QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("outletcode"):"", QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").size()!=0?((Model)QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").get(0)).getString("customercode"):"", $DESTITEM.getString("materialCode"), 0, 0, 0, 0, 0, $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"), 0, 0, 0, "").getDouble("return_value"),red.plugin.core.CoreFunction.F02_02_getPriceConditionData("OB",$M.getDate("txDate"), "OB-05",Integer.parseInt($VG.getString("COMPANY_VAT_TYPE")), "price_per_unit", QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("branchcode"):"", QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("outletcode"):"", QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").size()!=0?((Model)QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").get(0)).getString("customercode"):"", $DESTITEM.getString("materialCode"), 0 , red.plugin.core.CoreFunction.F02_02_getPriceConditionData("OB",$M.getDate("txDate"), "OB-05", Integer.parseInt($VG.getString("COMPANY_VAT_TYPE")), "tag_price", QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(branchCode,'') as branchcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("branchcode"):"",QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").size()!=0?((Model)QUERYDATA("Select ifnull(code,'') as outletcode From outletoutlet where storagelocationcode = '" + $M.getString("storagelocation_tocode") + "'","").get(0)).getString("outletcode"):"", QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").size()!=0?((Model)QUERYDATA("select ifnull(a.customercode,'') as customercode from outletoutlet a where a.storagelocationcode='"+$M.getProperty("storagelocation_toCode")+"' order by a.code limit 1","").get(0)).getString("customercode"):"", $DESTITEM.getString("materialCode"), 0, 0, 0, 0, 0, $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"), 0, 0, 0, "").getDouble("return_value"), 0, 0, 0, $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),0, 0, 0,"").getDouble("return_value"), 0 , 0 , $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"), 0 ,0 ,0,"").getString("return_value")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| storagelocation_fromID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_fromCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_fromName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=TRANSFERSTOCKREQUESTID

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
| from_storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| from_storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| from_storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| to_storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| to_storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| to_storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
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

**AttachItem** — refMasterField=TRANSFERSTOCKREQUESTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
