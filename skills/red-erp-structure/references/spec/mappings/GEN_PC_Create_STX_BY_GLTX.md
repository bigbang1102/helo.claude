# mapping GEN_PC_Create_STX_BY_GLTX

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_Create_STX_BY_GLTX.xml`

- จาก `-` → `Salestaxinvoice`
- data-from-expression: `$M.getProperty("SalesTaxInvoiceItem").groupBy("taxinvoice_txno")`
- description: create STX By AR

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salestaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"STX"` |  |  |
| txDate | `$MITEM.{"taxinvoice_txdate"}` |  |  |
| refDocNo | `$M.{"refDocNo"}` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| user_owner | `$M.{"user_owner "}!=null?$M.{"user_owner "}:""` |  |  |
| auto_otx | `"Y"` |  |  |
| init_type |  | `Y` |  |
| internal_refdoctype | `$M.getString("internal_refdoctype")` |  |  |
| vat_businesspartner_name | `$VC.getString("COMPANY_NAME_TH")` |  |  |
| vat_businesspartner_taxid | `$VC.getString("COMPANY_TAXID")` |  |  |
| vat_businesspartner_address | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("address"):$VC.getString("COMPANY_ADDRESS_TH1")+" "+$VC.getString("COMPANY_ADDRESS_TH2")` |  |  |
| vat_businesspartner_city | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("city"):$VC.getString("COMPANY_PROVINCE_TH")` |  |  |
| vat_businesspartner_zipcode | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("zipcode"):$VC.getString("COMPANY_ZIPCODE_TH")` |  |  |
| vat_businesspartner_country | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("country"):$VC.getString("COMPANY_COUNTRY_TH")` |  |  |
| vat_businesspartner_tel | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("tel"):$VC.getString("COMPANY_TEL")` |  |  |
| taxinvoice_txdate | `$MITEM.{"taxinvoice_txdate"}` |  |  |
| taxinvoice_txno | `$MITEM.{"taxinvoice_txno"}==null?"":$MITEM.{"taxinvoice_txno"}` |  |  |
| amount | `$MITEM.{"netamount_before_vat"}` |  |  |
| discount_amount | `0` |  |  |
| prevoius_discount_amount | `0` |  |  |
| extra_discount_value | `""` |  |  |
| extra_discount_amount | `0` |  |  |
| tax_netamount_before_vat | `$MITEM.{"netamount_before_vat"}` |  |  |
| deposit_before_vat | `0` |  |  |
| netamount_before_vat | `$MITEM.{"netamount_before_vat"}` |  |  |
| tax_vat_amount | `$MITEM.{"vat_amount"}` |  |  |
| deposit_vat | `0` |  |  |
| vat_amount | `$MITEM.{"vat_amount"}` |  |  |
| tax_netamount_after_vat | `$MITEM.{"netamount_after_vat"}` |  |  |
| deposit_after_vat | `0` |  |  |
| netamount_after_vat | `$MITEM.{"netamount_after_vat"}` |  |  |
| pay_amount | `$MITEM.{"netamount_after_vat"}` |  |  |
| vat_type | `$VG.getProperty("OUTPUT_TAX_TYPE")` |  |  |
| businesspartner_name | `$MITEM.{"customerCode"}.equals("000")?$M.{"vat_businesspartner_name"}:$MITEM.{"customerName"}` |  |  |
| businesspartner_taxid | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("taxid")` |  |  |
| customer_vatbranch | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("branchno")` |  |  |
| businesspartner_address | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("address")` |  |  |
| businesspartner_city | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("city")` |  |  |
| businesspartner_zipcode | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("zipcode")` |  |  |
| businesspartner_country | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("country")` |  |  |
| businesspartner_tel | `$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("phone")` |  |  |
| vat_base_amount_exclude | `$VG.getProperty("OUTPUT_TAX_TYPE").equals("2")?($MITEM.{"netamount_before_vat"}):(0)` |  |  |
| vat_base_amount_include | `$VG.getProperty("OUTPUT_TAX_TYPE").equals("1")?($MITEM.{"netamount_after_vat"}):(0)` |  |  |
| outletCode | `$M.{"outletCode"}==null?"":$M.{"outletCode"}` |  |  |
| branchCode | `$M.{"branchCode"}==null?"":$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})` |  |  |
| movementtypeName | `$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| vat_branchCode | `($M.{"outletCode"}==null \|\| $M.getString("outletCode").equals(""))?(QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("code"):"00000"):(QUERYDATA("select if(a.ext_str16='1' and a.businessplacecode<>'',a.businessplacecode,c.code) as businessplacecode from outletoutlet a left join branchbranch b on a.branchid=b.id left join businessplacebusinessplace c on b.businessplaceid=c.id left join outletoutlet d on b.code=d.branchcode and d.ext_str16<>'1' where a.code='"+$M.getProperty("outletCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("select if(a.ext_str16='1' and a.businessplacecode<>'',a.businessplacecode,c.code) as businessplacecode from outletoutlet a left join branchbranch b on a.branchid=b.id left join businessplacebusinessplace c on b.businessplaceid=c.id left join outletoutlet d on b.code=d.branchcode and d.ext_str16<>'1' where a.code='"+$M.getProperty("outletCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("businessplacecode"):"00000")` |  |  |
| taxinvoice_vendorCode | `$MITEM.{"taxinvoice_vendorCode"}` |  |  |
| taxinvoice_customerCode | `$MITEM.{"customerCode"}` |  |  |
| storagelocationCode | `$MITEM.{"storagelocationCode"}==null?"":$MITEM.{"storagelocationCode"}` |  |  |
| storagelocationtoCode | `$MITEM.{"storagelocationCode"}==null?"":$MITEM.{"storagelocationCode"}` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})` |  |  |
| document_categoryName | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name")` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$M.getProperty("SalesTaxInvoiceItem").getModelsByCondition("taxinvoice_txno="+ $MITEM.getString("taxinvoice_txno"))` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `1` |  |  |
| price_per_unit | `$ITEM.{"netamount_after_vat"}` |  |  |
| amount | `$ITEM.{"netamount_after_vat"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| pay_amount | `$ITEM.{"netamount_after_vat"}` |  |  |
| pay_status |  | `0` |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status |  | `1` |  |
| dn_amount |  | `0` |  |
| billing_amount |  | `0` |  |
| billing_status |  | `1` |  |
| tax_netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| tax_vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| tax_netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| remark | `$ITEM.{"remark"}==null?"":$ITEM.{"remark"}` |  |  |
| vat_rate | `$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0` |  |  |
| undo_amount |  | `0` |  |
| undo_status |  | `1` |  |
| discount_reference | `$ITEM.{"discount_reference"}==null?"":$ITEM.{"discount_reference"}` |  |  |
| tag_price | `$ITEM.{"tag_price"}==null?"":$ITEM.{"tag_price"}` |  |  |
| tag_price_reference | `$ITEM.{"tag_price_reference"}==null?"":$ITEM.{"tag_price_reference"}` |  |  |
| st_cost_per_unit | `$ITEM.{"st_cost_per_unit"}==null?0:$ITEM.{"st_cost_per_unit"}` |  |  |
| ma_cost_per_unit | `$ITEM.{"ma_cost_per_unit"}==null?0:$ITEM.{"ma_cost_per_unit"}` |  |  |
| cost_per_unit | `$ITEM.{"cost_per_unit"}==null?0:$ITEM.{"cost_per_unit"}` |  |  |
| cost_amount | `$ITEM.{"cost_amount"}==null?0:$ITEM.{"cost_amount"}` |  |  |
| ext_str1 | `$ITEM.{"ext_str1"}==null?"":$ITEM.{"ext_str1"}` |  |  |
| ext_str2 | `$ITEM.{"ext_str2"}==null?"":$ITEM.{"ext_str2"}` |  |  |
| ext_str3 | `$ITEM.{"ext_str3"}==null?"":$ITEM.{"ext_str3"}` |  |  |
| ext_str4 | `$ITEM.{"ext_str4"}==null?"":$ITEM.{"ext_str4"}` |  |  |
| ext_str5 | `$ITEM.{"ext_str5"}==null?"":$ITEM.{"ext_str5"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}==null?"7.00%":$ITEM.{"vat_value"}` |  |  |
| reference_price | `$ITEM.{"reference_price"}==null?0:$ITEM.{"reference_price"}` |  |  |
| vat_base | `$VG.getProperty("OUTPUT_TAX_TYPE").equals("2")?($MITEM.{"netamount_before_vat"}):($MITEM.{"netamount_after_vat"})` |  |  |
| materialCode | `$VG.getProperty("MATERIAL_STX_VOT")` |  |  |
| order_unitCode | `red.util.script.REDScriptCalculate.getQueryData($F,"select a.baseunitCode from materialmaterial a where a.code='"+ $VG.getProperty("MATERIAL_STX_VOT")+"' "+red.util.script.REDScriptCalculate.toSQLMasterFilter("a"),"").size()!=0?((Model)red.util.script.REDScriptCalculate.getQueryData($F,"select a.baseunitCode from materialmaterial a where a.code='"+ $VG.getProperty("MATERIAL_STX_VOT")+"' "+red.util.script.REDScriptCalculate.toSQLMasterFilter("a"),"").get(0)).getString("baseunitCode"):""` |  |  |
| itemcategoryCode |  | `IC_001` |  |
| batchnumberCode | `$ITEM.{"batchnumberCode"}==null?"":$ITEM.{"batchnumberCode"}` |  |  |
| serialnumberCode | `$ITEM.{"serialnumberCode"}==null?"":$ITEM.{"serialnumberCode"}` |  |  |
| materialsubgroupCode | `$F.{"MaterialFacade","code="+$VG.getProperty("MATERIAL_STX_VOT")}==null?"":$F.{"MaterialFacade","code="+$VG.getProperty("MATERIAL_STX_VOT")}.getProperty("materialsubgroupCode")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MovementtypeFacade`: `"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name`
- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `BusinesspartnerFacade`: `code`, `"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("taxid`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("branchno`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("address`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("city`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("zipcode`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("country`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"customerCode"}}.getProperty("phone`
- `DocumentcategoryFacade`: `"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name`
- `MaterialFacade`: `code`, `"MaterialFacade","code="+$VG.getProperty("MATERIAL_STX_VOT")}.getProperty("materialsubgroupCode`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_branchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| posidID | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidCode | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidName | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |

**MaterialItem** — refMasterField=SALESTAXINVOICEID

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
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| materialsubgroupID | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupName | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |

**DepositItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**BillingItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
