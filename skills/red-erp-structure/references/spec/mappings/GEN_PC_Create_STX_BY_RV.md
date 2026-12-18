# mapping GEN_PC_Create_STX_BY_RV

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_Create_STX_BY_RV.xml`

- จาก `-` → `Salestaxinvoice`
- data-from-expression: `red.plugin.core.CoreFunction.getSTXModels_RV($M)`
- description: create STX by RV

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salestaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"STX"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `$M.getString("refDocNo")` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `($M.getString("txNo").startsWith("RV:M13") \|\| $M.getString("txNo").startsWith("RV:M18"))?"":$MITEM.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `($M.getString("txNo").startsWith("RV:M13") \|\| $M.getString("txNo").startsWith("RV:M18"))?"":$MITEM.{"flow_refdocno"}` |  |  |
| credit_term | `$M.{"credit_term"}` |  |  |
| duedate | `$M.{"duedate"}` |  |  |
| init_type |  | `Y` |  |
| external_refdoctype | `$M.{"external_refdoctype"}==null?"":$M.{"external_refdoctype"}` |  |  |
| external_refdocno | `$M.{"external_refdocno"}==null?"":$M.{"external_refdocno"}` |  |  |
| vat_businesspartner_name | `$VC.getString("COMPANY_NAME_TH")` |  |  |
| vat_businesspartner_taxid | `$VC.getString("COMPANY_TAXID")` |  |  |
| vat_businesspartner_address | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("address"):$VC.getString("COMPANY_ADDRESS_TH1")+" "+$VC.getString("COMPANY_ADDRESS_TH2")` |  |  |
| vat_businesspartner_city | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("city"):$VC.getString("COMPANY_PROVINCE_TH")` |  |  |
| vat_businesspartner_zipcode | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("zipcode"):$VC.getString("COMPANY_ZIPCODE_TH")` |  |  |
| vat_businesspartner_country | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("country"):$VC.getString("COMPANY_COUNTRY_TH")` |  |  |
| vat_businesspartner_tel | `QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("tel"):$VC.getString("COMPANY_TEL")` |  |  |
| taxinvoice_txdate | `$M.{"txDate"}` |  |  |
| amount | `$MITEM.{"vat_type"}==1?(GETSUMVALUE($M.getProperty("MaterialItem"), "tax_netamount_after_vat")):(GETSUMVALUE($M.getProperty("MaterialItem"), "tax_netamount_before_vat"))` |  |  |
| tax_netamount_before_vat | `GETSUMVALUE($M.getProperty("MaterialItem"), "tax_netamount_before_vat")` |  |  |
| tax_vat_amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "tax_vat_amount")` |  |  |
| tax_netamount_after_vat | `GETSUMVALUE($M.getProperty("MaterialItem"), "tax_netamount_after_vat")` |  |  |
| vat_type | `$MITEM.{"vat_type"}` |  |  |
| adjust_amount | `$MITEM.{"adjust_amount"}` |  |  |
| businesspartner_name | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_name"}:$MITEM.{"vat_businesspartnerName"}` |  |  |
| businesspartner_taxid | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_taxid"}:($F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("taxid"))` |  |  |
| customer_vatbranch | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_vatbranch"}:($F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("branchno"))` |  |  |
| businesspartner_address | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_address"}:($F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("address"))` |  |  |
| businesspartner_city | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_city"}:($F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("city"))` |  |  |
| businesspartner_zipcode | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_zipcode"}:($F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("zipcode"))` |  |  |
| businesspartner_country | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_country"}:($F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("country"))` |  |  |
| businesspartner_tel | `$MITEM.{"vat_businesspartnerCode"}.equals("000")?$MITEM.{"vat_businesspartner_tel"}:($F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("phone"))` |  |  |
| is_source | `QUERYDATA("select b.txno from arar a left join saleordersaleorder b on b.txno=a.FLOW_REFDOCNO where b.MOVEMENTTYPECODE='SO-10' and a.txno='"+$MITEM.{"flow_refdocno"}+"' ","").size()!=0?"api_reserve":""` |  |  |
| exchange_rate | `($M.getDouble("exchange_rate")==null \|\| $M.getDouble("exchange_rate")==0) ?1:$M.getDouble("exchange_rate")` |  |  |
| outletCode | `$MITEM.{"outletCode"}==null?"":$MITEM.{"outletCode"}` |  |  |
| branchCode | `$M.{"branchCode"}==null?"":$M.{"branchCode"}` |  |  |
| movementtypeCode | `$MITEM.{"movementtypeCode"}==null?(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})):(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $MITEM.{"movementtypeCode"}))` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| currencyCode | `$M.getString("currencyCode")==null?$VG.getProperty("STANDARD_CURRENCY"):$M.getString("currencyCode")` |  |  |
| vat_branchCode | `QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("code"):"00000"` |  |  |
| vat_branchName | `QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("name"):$VC.getString("VAT_BRANCH")` |  |  |
| taxinvoice_vendorCode | `$VC.getString("COMPANY_CODE")` |  |  |
| taxinvoice_customerCode | `$MITEM.{"vat_businesspartnerCode"}` |  |  |
| document_categoryCode | `$MITEM.{"movementtypeCode"}==null?("DT-"+red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})):("DT-"+red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $MITEM.{"movementtypeCode"}))` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$MITEM.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `($ITEM.{"quantity"}==0 \|\| $ITEM.{"quantity"}==null)?1:$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}==null?0:$ITEM.{"discount_amount"}` |  |  |
| extra_discount_amount | `$ITEM.{"extra_discount_amount"}==null?0:$ITEM.{"extra_discount_amount"}` |  |  |
| prevoius_discount_amount | `$ITEM.{"prevoius_discount_amount"}==null?0:$ITEM.{"prevoius_discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$VG.getString("GEN_FI_STX_getRow0").equals("Y")?($ITEM.{"vat_amount"}):($ITEM.{"vat_amount"}==0?null:$ITEM.{"vat_amount"})` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| pay_amount | `$ITEM.{"pay_amount"}` |  |  |
| pay_status |  | `0` |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status |  | `1` |  |
| dn_amount |  | `0` |  |
| billing_amount |  | `0` |  |
| billing_status |  | `1` |  |
| tax_netamount_before_vat | `!($VG.getString("GEN_FI_RV_ManualFIFO_Payamount").equals("System"))?($ITEM.{"tax_netamount_before_vat"}):((red.kernel.util.MyMath.round($ITEM.{"netamount_after_vat"},2)==red.kernel.util.MyMath.round($ITEM.{"pay_amount"},2))?($ITEM.{"netamount_before_vat"}):($ITEM.{"tax_netamount_before_vat"}))` |  |  |
| tax_vat_amount | `!($VG.getString("GEN_FI_RV_ManualFIFO_Payamount").equals("System"))?($ITEM.{"tax_vat_amount"}):((red.kernel.util.MyMath.round($ITEM.{"netamount_after_vat"},2)==red.kernel.util.MyMath.round($ITEM.{"pay_amount"},2))?($ITEM.{"vat_amount"}):($ITEM.{"tax_vat_amount"}))` |  |  |
| tax_netamount_after_vat | `!($VG.getString("GEN_FI_RV_ManualFIFO_Payamount").equals("System"))?($ITEM.{"tax_netamount_after_vat"}):((red.kernel.util.MyMath.round($ITEM.{"netamount_after_vat"},2)==red.kernel.util.MyMath.round($ITEM.{"pay_amount"},2))?($ITEM.{"netamount_after_vat"}):($ITEM.{"tax_netamount_after_vat"}))` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| vat_rate | `red.kernel.util.MyMath.round($ITEM.getDouble("vat_rate"),2)` |  |  |
| undo_amount |  | `0` |  |
| undo_status |  | `1` |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| vat_base | `$M.getInt("vat_type")==1?(!($VG.getString("GEN_FI_RV_ManualFIFO_Payamount").equals("System"))?($ITEM.{"tax_netamount_after_vat"}):((red.kernel.util.MyMath.round($ITEM.{"netamount_after_vat"},2)==red.kernel.util.MyMath.round($ITEM.{"pay_amount"},2))?($ITEM.{"netamount_after_vat"}):($ITEM.{"tax_netamount_after_vat"}))):(!($VG.getString("GEN_FI_RV_ManualFIFO_Payamount").equals("System"))?($ITEM.{"tax_netamount_before_vat"}):((red.kernel.util.MyMath.round($ITEM.{"netamount_after_vat"},2)==red.kernel.util.MyMath.round($ITEM.{"pay_amount"},2))?($ITEM.{"netamount_before_vat"}):($ITEM.{"tax_netamount_before_vat"})))` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}==null?($F.{"MaterialFacade","code="+$ITEM.{"materialCode"}}==null?"":$F.{"MaterialFacade","code="+$ITEM.{"materialCode"}}.getString("baseunitCode")):$ITEM.{"order_unitCode"}` |  |  |
| itemcategoryCode | `"IC_001"` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `BusinesspartnerFacade`: `code`, `"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("taxid"`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("branchno"`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("address"`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("city"`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("zipcode"`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("country"`, `code`, `"BusinesspartnerFacade","code="+$MITEM.{"vat_businesspartnerCode"}}.getProperty("phone"`
- `MaterialFacade`: `code`, `"MaterialFacade","code="+$ITEM.{"materialCode"}}.getString("baseunitCode"`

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
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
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
