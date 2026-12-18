# mapping GEN_PC_Create_STX_BY_AR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_Create_STX_BY_AR.xml`

- จาก `-` → `Salestaxinvoice`
- description: create STX By AR

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salestaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"STX"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `($M.{"txType"}.equals("AR5")\|\|$M.{"txType"}.equals("AR6"))?(((Model)QUERYDATA("select group_concat(distinct b.flow_refdocno order by b.flow_refdocno separator ',') as stx from arar a left join ararreferencetaxinvoiceitem b on a.id=b.arid where a.txno='"+$M.getProperty("txNo")+"'","").get(0)).getString("stx")!=null?((Model)QUERYDATA("select group_concat(distinct b.flow_refdocno order by b.flow_refdocno separator ',') as stx from arar a left join ararreferencetaxinvoiceitem b on a.id=b.arid where a.txno='"+$M.getProperty("txNo")+"'","").get(0)).getString("stx"):$M.getString("refDocNo")):$M.getString("refDocNo")` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.getString("refDocNo").indexOf("LD:M00")>=0?(QUERYDATA("select I"+"F(b.REMARK='',(i"+"f(f.materialcode is null , '' , group_concat(f.materialname SEPARATOR ' / '))),(i"+"f(f.materialcode is null , '' , con"+"cat(b.remark, ' / ', group_"+"concat(f.materialname SEPARATOR ' / '))))) as remark from arar a left join outbounddeliveryoutbounddelivery b on b.txno = a.flow_refdocno left join outbounddeliveryoutbounddeliverymaterialitem f on f.outbounddeliveryid = b.id where a.txno ='"+$M.getProperty("txNo")+"' and (f.stocktypecode = 'Non stock (STD_Cost)' or f.material_categorycode in ('A', 'G') ) order by f.material_categorycode","").size()!=0?((Model)QUERYDATA("select I"+"F(b.REMARK='',(i"+"f(f.materialcode is null , '' , group_"+"concat(f.materialname SEPARATOR ' / '))),(i"+"f(f.materialcode is null , '' , concat(b.remark, ' / ', group_concat(f.materialname SEPARATOR ' / '))))) as remark from arar a left join outbounddeliveryoutbounddelivery b on b.txno = a.flow_refdocno left join outbounddeliveryoutbounddeliverymaterialitem f on f.outbounddeliveryid = b.id where a.txno ='"+$M.getProperty("txNo")+"' and (f.stocktypecode = 'Non stock (STD_Cost)' or f.material_categorycode in ('A', 'G') ) order by f.material_categorycode","").get(0)).getString("remark"):$M.getString("remark")):$M.getString("remark")` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| user_owner | `$M.{"user_owner "}!=null?$M.{"user_owner "}:""` |  |  |
| credit_term | `$M.{"credit_term"}` |  |  |
| duedate | `$M.{"duedate"}` |  |  |
| init_type |  | `Y` |  |
| internal_refdoctype | `$M.getString("internal_refdoctype")` |  |  |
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
| taxinvoice_txno | `$M.{"taxinvoice_txno"}==null?"":$M.{"taxinvoice_txno"}` |  |  |
| amount | `$M.{"amount"}` |  |  |
| discount_amount | `$M.{"discount_amount"}` |  |  |
| prevoius_discount_amount | `$M.{"prevoius_discount_amount"}` |  |  |
| extra_discount_value | `$M.{"extra_discount_value"}` |  |  |
| extra_discount_amount | `$M.{"extra_discount_amount"}` |  |  |
| tax_netamount_before_vat | `$M.{"arap_netamount_before_vat"}` |  |  |
| deposit_before_vat | `$M.{"deposit_before_vat"}` |  |  |
| netamount_before_vat | `$M.{"netamount_before_vat"}` |  |  |
| tax_vat_amount | `$M.{"arap_vat"}` |  |  |
| deposit_vat | `$M.{"deposit_vat"}` |  |  |
| vat_amount | `$M.{"vat_amount"}` |  |  |
| tax_netamount_after_vat | `$M.{"arap_netamount_after_vat"}` |  |  |
| deposit_after_vat | `$M.{"deposit_after_vat"}` |  |  |
| netamount_after_vat | `$M.{"netamount_after_vat"}` |  |  |
| pay_amount | `($M.getString("movementtypeCode").equals("AR-13-2") \|\| $M.getString("movementtypeCode").equals("AR-01-2"))?($M.{"netamount_after_vat"}):($M.{"netamount_after_vat"}==0?$M.{"arap_netamount_after_vat"}:0)` |  |  |
| vat_type | `$M.{"vat_type"}` |  |  |
| adjust_amount | `($M.{"positive_adjust"}-$M.{"negative_adjust"}) + ($M.{"positive_adjust_from_exchangerate"}-$M.{"negative_adjust_from_exchangerate"}) + ($M.{"positive_adjust_from_other"}-$M.{"negative_adjust_from_other"})` |  |  |
| businesspartner_name | `$M.getString("vat_businesspartner_name")` |  |  |
| businesspartner_taxid | `$M.getString("vat_businesspartner_taxid")` |  |  |
| customer_vatbranch | `$M.getString("vat_businesspartner_vatbranch")` |  |  |
| businesspartner_address | `$M.getString("vat_businesspartner_address")` |  |  |
| businesspartner_city | `$M.getString("vat_businesspartner_city")` |  |  |
| businesspartner_zipcode | `$M.getString("vat_businesspartner_zipcode")` |  |  |
| businesspartner_country | `$M.getString("vat_businesspartner_country")` |  |  |
| businesspartner_tel | `$M.getString("vat_businesspartner_tel")` |  |  |
| old_before_vat | `($M.{"txType"}.equals("AR5")\|\|$M.{"txType"}.equals("AR6"))?(red.plugin.core.CoreFunction.setCalculateOld_beforeSTXModel($M.{"txNo"},$F)):0` |  |  |
| before_vat | `$M.{"txType"}.equals("AR5")?((red.plugin.core.CoreFunction.setCalculateOld_beforeSTXModel($M.{"txNo"},$F))-($M.{"arap_netamount_before_vat"}-$M.{"deposit_before_vat"})):($M.{"txType"}.equals("AR6")?((red.plugin.core.CoreFunction.setCalculateOld_beforeSTXModel($M.{"txNo"},$F))+($M.{"arap_netamount_before_vat"}-$M.{"deposit_before_vat"})):0)` |  |  |
| vat_base_amount_exclude | `$M.{"vat_base_amount_exclude"}` |  |  |
| vat_base_amount_include | `$M.{"vat_base_amount_include"}` |  |  |
| exchange_rate | `($M.getDouble("exchange_rate")==null \|\| $M.getDouble("exchange_rate")==0) ?1:$M.getDouble("exchange_rate")` |  |  |
| outletCode | `$M.{"outletCode"}==null?"":$M.{"outletCode"}` |  |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})` |  |  |
| movementtypeName | `$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| currencyCode | `$M.getString("currencyCode")==null?$VG.getProperty("STANDARD_CURRENCY"):$M.getString("currencyCode")` |  |  |
| vat_branchCode | `($M.{"outletCode"}==null \|\| $M.getString("outletCode").equals(""))?(QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("code"):"00000"):(QUERYDATA("select if(a.ext_str16='1' and a.businessplacecode<>'',a.businessplacecode,c.code) as businessplacecode from outletoutlet a left join branchbranch b on a.branchid=b.id left join businessplacebusinessplace c on b.businessplaceid=c.id left join outletoutlet d on b.code=d.branchcode and d.ext_str16<>'1' where a.code='"+$M.getProperty("outletCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("select if(a.ext_str16='1' and a.businessplacecode<>'',a.businessplacecode,c.code) as businessplacecode from outletoutlet a left join branchbranch b on a.branchid=b.id left join businessplacebusinessplace c on b.businessplaceid=c.id left join outletoutlet d on b.code=d.branchcode and d.ext_str16<>'1' where a.code='"+$M.getProperty("outletCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("businessplacecode"):"00000")` |  |  |
| taxinvoice_vendorCode | `$VC.getString("COMPANY_CODE")` |  |  |
| taxinvoice_customerCode | `$M.{"vat_businesspartnerCode"}` |  |  |
| storagelocationCode | `$M.{"storagelocationCode"}` |  |  |
| storagelocationtoCode | `$M.{"storagelocationtoCode"}` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})` |  |  |
| document_categoryName | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name")` |  |  |
| posidCode | `$M.{"posidCode"}==null?"":$M.{"posidCode"}` |  |  |
| posidName | `$M.{"posidName"}==null?"":$M.{"posidName"}` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** ← แถวต้นทาง = `(Models)$M.{"DepositItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `$ITEM.{"flow_refdoctype"}==null?null:$ITEM.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$ITEM.{"flow_refdocno"}` |  |  |
| taxinvoice_txno | `$ITEM.{"taxinvoice_txno"}` |  |  |
| taxinvoice_txdate | `$ITEM.{"taxinvoice_txdate"}` |  |  |
| refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| remark | `$ITEM.{"remark"}!=null?$ITEM.{"remark"}:""` |  |  |
| remain_amount | `$ITEM.{"remain_amount"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}==null?"":$ITEM.{"itemcategoryCode"}` |  |  |

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$VG.getString("CREATE_STX_BY_MATERIALITEM").indexOf($M.getString("txType"))>=0?((Models)$M.{"MaterialItem"}):((Models)$M.{"ReferenceItem"})` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}==null?0:$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}==null?0:$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| discount_value | `$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| extra_discount_amount | `$ITEM.{"extra_discount_amount"}` |  |  |
| prevoius_discount_amount | `$ITEM.{"prevoius_discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| pay_amount | `$M.getString("movementtypeCode").equals("AR-13-2")?($ITEM.{"netamount_after_vat"}):($ITEM.{"pay_amount"})` |  |  |
| pay_status | `$M.getString("movementtypeCode").equals("AR-13-2")?(0):(1)` |  |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status | `$M.{"txType"}.equals("AR5")\|\|$M.{"txType"}.equals("AR6")?0:1` |  |  |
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
| price_reference | `$ITEM.{"price_reference"}==null?"":$ITEM.{"price_reference"}` |  |  |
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
| adjust_amount | `$ITEM.{"adjust_amount"}` |  |  |
| netamount_before_adjust | `$ITEM.{"netamount_before_adjust"}` |  |  |
| discount_value_per_unit | `$ITEM.{"discount_value_per_unit"}` |  |  |
| previous_discount_value_per_unit | `$ITEM.{"previous_discount_value_per_unit"}` |  |  |
| total_discount_per_unit | `$ITEM.{"total_discount_per_unit"}` |  |  |
| extra_discount_per_unit | `$ITEM.{"extra_discount_per_unit"}` |  |  |
| netamount_before_extra_discount | `$ITEM.{"netamount_before_extra_discount"}` |  |  |
| adjust_before_vat | `$ITEM.{"adjust_before_vat"}` |  |  |
| adjust_vat | `$ITEM.{"adjust_vat"}` |  |  |
| adjust_after_vat | `$ITEM.{"adjust_after_vat"}` |  |  |
| vat_base | `$ITEM.{"vat_base"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}==null?"":$ITEM.{"order_unitCode"}` |  |  |
| itemcategoryCode |  | `IC_001` |  |
| batchnumberCode | `$ITEM.{"batchnumberCode"}==null?"":$ITEM.{"batchnumberCode"}` |  |  |
| serialnumberCode | `$ITEM.{"serialnumberCode"}==null?"":$ITEM.{"serialnumberCode"}` |  |  |
| materialsubgroupCode | `$ITEM.{"materialsubgroupCode"}==null?"":$ITEM.{"materialsubgroupCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MovementtypeFacade`: `"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name`
- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `DocumentcategoryFacade`: `"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name`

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
