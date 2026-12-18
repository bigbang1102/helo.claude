# mapping F_19_13_Update_GR_AfterCreate_OB5

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_19_13_Update_GR_AfterCreate_OB5.xml`

- จาก `-` → `Gr`
- description: create GR By TSO

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gr`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "amount")` |  |  |
| discount_amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "discount_amount")` |  |  |
| netamount_before_vat | `GETSUMVALUE($M.getProperty("MaterialItem"), "netamount_before_vat")` |  |  |
| vat_amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "vat_amount")` |  |  |
| netamount_after_vat | `GETSUMVALUE($M.getProperty("MaterialItem"), "netamount_after_vat")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| price_per_unit | `$M.{"movementtypeCode"}.equals("GR-11") \|\| $M.{"movementtypeCode"}.equals("GR-15")?$DESTITEM.getDouble("price_per_unit"):$DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity")/$DESTITEM.getDouble("quantity")` |  |  |
| discount_amount | `$M.{"movementtypeCode"}.equals("GR-11") \|\| $M.{"movementtypeCode"}.equals("GR-15")?$DESTITEM.getDouble("discount_amount"):$DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01` |  |  |
| amount | `$M.{"movementtypeCode"}.equals("GR-11") \|\| $M.{"movementtypeCode"}.equals("GR-15")?$DESTITEM.getDouble("amount"):$DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity")` |  |  |
| netamount_before_vat | `$M.{"movementtypeCode"}.equals("GR-11") \|\| $M.{"movementtypeCode"}.equals("GR-15")?$DESTITEM.getDouble("netamount_before_vat"):($M.{"vat_type"}.equals("0") \|\| $M.{"vat_type"}.equals("2"))? ($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"):($DESTITEM.getString("vat_value").indexOf("%")<0)?($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount")-Double.parseDouble($DESTITEM.getString("vat_value")):(($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"))*100/(100+(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))))` |  |  |
| vat_amount | `$M.{"movementtypeCode"}.equals("GR-11") \|\| $M.{"movementtypeCode"}.equals("GR-15")?$DESTITEM.getDouble("vat_amount"):($M.{"vat_type"}.equals("0") )?0:($DESTITEM.getString("vat_value").indexOf("%")<0)?Double.parseDouble($DESTITEM.getString("vat_value")):($M.{"vat_type"}.equals("1") )?(($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))/(100+(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))):(($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))*0.01` |  |  |
| netamount_after_vat | `$M.{"movementtypeCode"}.equals("GR-11") \|\| $M.{"movementtypeCode"}.equals("GR-15")?$DESTITEM.getDouble("netamount_after_vat"):(($M.{"vat_type"}.equals("0") \|\| $M.{"vat_type"}.equals("2"))? ($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"):($DESTITEM.getString("vat_value").indexOf("%")<0)?($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount")-Double.parseDouble($DESTITEM.getString("vat_value")):(($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"))*100/(100+(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))))+(($M.{"vat_type"}.equals("0") )?0:($DESTITEM.getString("vat_value").indexOf("%")<0)?Double.parseDouble($DESTITEM.getString("vat_value")):($M.{"vat_type"}.equals("1") )?(($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))/(100+(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))):(($DESTITEM.getDouble("cost_per_unit")*$DESTITEM.getDouble("handling_quantity"))-($DESTITEM.getString("discount_value").indexOf("%")<0?$DESTITEM.getDouble("discount_value"):Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01)-$DESTITEM.getDouble("extra_discount_amount"))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))*0.01)` |  |  |
| costing_model | `red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode"))` |  |  |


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
