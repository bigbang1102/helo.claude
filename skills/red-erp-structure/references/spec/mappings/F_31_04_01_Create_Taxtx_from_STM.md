# mapping F_31_04_01_Create_Taxtx_from_STM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_31_04_01_Create_Taxtx_from_STM.xml`

- จาก `-` → `Taxtx`
- data-from-expression: `$M.getProperty("PVWitholdingtaxItem")`
- description: create Taxtx By PV

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxtx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"new"` |  |  |
| txType | `"WHT"` |  |  |
| txDate | `$MITEM.getProperty("witholdingtax_date")` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$MITEM.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$MITEM.getString("flow_refdocno")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| witholdingtax_book_no | `$MITEM.getString("witholdingtax_book_no")` |  |  |
| witholdingtax_date | `$MITEM.getDate("witholdingtax_date")` |  |  |
| witholdingtax_condition | `$F.getModel("BusinesspartnerFacade", $MITEM.getString("witholdingtax_vendorCode"))!=null?$F.getModel("BusinesspartnerFacade", $MITEM.getString("witholdingtax_vendorCode")).getString("witholdingtax_condition"):$VG.getString("WITHOLDINGTAX_CONDITION")` |  |  |
| pay_amount | `$MITEM.getDouble("pay_amount")` |  |  |
| pay_amount_before_vat | `$MITEM.getDouble("pay_amount_before_vat")` |  |  |
| witholdingtax_amount | `$MITEM.getDouble("witholdingtax_amount")` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| movementtypeCode | `QUERYDATA("select B.code, B.taxform from businesspartnerbusinesspartner A left join businesspartnertypebusinesspartnertype B on A.businesspartnertypeCode=B.code where B.usagestatus='release' and B.removestatus='' and A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").size()>0?((((Model)QUERYDATA("select B.code, B.taxform from businesspartnerbusinesspartner A left join businesspartnertypebusinesspartnertype B on A.businesspartnertypeCode=B.code where B.usagestatus='release' and B.removestatus='' and A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").get(0)).getProperty("taxform")).equals("3")?"WHT-01":"WHT-02"):"WHT-02"` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| vat_branchCode | `"00000"` |  |  |
| witholdingtax_vendorCode | `$M.getString("vat_businesspartnerCode")` |  |  |
| witholdingtax_vendorName | `$M.getString("vat_businesspartnerName")` |  |  |
| document_categoryCode | `QUERYDATA("select B.code, B.taxform from businesspartnerbusinesspartner A left join businesspartnertypebusinesspartnertype B on A.businesspartnertypeCode=B.code where B.usagestatus='release' and B.removestatus='' and A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").size()>0?((((Model)QUERYDATA("select B.code, B.taxform from businesspartnerbusinesspartner A left join businesspartnertypebusinesspartnertype B on A.businesspartnertypeCode=B.code where B.usagestatus='release' and B.removestatus='' and A.code='"+$MITEM.getProperty("witholdingtax_vendorCode")+"'","").get(0)).getProperty("taxform")).equals("3")?"DT-WHT-01":"DT-WHT-02"):"DT-WHT-02"` |  |  |

- **ตารางลูก `WitholdingTaxItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| pay_amount | `$MITEM.getDouble("pay_amount")` |  |  |
| pay_amount_before_vat | `$MITEM.getDouble("pay_amount_before_vat")` |  |  |
| witholdingtax_rate | `$MITEM.getDouble("witholdingtax_rate")` |  |  |
| witholdingtax_amount | `$MITEM.getDouble("witholdingtax_amount")` |  |  |
| taxtypeCode | `$MITEM.getProperty("taxtypeCode")` |  |  |
| witholdingtaxCode | `$MITEM.getProperty("witholdingtaxCode")` |  |  |
| witholdingtaxName | `$MITEM.getProperty("witholdingtaxName")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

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
