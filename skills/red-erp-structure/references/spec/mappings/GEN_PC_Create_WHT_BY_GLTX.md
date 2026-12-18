# mapping GEN_PC_Create_WHT_BY_GLTX

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PC_Create_WHT_BY_GLTX.xml`

- จาก `-` → `Taxtx`
- data-from-expression: `$M.getProperty("WitholdingTaxItem").groupBy("witholdingtax_book_no,witholdingtax_no")`
- description: create Taxtx By PV

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxtx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"new"` |  |  |
| txType | `"WHT"` |  |  |
| txDate | `$MITEM.getProperty("witholdingtax_date")` |  |  |
| refDocNo | `$M.getProperty("refDocNo")` |  |  |
| refDocDate | `$M.getProperty("refDocDate")` |  |  |
| remark | `$M.getProperty("remark")` |  |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| init_type |  | `Y` |  |
| witholdingtax_book_no | `$MITEM.getProperty("witholdingtax_book_no")+"-"+$MITEM.getProperty("witholdingtax_no")` |  |  |
| witholdingtax_date | `$MITEM.getProperty("witholdingtax_date")` |  |  |
| taxform | `QUERYDATA("select B.taxform from businesspartnerbusinesspartner A inner join businesspartnertypebusinesspartnertype B on A.businesspartnertypeid=B.id where A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").size()>0?((((Model)QUERYDATA("select B.taxform from businesspartnerbusinesspartner A inner join businesspartnertypebusinesspartnertype B on A.businesspartnertypeid=B.id where A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").get(0)).getProperty("taxform")).equals("3")?"3":((((Model)QUERYDATA("select B.taxform from businesspartnerbusinesspartner A inner join businesspartnertypebusinesspartnertype B on A.businesspartnertypeid=B.id where A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").get(0)).getProperty("taxform")).equals("53")?"53":((((Model)QUERYDATA("select B.taxform from businesspartnerbusinesspartner A inner join businesspartnertypebusinesspartnertype B on A.businesspartnertypeid=B.id where A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").get(0)).getProperty("taxform")).equals("2")?"2":((((Model)QUERYDATA("select B.taxform from businesspartnerbusinesspartner A inner join businesspartnertypebusinesspartnertype B on A.businesspartnertypeid=B.id where A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").get(0)).getProperty("taxform")).equals("54")?"54":((((Model)QUERYDATA("select B.taxform from businesspartnerbusinesspartner A inner join businesspartnertypebusinesspartnertype B on A.businesspartnertypeid=B.id where A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").get(0)).getProperty("taxform")).equals("36")?"36":("3")))))):"3"` |  |  |
| witholdingtax_condition | `$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("witholdingtax_condition"):$VG.getProperty("WITHOLDINGTAX_CONDITION")` |  |  |
| pay_amount | `red.kernel.util.MyMath.round($MITEM.getDouble("pay_amount"),2)` |  |  |
| pay_amount_before_vat | `red.kernel.util.MyMath.round($MITEM.getDouble("pay_amount_before_vat"),2)` |  |  |
| witholdingtax_amount | `red.kernel.util.MyMath.round($MITEM.getDouble("witholdingtax_amount"),2)` |  |  |
| vendor_name | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?$MITEM.getProperty("business_name"):$MITEM.getProperty("witholdingtax_vendorName")` |  |  |
| vendor_taxid | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?$MITEM.getProperty("taxid"):($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("taxid"):"")` |  |  |
| vendor_vatbranch | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?"":($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("branchno").equals("")?"000":($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("branchno"))):"")` |  |  |
| vat_businesspartner_address | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?$MITEM.getProperty("address"):($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("address"):"")` |  |  |
| vat_businesspartner_city | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?"":($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("city"):"")` |  |  |
| vat_businesspartner_zipcode | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?"":($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("zipcode"):"")` |  |  |
| vat_businesspartner_country | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?"":($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("country"):"")` |  |  |
| vat_businesspartner_tel | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?"":($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("phone"):"")` |  |  |
| is_vat | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?"N":($F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getProperty("witholdingtax_vendorCode")).getProperty("is_vatregistration"):"N")` |  |  |
| movementtypeCode | `$MITEM.getProperty("taxform").equals("3")?"WHT-01":($MITEM.getProperty("taxform").equals("53")?"WHT-02":($MITEM.getProperty("taxform").equals("2")?"WHT-03":($MITEM.getProperty("taxform").equals("54")?"WHT-04":($MITEM.getProperty("taxform").equals("36")?"WHT-05":"WHT-01"))))` |  |  |
| vat_branchCode | `$MITEM.getProperty("customer_vatbranchCode")` |  |  |
| vat_branchName | `$MITEM.getProperty("customer_vatbranchName")` |  |  |
| witholdingtax_vendorCode | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?$MITEM.getProperty("business_name"):$MITEM.getProperty("witholdingtax_vendorCode")` |  |  |
| witholdingtax_vendorName | `$MITEM.getProperty("witholdingtax_vendorCode").equals("000")?$MITEM.getProperty("business_name"):$MITEM.getProperty("witholdingtax_vendorName")` |  |  |
| document_categoryCode | `$MITEM.getProperty("taxform").equals("3")?"DT-WHT-01":($MITEM.getProperty("taxform").equals("53")?"DT-WHT-02":($MITEM.getProperty("taxform").equals("2")?"DT-WHT-03":($MITEM.getProperty("taxform").equals("54")?"DT-WHT-04":($MITEM.getProperty("taxform").equals("36")?"DT-WHT-05":"DT-WHT-01"))))` |  |  |

- **ตารางลูก `WitholdingTaxItem`** ← แถวต้นทาง = `((Models)$M.getProperty("WitholdingTaxItem").getModelsByCondition("witholdingtax_book_no="+ $MITEM.getString("witholdingtax_book_no"))).getModelsByCondition("witholdingtax_no="+ $MITEM.getString("witholdingtax_no"))` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| pay_amount | `red.kernel.util.MyMath.round($ITEM.getDouble("pay_amount"),2)` |  |  |
| pay_amount_before_vat | `red.kernel.util.MyMath.round($ITEM.getDouble("pay_amount_before_vat"),2)` |  |  |
| witholdingtax_rate | `$ITEM.getDouble("witholdingtax_rate")` |  |  |
| witholdingtax_amount | `red.kernel.util.MyMath.round($ITEM.getDouble("witholdingtax_amount"),2)` |  |  |
| taxtypeCode | `$ITEM.getProperty("taxtypeCode")` |  |  |
| taxtypeName | `$ITEM.getProperty("taxtypeName")` |  |  |
| witholdingtaxCode | `$ITEM.getProperty("witholdingtaxCode")` |  |  |
| witholdingtaxName | `$ITEM.getProperty("witholdingtaxName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_book_no | (ชื่อเดียวกัน) |  | Y |  |
| witholdingtax_date | (ชื่อเดียวกัน) |  | Y |  |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_branchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**WitholdingTaxItem** — refMasterField=TAXTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxtypeID | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeCode | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeName | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| witholdingtaxID | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
