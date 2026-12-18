# mapping GEN_PC_Create_PTX_BY_AP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_Create_PTX_BY_AP.xml`

- จาก `-` → `Purchasetaxinvoice`
- data-from-expression: `red.plugin.core.CoreFunction.getPTXModels($M)`
- description: create PTX By AP3

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Purchasetaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"PTX"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `$M.getString("txType").equals("AP5")?(QUERYDATA("select group_concat(b.flow_refdocno) as ptx from apap a, apapreferencetaxinvoiceitem b where a.id=b.apid and a.txno='"+$M.getProperty("txNo")+"' group by a.id","").size()!=0?((Model)QUERYDATA("select group_concat(b.flow_refdocno) as ptx from apap a, apapreferencetaxinvoiceitem b where a.id=b.apid and a.txno='"+$M.getProperty("txNo")+"' group by a.id","").get(0)).getString("ptx"):$M.getString("refDocNo")):$M.getString("refDocNo")` |  |  |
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
| tax_netamount_before_vat | `$MITEM.{"netamount_before_vat"}` |  |  |
| tax_vat_amount | `$MITEM.{"vat_amount"}` |  |  |
| tax_netamount_after_vat | `$MITEM.{"netamount_after_vat"}` |  |  |
| vat_type | `$M.{"vat_type"}` |  |  |
| claim_vat | `$MITEM.{"claim_vat"}` |  |  |
| unclaim_vat | `$MITEM.{"unclaim_vat"}` |  |  |
| prohibit_vat | `$MITEM.{"prohibit_vat"}` |  |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status | `$M.{"txType"}.equals("AP5")\|\|$M.{"txType"}.equals("AP6")?0:1` |  |  |
| cn_qty |  | `0` |  |
| check_used_amount |  | `0` |  |
| check_used_qty |  | `0` |  |
| reserve_amount |  | `0` |  |
| reserve_qty |  | `0` |  |
| settle_deduct |  | `0` |  |
| dn_amount |  | `0` |  |
| exchange_rate | `($M.getDouble("exchange_rate")==null \|\| $M.getDouble("exchange_rate")==0) ?1:$M.getDouble("exchange_rate")` |  |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PTX" , $M.{"movementtypeCode"})` |  |  |
| movementtypeName | `$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PTX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PTX" , $M.{"movementtypeCode"})}.getProperty("name")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| currencyCode | `$M.getString("currencyCode")==null?"":$M.getString("currencyCode")` |  |  |
| taxinvoice_customer_vatbranchCode | `$MITEM.{"customer_vatbranchCode"}` |  |  |
| taxinvoice_vendorCode | `$MITEM.{"taxinvoice_vendorCode"}` |  |  |
| taxinvoice_customerCode | `$MITEM.{"customerCode"}` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PTX" , $M.{"document_categoryCode"})` |  |  |
| document_categoryName | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PTX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PTX" , $M.{"document_categoryCode"})}.getProperty("name")` |  |  |
| departmentCode | `$MITEM.{"departmentCode"}==null?$M.{"departmentCode"}:$MITEM.{"departmentCode"}` |  |  |

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$MITEM.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount "}` |  |  |
| discount_value | `$ITEM.{"discount_value"}==null?"":$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| extra_discount_amount | `$ITEM.{"extra_discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| pay_amount | `$ITEM.{"pay_amount"}` |  |  |
| pay_status |  | `1` |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status | `$M.{"txType"}.equals("AP5")\|\|$M.{"txType"}.equals("AP6")?0:1` |  |  |
| billing_amount |  | `0` |  |
| billing_status |  | `1` |  |
| tax_netamount_before_vat | `$M.getString("set_invoice").equals("Y")?($ITEM.{"used_before"}):($M.{"vat_type"}==2?($ITEM.{"used_amount"}):($ITEM.{"used_amount"}-$ITEM.{"used_vat"}))` |  |  |
| tax_vat_amount | `$ITEM.{"used_vat"}` |  |  |
| tax_netamount_after_vat | `$M.getString("set_invoice").equals("Y")?($ITEM.{"used_amount"}):($M.{"vat_type"}==2?(($ITEM.{"used_amount"}+$ITEM.{"used_vat"})==0?($ITEM.{"amount"}==0?($ITEM.{"used_amount"}+$ITEM.{"used_vat"}):(null)):($ITEM.{"used_amount"}+$ITEM.{"used_vat"})):($ITEM.{"used_amount"}))` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailorderno"}` |  |  |
| vat_rate | `$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0` |  |  |
| dn_amount |  | `0` |  |
| undo_amount |  | `0` |  |
| undo_status |  | `1` |  |
| st_cost_per_unit | `$ITEM.{"st_cost_per_unit"}==null?"":$ITEM.{"st_cost_per_unit"}` |  |  |
| ma_cost_per_unit | `$ITEM.{"ma_cost_per_unit"}==null?"":$ITEM.{"ma_cost_per_unit"}` |  |  |
| cost_per_unit | `$ITEM.{"cost_per_unit"}==null?"":$ITEM.{"cost_per_unit"}` |  |  |
| cost_amount | `$ITEM.{"cost_amount"}==null?"":$ITEM.{"cost_amount"}` |  |  |
| adjust_before_vat | `$ITEM.{"adjust_before_vat"}` |  |  |
| adjust_vat | `$ITEM.{"adjust_vat"}` |  |  |
| adjust_after_vat | `$ITEM.{"adjust_after_vat"}` |  |  |
| vat_base | `$M.getString("set_invoice").equals("Y")?($M.{"vat_type"}==2?($ITEM.{"used_before"}):($M.{"vat_type"}==1?($ITEM.{"used_amount"}):0)):($M.{"vat_type"}==2?($M.{"vat_type"}==2?($ITEM.{"used_amount"}):($ITEM.{"used_amount"}-$ITEM.{"used_vat"})):($M.{"vat_type"}==2?(($ITEM.{"used_amount"}+$ITEM.{"used_vat"})==0?($ITEM.{"amount"}==0?($ITEM.{"used_amount"}+$ITEM.{"used_vat"}):(null)):($ITEM.{"used_amount"}+$ITEM.{"used_vat"})):($ITEM.{"used_amount"})))` |  |  |
| discount_reference | `$ITEM.{"discount_reference"}==null?"":$ITEM.{"discount_reference"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |
| batchnumberCode | `$ITEM.{"batchnumberCode"}==null?"":$ITEM.{"batchnumberCode"}` |  |  |
| serialnumberCode | `$ITEM.{"serialnumberCode"}==null?"":$ITEM.{"serialnumberCode"}` |  |  |
| departmentCode | `$MITEM.{"departmentCode"}==null?$M.{"departmentCode"}:$MITEM.{"departmentCode"}` |  |  |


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
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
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
