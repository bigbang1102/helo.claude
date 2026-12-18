# mapping GEN_PC_Create_PRC_BY_IB

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_Create_PRC_BY_IB.xml`

- จาก `-` → `Pricechange`
- data-from-expression: `red.plugin.core.MappingFunction.mappingIB_LIST_TO_PRC($F, $M)`
- description: ÊÃéÒ§ PRC ËÅÑ§¨Ò¡Â×¹ÂÑ¹ IB ËÒ¡ÁÕ Item

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Pricechange`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `PRC` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| extra_cost_amount1 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| extra_cost_amount2 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| extra_cost_amount3 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| extra_cost_amount4 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| extra_cost_amount5 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| extra_cost_amount6 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| extra_cost_amount7 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| extra_cost_amount8 | `red.util.script.REDScriptCalculate.getQueryData($F,"SELECT f.code as mattypeCode,(S"+"UM(bb.COST_AMOUNT)/8) as COST_AMOUNT,g.PRICECHANGEFIELDNAME FROM inbounddeliveryinbounddelivery a inner join inbounddeliveryinbounddeliverymaterialitem aa on a.ID = aa.INBOUNDDELIVERYID inner join pricechangepricechange b ON a.txno = b.FLOW_REFDOCNO inner join pricechangepricechangematerialitem bb ON b.ID = bb.PRICECHANGEID inner join materialmaterial c ON aa.MATERIALCODE = c.CODE inner join materialgroupmaterialgroup d ON c.MATERIALGROUPCODE = d.CODE inner join materialtypematerialtype f ON d.MATERIALTYPECODE = f.CODE inner join pricechangeexpendmap g ON f.code = g.MATERIALTYPECODE WHERE f.code in ('SMT15','SMT21') and b.FLOW_REFDOCNO = "+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"").get(0).getDouble("COST_AMOUNT")` |  |  |
| branchCode | `$M.getString("branchCode ")` |  |  |
| branchName | `$M.getString("branchName ")` |  |  |
| movementtypeCode |  | `PRC-06` |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")==null?"":$M.getString("businesspartnerCode")` |  |  |
| storagelocationCode | `$M.getString("storagelocationCode")` |  |  |
| storagelocationName | `$M.getString("storagelocationName")` |  |  |
| document_categoryCode | `$M.getString("document_categoryCode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$MITEM.getREDModels("PriceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| increase_per_unit | `$ITEM.getDouble("resultLastSum")/$ITEM.getDouble("quantity")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| cost_per_unit | `$ITEM.getDouble("resultLastSum")/$ITEM.getDouble("quantity")` |  |  |
| cost_amount | `$ITEM.getDouble("resultLastSum")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| storagelocationCode | `$ITEM.getString("storagelocationCode")` |  |  |
| stockstatusCode | `$ITEM.getString("stockstatusCode")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |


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
