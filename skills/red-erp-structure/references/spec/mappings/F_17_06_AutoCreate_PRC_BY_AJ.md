# mapping F_17_06_AutoCreate_PRC_BY_AJ

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_17_06_AutoCreate_PRC_BY_AJ.xml`

- จาก `-` → `Pricechange`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Pricechange`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `PRC` |  |
| txDate | `$M.{"txDate"}` |  |  |
| remark | `$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| user_owner | `$M.{"user_owner"}` |  |  |
| role_owner | `$M.{"role_owner"}` |  |  |
| user_destination | `$M.{"user_destination"}` |  |  |
| role_destination | `$M.{"role_destination"}` |  |  |
| projectno | `$M.{"projectno"}` |  |  |
| init_type |  | `Y` |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PRC" , $M.{"movementtypeCode"})` |  |  |
| movementtypeName | `$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PRC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PRC" , $M.{"movementtypeCode"})}.getProperty("name")` |  |  |
| createbyCode | `$M.{"createbyCode"}` |  |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")==null?"":$M.getString("businesspartnerCode")` |  |  |
| storagelocationCode | `$M.{"storagelocationCode"}` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PRC" , $M.{"document_categoryCode"})` |  |  |
| document_categoryName | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PRC" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PRC" , $M.{"document_categoryCode"})}.getProperty("name")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}` |  |  |
| handling_quantity | `$ITEM.{"handling_quantity"}` |  |  |
| status |  | `1` |  |
| remark | `red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.getString("movementtypeCode"),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?$ITEM.{"remark"}:null` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| costing_model | `red.plugin.core.CoreFunction.getCostingModel($ITEM.getString("materialCode"))` |  |  |
| st_cost_per_unit | `$ITEM.{"st_cost_per_unit"}` |  |  |
| ma_cost_per_unit | `$ITEM.{"ma_cost_per_unit"}` |  |  |
| cost_per_unit | `$ITEM.{"cost_per_unit"}` |  |  |
| cost_amount | `$ITEM.{"cost_amount"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |
| batchnumberCode | `$ITEM.{"batchnumberCode"}` |  |  |
| handling_unitCode | `$ITEM.{"handling_unitCode"}` |  |  |
| storagelocationCode | `$ITEM.{"storagelocationCode"}` |  |  |
| stocktypeCode | `$ITEM.{"stocktypeCode"}` |  |  |
| stockstatusCode | `$ITEM.{"stockstatusCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |
| base_cost_unitCode | `$ITEM.{"base_cost_unitCode"}` |  |  |
| serialnumberCode | `$ITEM.{"serialnumberCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MovementtypeFacade`: `"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PRC" , $M.{"movementtypeCode"})}.getProperty("name`
- `DocumentcategoryFacade`: `"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PRC" , $M.{"document_categoryCode"})}.getProperty("name`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=PRICECHANGEID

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
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stockstatusID | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**AttachItem** — refMasterField=PRICECHANGEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
