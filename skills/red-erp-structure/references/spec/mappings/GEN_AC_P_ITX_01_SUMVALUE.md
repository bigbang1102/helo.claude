# mapping GEN_AC_P_ITX_01_SUMVALUE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_ITX_01_SUMVALUE.xml`

- จาก `-` → `Inputtax`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Inputtax`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "netamount_before_vat")` |  |  |
| vat_amount | `GETSUMVALUE($M.getProperty("InputtaxItem"), "vat_amount")` |  |  |
| claim_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "claim_vat")` |  |  |
| unclaim_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "unclaim_vat")` |  |  |
| prohibit_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "prohibit_vat")` |  |  |

- **ตารางลูก `InputtaxItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-04")) \|\| ((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-06")) ?($DESTITEM.{"netamount_before_vat"}*(-1)):($DESTITEM.{"netamount_before_vat"})` |  |  |
| vat_amount | `$DESTITEM.getDouble("vat_amount")>0?(((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-04")) \|\| ((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-06")) ?($DESTITEM.{"vat_amount"}*(-1)):($DESTITEM.{"vat_amount"})):($DESTITEM.getDouble("vat_amount"))` |  |  |
| claim_vat | `$DESTITEM.getDouble("claim_vat")>0?(((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-04")) \|\| ((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-06")) ?($DESTITEM.{"claim_vat"}*(-1)):($DESTITEM.{"claim_vat"})):($DESTITEM.getDouble("claim_vat"))` |  |  |
| unclaim_vat | `$DESTITEM.getDouble("unclaim_vat")>0?(((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-04")) \|\| ((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-06")) ?($DESTITEM.{"unclaim_vat"}*(-1)):($DESTITEM.{"unclaim_vat"})):($DESTITEM.getDouble("unclaim_vat"))` |  |  |
| prohibit_vat | `$DESTITEM.getDouble("prohibit_vat")>0?(((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-04")) \|\| ((((Model)QUERYDATA("select movementtypeCode as mov from purchasetaxinvoicepurchasetaxinvoice where txno='"+$DESTITEM.getProperty("flow_refdocno")+"'","").get(0)).getProperty("mov")).equals("PTX-06")) ?($DESTITEM.{"prohibit_vat"}*(-1)):($DESTITEM.{"prohibit_vat"})):($DESTITEM.getDouble("prohibit_vat"))` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vat_year | (ชื่อเดียวกัน) |  | Y |  |
| vat_month | (ชื่อเดียวกัน) |  | Y |  |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_branchID | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**InputtaxItem** — refMasterField=INPUTTAXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
