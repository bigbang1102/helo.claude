# mapping GEN_FI_Create_ITX_BY_PTX_new_nextMonth

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_Create_ITX_BY_PTX_new_nextMonth.xml`

- จาก `-` → `Inputtax`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Inputtax`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `ITX` |  |
| txDate | `((Model)QUERYDATA("SELECT DATE_FORMAT(CURDATE() + INTERVAL 1 MONTH,'%Y-%m-01') AS 'NEXT_MONTH' ","").get(0)).getDate("NEXT_MONTH")!=null?(((Model)QUERYDATA("SELECT DATE_FORMAT(CURDATE() + INTERVAL 1 MONTH,'%Y-%m-01') AS 'NEXT_MONTH' ","").get(0)).getDate("NEXT_MONTH")):$M.{"txDate"}` |  |  |
| refDocDate | `$M.{"txDate"}` |  |  |
| vat_year | `(($M.{"createtime"}.getMonth())+1)==12?((($M.{"createtime"}.getYear())+1900)+1):(($M.{"createtime"}.getYear())+1900)` |  |  |
| vat_month | `(($M.{"createtime"}.getMonth())+1)==12?(1):(($M.{"createtime"}.getMonth())+2)` |  |  |
| netamount_before_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"tax_netamount_before_vat"}*(-1)):($M.{"tax_netamount_before_vat"})` |  |  |
| vat_amount | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"tax_vat_amount"}*(-1)):($M.{"tax_vat_amount"})` |  |  |
| claim_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"claim_vat"}*(-1)):($M.{"claim_vat"})` |  |  |
| unclaim_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"unclaim_vat"}*(-1)):($M.{"unclaim_vat"})` |  |  |
| prohibit_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"prohibit_vat"}*(-1)):($M.{"prohibit_vat"})` |  |  |
| movementtypeCode |  | `ITX-01` |  |
| vat_branchCode | `$M.{"taxinvoice_customer_vatbranchCode"}` |  |  |
| vat_branchName | `$M.{"taxinvoice_customer_vatbranchName"}` |  |  |

- **ตารางลูก `InputtaxItem`** 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| taxinvoice_txdate | `$M.{"taxinvoice_txdate"}` |  |  |
| taxinvoice_txno | `$M.{"taxinvoice_txno"}` |  |  |
| netamount_before_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"tax_netamount_before_vat"}*(-1)):($M.{"tax_netamount_before_vat"})` |  |  |
| vat_amount | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"tax_vat_amount"}*(-1)):($M.{"tax_vat_amount"})` |  |  |
| remark | `$M.{"remark"}+" ("+$M.{"document_categoryName"}+")"` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| claim_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"claim_vat"}*(-1)):($M.{"claim_vat"})` |  |  |
| unclaim_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"unclaim_vat"}*(-1)):($M.{"unclaim_vat"})` |  |  |
| prohibit_vat | `($M.{"movementtypeCode"}.equals("PTX-04") \|\| $M.{"movementtypeCode"}.equals("PTX-06"))?($M.{"prohibit_vat"}*(-1)):($M.{"prohibit_vat"})` |  |  |
| vendor_taxid | `$M.{"vat_businesspartner_taxid"}` |  |  |
| vat_branch | `$M.{"vat_branch"}` |  |  |
| vendorCode | `$M.{"taxinvoice_vendorCode"}` |  |  |
| vendorName | `$M.{"taxinvoice_vendorName"}` |  |  |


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
