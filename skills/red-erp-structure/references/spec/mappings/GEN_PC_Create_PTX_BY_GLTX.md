# mapping GEN_PC_Create_PTX_BY_GLTX

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_Create_PTX_BY_GLTX.xml`

- จาก `-` → `Purchasetaxinvoice`
- data-from-expression: `$M.getProperty("InvoiceItem").groupBy("taxinvoice_txno")`
- description: create PTX By AP3

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Purchasetaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"new"` |  |  |
| txType | `"PTX"` |  |  |
| txDate | `$MITEM.{"taxinvoice_txdate"}` |  |  |
| refDocNo | `$M.{"refDocNo"}` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| vat_businesspartner_name | `$MITEM.{"taxinvoice_vendorCode"}.equals("000")?$MITEM.{"business_name"}:$MITEM.{"taxinvoice_vendorName"}` |  |  |
| vat_businesspartner_taxid | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("taxid")` |  |  |
| vat_branch | `$MITEM.{"taxinvoice_vendor_vatbranch"}!=null?$MITEM.{"taxinvoice_vendor_vatbranch"}:""` |  |  |
| vat_businesspartner_address | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("address")` |  |  |
| vat_businesspartner_city | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("city")` |  |  |
| vat_businesspartner_zipcode | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("zipcode")` |  |  |
| vat_businesspartner_country | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("country")` |  |  |
| vat_businesspartner_tel | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("phone")` |  |  |
| is_vat | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("IS_VATREGISTRATION")` |  |  |
| taxinvoice_txdate | `$MITEM.{"taxinvoice_txdate"}!=null?$MITEM.{"taxinvoice_txdate"}:""` |  |  |
| taxinvoice_txno | `$MITEM.{"taxinvoice_txno"}!=null?$MITEM.{"taxinvoice_txno"}:""` |  |  |
| amount | `$MITEM.{"netamount_before_vat"}` |  |  |
| tax_netamount_before_vat | `$MITEM.{"netamount_before_vat"}` |  |  |
| tax_vat_amount | `$MITEM.{"vat_amount"}` |  |  |
| tax_netamount_after_vat | `$MITEM.{"netamount_after_vat"}` |  |  |
| pay_amount | `$MITEM.{"netamount_after_vat"}` |  |  |
| vat_type | `$VG.getProperty("INPUT_TAX_TYPE")` |  |  |
| claim_vat | `$MITEM.{"claim_vat"}` |  |  |
| unclaim_vat | `$MITEM.{"unclaim_vat"}` |  |  |
| prohibit_vat | `$MITEM.{"prohibit_vat"}` |  |  |
| vat_base_amount_exclude | `$VG.getProperty("INPUT_TAX_TYPE").equals("2")?($MITEM.{"netamount_before_vat"}):(0)` |  |  |
| vat_base_amount_include | `$VG.getProperty("INPUT_TAX_TYPE").equals("1")?($MITEM.{"netamount_after_vat"}):(0)` |  |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status |  | `1` |  |
| cn_qty |  | `0` |  |
| check_used_amount |  | `0` |  |
| check_used_qty |  | `0` |  |
| reserve_amount |  | `0` |  |
| reserve_qty |  | `0` |  |
| settle_deduct |  | `0` |  |
| dn_amount |  | `0` |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PTX" , $M.{"movementtypeCode"})` |  |  |
| movementtypeName | `$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PTX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PTX" , $M.{"movementtypeCode"})}.getProperty("name")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| taxinvoice_customer_vatbranchCode | `$MITEM.{"customer_vatbranchCode"}` |  |  |
| taxinvoice_vendorCode | `$MITEM.{"taxinvoice_vendorCode"}` |  |  |
| taxinvoice_customerCode | `$MITEM.{"customerCode"}` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PTX" , $M.{"document_categoryCode"})` |  |  |
| document_categoryName | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PTX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PTX" , $M.{"document_categoryCode"})}.getProperty("name")` |  |  |
| departmentCode | `$MITEM.{"departmentCode"}==null?$M.{"departmentCode"}:$MITEM.{"departmentCode"}` |  |  |

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$M.getProperty("InvoiceItem").getModelsByCondition("taxinvoice_txno="+ $MITEM.getString("taxinvoice_txno"))` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity |  | `1` |  |
| price_per_unit | `$ITEM.{"netamount_before_vat"}` |  |  |
| amount | `$ITEM.{"netamount_before_vat"}` |  |  |
| discount_value | `""` |  |  |
| discount_amount | `0` |  |  |
| extra_discount_amount | `0` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| vat_value | `"7.00%"` |  |  |
| pay_amount | `$ITEM.{"netamount_after_vat"}` |  |  |
| pay_status |  | `0` |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status |  | `1` |  |
| billing_amount |  | `0` |  |
| billing_status |  | `1` |  |
| tax_netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| tax_vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| tax_netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailorderno"}` |  |  |
| vat_rate | `$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0` |  |  |
| dn_amount |  | `0` |  |
| undo_amount |  | `0` |  |
| undo_status |  | `1` |  |
| vat_base | `$VG.getProperty("INPUT_TAX_TYPE").equals("2")?($MITEM.{"netamount_before_vat"}):($MITEM.{"netamount_after_vat"})` |  |  |
| materialCode | `$VG.getProperty("MATERIAL_PTX_VOT")` |  |  |
| order_unitCode | `red.util.script.REDScriptCalculate.getQueryData($F,"select a.baseunitCode from materialmaterial a where a.code='"+ $VG.getProperty("MATERIAL_PTX_VOT")+"' "+red.util.script.REDScriptCalculate.toSQLMasterFilter("a"),"").size()!=0?((Model)red.util.script.REDScriptCalculate.getQueryData($F,"select a.baseunitCode from materialmaterial a where a.code='"+ $VG.getProperty("MATERIAL_PTX_VOT")+"' "+red.util.script.REDScriptCalculate.toSQLMasterFilter("a"),"").get(0)).getString("baseunitCode"):""` |  |  |
| itemcategoryCode | `"IC_001"` |  |  |
| departmentCode | `$ITEM.{"departmentCode"}==null?"":$ITEM.{"departmentCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MovementtypeFacade`: `"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PTX" , $M.{"movementtypeCode"})}.getProperty("name`
- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `BusinesspartnerFacade`: `code`, `"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("taxid`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("address`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("city`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("zipcode`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("country`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("phone`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"taxinvoice_vendorCode"}}.getProperty("IS_VATREGISTRATION`
- `DocumentcategoryFacade`: `"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PTX" , $M.{"document_categoryCode"})}.getProperty("name`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| taxinvoice_customer_vatbranchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_customer_vatbranchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_customer_vatbranchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=PURCHASETAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
