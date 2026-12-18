# mapping GEN_FI_CREATE_PRC_BY_AP_EXPEND

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_CREATE_PRC_BY_AP_EXPEND.xml`

- จาก `-` → `Pricechange`
- data-from-expression: `red.plugin.core.MappingFunction.mappingAP_EXPEND_LIST_TO_PRC($F, $M)`
- description: ÊÃéÒ§ PRC ËÅÑ§¨Ò¡Â×¹ÂÑ¹ AP ËÒ¡ÁÕ¤èÒÍÑµÃÒáÅ¡à»ÅÕèÂ¹

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Pricechange`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `PRC` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `"IB"` |  |  |
| parent_refdocno | `$MITEM.getString("parent_refdocno")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| extra_cost_amount1 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT (S"+"UM(POSITIVE_ADJUST_FROM_EXCHANGERATE)) as POSITIVE_ADJUST_FROM_EXCHANGERATE FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("POSITIVE_ADJUST_FROM_EXCHANGERATE")` |  |  |
| extra_cost_amount2 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT (S"+"UM(NEGATIVE_ADJUST_FROM_EXCHANGERATE)) as NEGATIVE_ADJUST_FROM_EXCHANGERATE FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("NEGATIVE_ADJUST_FROM_EXCHANGERATE")` |  |  |
| extra_cost_amount3 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT (S"+"UM(POSITIVE_ADJUST_FROM_OTHER)) as POSITIVE_ADJUST_FROM_OTHER FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("POSITIVE_ADJUST_FROM_OTHER")` |  |  |
| extra_cost_amount4 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT (S"+"UM(NEGATIVE_ADJUST_FROM_OTHER)) as NEGATIVE_ADJUST_FROM_OTHER FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("NEGATIVE_ADJUST_FROM_OTHER")` |  |  |
| extra_cost_amount5 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT (S"+"UM(POSITIVE_ADJUST)) as POSITIVE_ADJUST FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("POSITIVE_ADJUST")` |  |  |
| extra_cost_amount6 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT (S"+"UM(NEGATIVE_ADJUST)) as NEGATIVE_ADJUST FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("NEGATIVE_ADJUST")` |  |  |
| extra_cost_amount7 | `$M.getDouble("adjust_manual_amount")>0?(red.util.script.REDScriptCalculate.getQueryData($F,"SELECT S"+"UM(positive_adjust+positive_adjust_from_exchangerate+positive_adjust_from_other+adjust_manual_amount) as positive FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("positive")):(red.util.script.REDScriptCalculate.getQueryData($F,"SELECT S"+"UM(positive_adjust+positive_adjust_from_exchangerate+positive_adjust_from_other) as positive FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("positive"))` |  |  |
| extra_cost_amount8 | `$M.getDouble("adjust_manual_amount")<0?(red.util.script.REDScriptCalculate.getQueryData($F,"SELECT S"+"UM(negative_adjust_from_exchangerate+negative_adjust+negative_adjust_from_other+adjust_manual_amount) as negative FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("negative")):(red.util.script.REDScriptCalculate.getQueryData($F,"SELECT S"+"UM(negative_adjust_from_exchangerate+negative_adjust+negative_adjust_from_other) as negative FROM apap WHERE TXNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("negative"))` |  |  |
| branchCode | `$M.getString("branchCode ")` |  |  |
| branchName | `$M.getString("branchName ")` |  |  |
| movementtypeCode |  | `PRC-01` |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")==null?"":$M.getString("businesspartnerCode")` |  |  |
| storagelocationCode | `$MITEM.getString("storagelocationCode")` |  |  |
| document_categoryCode | `$M.getString("document_categoryCode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$MITEM.getREDModels("PriceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| increase_per_unit | `$ITEM.getDouble("resultLastSum")/$ITEM.getDouble("quantity")>=0?$ITEM.getDouble("resultLastSum")/$ITEM.getDouble("quantity"):0` |  |  |
| decrease_per_unit | `$ITEM.getDouble("resultLastSum")/$ITEM.getDouble("quantity")<0?(($ITEM.getDouble("resultLastSum")/$ITEM.getDouble("quantity"))*-1):0` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| cost_per_unit | `$ITEM.getDouble("resultLastSum")/$ITEM.getDouble("quantity")` |  |  |
| cost_amount | `$ITEM.getDouble("resultLastSum")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| storagelocationCode | `$ITEM.getString("storagelocationCode")` |  |  |
| stocktypeCode | `$ITEM.getString("stocktypeCode")` |  |  |
| stockstatusCode | `$ITEM.getString("stockstatusCode")` |  |  |
| itemcategoryCode | `"IC_001"` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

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
