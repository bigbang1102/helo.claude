# mapping GEN_MM_Create_GR_BY_TSO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MM_Create_GR_BY_TSO.xml`

- จาก `-` → `Gr`
- description: create GR By TSO

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gr`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"GR"` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"})` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| handling_quantity | `$ITEM.getDouble("handling_quantity")` |  |  |
| remark | `$ITEM.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| weight | `$ITEM.getDouble("weight ")` |  |  |
| price_per_unit | `(!$ITEM.getString("materialCode").equals("")?($F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate (red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_06_GetStandardCost($M.{"txDate"},$ITEM.getString("materialCode")):0):($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCost($M.{"txDate"},$ITEM.getString("materialCode")):0):0)):0):0):0)` |  |  |
| amount | `(!$ITEM.getString("materialCode").equals("")?($F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate (red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_06_GetStandardCost($M.{"txDate"},$ITEM.getString("materialCode")):0):($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCost($M.{"txDate"},$ITEM.getString("materialCode")):0):0)):0):0):0)*$ITEM.getDouble("quantity")` |  |  |
| netamount_before_vat | `(!$ITEM.getString("materialCode").equals("")?($F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate (red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_06_GetStandardCost($M.{"txDate"},$ITEM.getString("materialCode")):0):($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCost($M.{"txDate"},$ITEM.getString("materialCode")):0):0)):0):0):0)*$ITEM.getDouble("quantity")` |  |  |
| netamount_after_vat | `(!$ITEM.getString("materialCode").equals("")?($F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model")!=null?($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate (red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_06_GetStandardCost($M.{"txDate"},$ITEM.getString("materialCode")):0):($F.{"MaterialtypeFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialtypeCode")}.getProperty("costing_model").equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "GR" , $M.{"movementtypeCode"}),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCost($M.{"txDate"},$ITEM.getString("materialCode")):0):0)):0):0):0)*$ITEM.getDouble("quantity")` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |
| batchnumberCode | `$ITEM.{"to_batchnumberCode"}` |  |  |
| batchnumberName | `$ITEM.{"to_batchnumberName"}` |  |  |
| handling_unitCode | `$ITEM.{"handling_unitCode"}` |  |  |
| storagelocationCode | `$ITEM.{"to_storagelocationCode"}` |  |  |
| storagelocationName | `$ITEM.{"to_storagelocationName"}` |  |  |
| stocktypeCode | `$ITEM.{"stocktypeCode"}` |  |  |
| stockstatusCode | `$ITEM.{"to_stockstatusCode"}` |  |  |
| stockstatusName | `$ITEM.{"to_stockstatusCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |
| weight_unitCode | `$ITEM.{"weight_unitCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `MaterialtypeFacade`: `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`, `costing_model`
- `MaterialFacade`: `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`, `materialtypeCode`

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
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=GRID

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
| stocktypeID | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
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

**AttachItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**DistributecostcenterItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
