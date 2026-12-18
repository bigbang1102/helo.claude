# mapping F_17_07_Update_Handling_Quantity_AdjustStock

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_17_07_Update_Handling_Quantity_AdjustStock.xml`

- จาก `-` → `Adjuststock`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Adjuststock`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| branchCode | `QUERYDATA("select a.branchcode from storagelocationstoragelocation a where a.code='"+$M.getProperty("storagelocationCode")+"' " +TO_M_FILTER("a"),"").size()!=0?((Model)QUERYDATA("select a.branchcode from storagelocationstoragelocation a where a.code='"+$M.getProperty("storagelocationCode")+"' " +TO_M_FILTER("a"),"").get(0)).getString("branchcode"):""` |  |  |
| document_categoryCode | `$M.getProperty("document_categoryCode").equals("")?(QUERYDATA("select b.DOCUMENTCATEGORYCODE from movementtypemovementtype a,movementtypemovementtypedocumentcategoryitem b where a.id=b.MOVEMENTTYPEID and a.code='"+$M.getProperty("movementtypeCode")+"' order by b.DOCUMENTCATEGORYCODE limit 1","").size()!=0?((Model)QUERYDATA("select b.DOCUMENTCATEGORYCODE from movementtypemovementtype a,movementtypemovementtypedocumentcategoryitem b where a.id=b.MOVEMENTTYPEID and a.code='"+$M.getProperty("movementtypeCode")+"' order by b.DOCUMENTCATEGORYCODE limit 1","").get(0)).getString("DOCUMENTCATEGORYCODE"):""):$M.getProperty("document_categoryCode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberAddItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberDeleteItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| handling_quantity | `red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.{"materialCode"}, $DESTITEM.{"quantity"}, $DESTITEM.{"order_unitCode"},$F.{"MaterialFacade", $DESTITEM.{"materialCode"} }.getProperty("baseunitCode"))` |  |  |
| costing_model | `red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode"))` |  |  |
| st_cost_per_unit | `red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode"))` |  |  |
| ma_cost_per_unit | `(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.{"itemcategoryCode"},$DESTITEM.{"stocktypeCode"})?($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.{"txDate"}, $DESTITEM.{"materialCode"} , $DESTITEM.{"stockstatusCode"} ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.{"txDate"}, $DESTITEM.{"materialCode"} , $DESTITEM.{"stockstatusCode"} ,"", "" , $DESTITEM.{"storagelocationCode"}):0)` |  |  |
| cost_per_unit | `$DESTITEM.{"cost_per_unit"}==0?(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$DESTITEM.getString("order_unitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )):0):0)):0):$DESTITEM.{"cost_per_unit"}` |  |  |
| cost_amount | `$DESTITEM.{"cost_amount"}==0?(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$DESTITEM.getString("order_unitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )):0):0)):0)*red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.{"materialCode"}, $DESTITEM.{"quantity"}, $DESTITEM.{"order_unitCode"},$F.{"MaterialFacade", $DESTITEM.{"materialCode"} }.getProperty("baseunitCode")):$DESTITEM.{"cost_amount"}` |  |  |
| stocktypeCode | `QUERYDATA("select c.stocktypecode from materialmaterial a ,materialgroupmaterialgroup b,materialtypematerialtype c where a.materialgroupid=b.id and b.materialtypeid=c.id and a.code='"+$DESTITEM.getProperty("materialCode")+"' " +TO_M_FILTER("a,b,c"),"").size()!=0?((Model)QUERYDATA("select c.stocktypecode from materialmaterial a ,materialgroupmaterialgroup b,materialtypematerialtype c where a.materialgroupid=b.id and b.materialtypeid=c.id and a.code='"+$DESTITEM.getProperty("materialCode")+"' " +TO_M_FILTER("a,b,c"),"").get(0)).getString("stocktypeCode"):""` |  |  |
| stockstatusCode | `$M.{"movementtypeCode"}.equals("AJ-07")?"Consign":$DESTITEM.{"stockstatusCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MaterialFacade`: `baseunitCode`, `baseunitCode`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=ADJUSTSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stockstatusID | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AttachItem** — refMasterField=ADJUSTSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**SerialNumberAddItem** — refMasterField=ADJUSTSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**SerialNumberDeleteItem** — refMasterField=ADJUSTSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
