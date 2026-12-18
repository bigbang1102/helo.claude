# mapping F_31_02_08_Create_PTX_From_STM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_31_02_08_Create_PTX_From_STM.xml`

- จาก `-` → `Purchasetaxinvoice`
- data-from-expression: `red.plugin.core.CoreFunction.getPTXModels($M, "APInvoiceItem" , "APItem")`
- description: create PTX By PV

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Purchasetaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"PTX"` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| vat_businesspartner_name | `$MITEM.{"taxinvoice_vendorName"}!=null?$MITEM.{"taxinvoice_vendorName"}:""` |  |  |
| vat_businesspartner_taxid | `$M.{"vat_businesspartner_taxid"}!=null?$M.{"vat_businesspartner_taxid"}:""` |  |  |
| vat_branch | `$MITEM.{"taxinvoice_vendor_vatbranch"}!=null?$MITEM.{"taxinvoice_vendor_vatbranch"}:""` |  |  |
| vat_businesspartner_address | `QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").size()!=0?((Model)QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").get(0)).getString("address"):""` |  |  |
| vat_businesspartner_city | `QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").size()!=0?((Model)QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").get(0)).getString("city"):""` |  |  |
| vat_businesspartner_zipcode | `QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").size()!=0?((Model)QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").get(0)).getString("zipcode"):""` |  |  |
| vat_businesspartner_country | `QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").size()!=0?((Model)QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").get(0)).getString("country"):""` |  |  |
| vat_businesspartner_tel | `QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").size()!=0?((Model)QUERYDATA("SELECT a.taxid, ifnull(b.address,a.address) as address, ifnull(b.city,a.city) as city, ifnull(b.zipcode,a.zipcode) as zipcode, ifnull(b.country,a.country) as country, ifnull(b.phone,a.phone) as tel from businesspartnerbusinesspartner a left join businesspartnerbusinesspartnerbusinessplaceitem b on a.id=b.businesspartnerid and b.vatbranch_code='"+$MITEM.{"taxinvoice_vendor_vatbranch"}+"' where a.code='"+$MITEM.getString("taxinvoice_vendorCode")+"' " +TO_M_FILTER("a"),"").get(0)).getString("tel"):""` |  |  |
| taxinvoice_txdate | `$MITEM.{"taxinvoice_txdate"}` |  |  |
| taxinvoice_txno | `$MITEM.{"taxinvoice_txno"}` |  |  |
| tax_netamount_before_vat | `$MITEM.{"netamount_before_vat"}` |  |  |
| tax_vat_amount | `$MITEM.{"vat_amount"}` |  |  |
| tax_netamount_after_vat | `$MITEM.{"netamount_after_vat"}` |  |  |
| vat_type | `$M.{"vat_type"}` |  |  |
| claim_vat | `$MITEM.{"vat_amount"}` |  |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PTX" , $M.{"movementtypeCode"})` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| taxinvoice_customer_vatbranchCode | `QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").size()!=0?((Model)QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code='"+$M.getProperty("branchCode")+"' " +TO_M_FILTER("a,b"),"").get(0)).getString("code"):"00000"` |  |  |
| taxinvoice_vendorCode | `$MITEM.{"taxinvoice_vendorCode"}` |  |  |
| taxinvoice_customerCode | `$VC.getString("COMPANY_CODE")` |  |  |
| document_categoryCode | `"DT-"+red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PTX" , $M.{"movementtypeCode"})` |  |  |

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$MITEM.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}!=null?$ITEM.{"quantity"}:1` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}!=null?$ITEM.{"price_per_unit"}:($M.{"vat_type"}==2?$ITEM.{"netamount_before_vat"}:$ITEM.{"netamount_after_vat"})` |  |  |
| amount | `$ITEM.{"netamount_after_vat"}-$ITEM.{"vat_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| pay_amount | `$ITEM.{"used_amount"}+$ITEM.{"used_vat"}` |  |  |
| pay_status |  | `1` |  |
| settlement_status |  | `1` |  |
| cn_status |  | `1` |  |
| tax_netamount_before_vat | `$ITEM.{"used_amount"}` |  |  |
| tax_vat_amount | `$ITEM.{"used_vat"}` |  |  |
| tax_netamount_after_vat | `$ITEM.{"used_amount"}+$ITEM.{"used_vat"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailorderno"}` |  |  |
| vat_rate | `$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}==null?"":$ITEM.{"order_unitCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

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

**MaterialItem** — refMasterField=PURCHASETAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
