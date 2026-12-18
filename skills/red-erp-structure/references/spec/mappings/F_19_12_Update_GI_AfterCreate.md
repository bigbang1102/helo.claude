# mapping F_19_12_Update_GI_AfterCreate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_19_12_Update_GI_AfterCreate.xml`

- จาก `-` → `Gi`
- description: Update GI AfterCreate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gi`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "amount")` |  |  |
| discount_amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "discount_amount")` |  |  |
| netamount_before_vat | `GETSUMVALUE($M.getProperty("MaterialItem"), "netamount_before_vat")` |  |  |
| vat_amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "vat_amount")` |  |  |
| netamount_after_vat | `GETSUMVALUE($M.getProperty("MaterialItem"), "netamount_after_vat")` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| handling_quantity | `red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode"))` |  |  |
| price_per_unit | `(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") )?$DESTITEM.getDouble("price_per_unit"):($M.getProperty("flow_refdoctype").equals("TSO")?(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )):0):0)):0):$DESTITEM.getDouble("price_per_unit")))` |  |  |
| amount | `$M.getProperty("flow_refdoctype").equals("TSO")?(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") )?$DESTITEM.getDouble("netamount_before_vat"):($M.getProperty("flow_refdoctype").equals("TSO")?(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )):0):0)):0)*red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):$DESTITEM.getDouble("netamount_before_vat"))):$DESTITEM.getDouble("amount ")` |  |  |
| netamount_before_vat | `(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") )?$DESTITEM.getDouble("netamount_before_vat"):($M.getProperty("flow_refdoctype").equals("TSO")?(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )):0):0)):0)*red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):$DESTITEM.getDouble("netamount_before_vat")))` |  |  |
| netamount_after_vat | `$M.getProperty("flow_refdoctype").equals("TSO")?(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") )?$DESTITEM.getDouble("netamount_before_vat"):($M.getProperty("flow_refdoctype").equals("TSO")?(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.getProperty("txDate"), $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )):0):0)):0)*red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):$DESTITEM.getDouble("netamount_before_vat"))):$DESTITEM.getDouble("netamount_after_vat")` |  |  |
| costing_model | `red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode"))` |  |  |
| st_cost_per_unit | `red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode"))` |  |  |
| ma_cost_per_unit | `$M.getString("movementtypeCode").equals("GI-47")?($DESTITEM.getDouble("cost_per_unit")):($DESTITEM.getDouble("quantity")==0?0:(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") )?$DESTITEM.getDouble("netamount_before_vat")/red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") ))):0))` |  |  |
| cost_per_unit | `$M.getString("movementtypeCode").equals("GI-47")?($DESTITEM.getDouble("cost_per_unit")):($DESTITEM.getDouble("quantity")==0?0:(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") ?$DESTITEM.getDouble("netamount_before_vat")/red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )))):0):0)):0))` |  |  |
| cost_amount | `$M.getString("movementtypeCode").equals("GI-47")?($DESTITEM.getDouble("cost_amount")):(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") )?$DESTITEM.getDouble("netamount_before_vat"):(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") ))):0):0))*red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0)` |  |  |
| base_cost_quantity | `red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode"))` |  |  |
| base_cost_price | `$M.getString("movementtypeCode").equals("GI-47")?($DESTITEM.getDouble("cost_per_unit")):($DESTITEM.getDouble("quantity")==0?0:(!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?(($M.getProperty("movementtypeCode").equals("GI-05") \|\| $M.getProperty("movementtypeCode").equals("GI-06") \|\| $M.getProperty("movementtypeCode").equals("GI-18") ?$DESTITEM.getDouble("netamount_before_vat")/red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):(($VG.getProperty("CALCULATE_COST")==null \|\| $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation($M.{"txDate"}, $DESTITEM.getString("materialCode") , $DESTITEM.getString("stockstatusCode") ,"", "" , $DESTITEM.getString("storagelocationCode") )))):0):0)):0))` |  |  |
| handling_unitCode | `$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")` |  |  |
| base_cost_unitCode | `$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")` |  |  |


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
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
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
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=GIID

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
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AttachItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**DistributecostcenterItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**SerialNumberItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| weightunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**DistributeprofitcenterItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
