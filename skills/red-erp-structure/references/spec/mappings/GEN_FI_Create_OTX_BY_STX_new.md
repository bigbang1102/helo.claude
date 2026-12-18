# mapping GEN_FI_Create_OTX_BY_STX_new

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_Create_OTX_BY_STX_new.xml`

- จาก `-` → `Outputtax`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Outputtax`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `OTX` |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| user_owner | `$M.{"user_owner "}!=null?$M.{"user_owner "}:""` |  |  |
| init_type |  | `Y` |  |
| vat_year | `($M.{"txDate"}.getYear())+1900` |  |  |
| vat_month | `($M.{"txDate"}.getMonth())+1` |  |  |
| netamount_before_vat | `($M.{"movementtypeCode"}.equals("STX-04") \|\| $M.{"movementtypeCode"}.equals("STX-06"))?($M.{"netamount_before_vat"}*(-1)):($M.{"netamount_before_vat"})` |  |  |
| vat_amount | `($M.{"movementtypeCode"}.equals("STX-04") \|\| $M.{"movementtypeCode"}.equals("STX-06"))?($M.{"vat_amount"}*(-1)):($M.{"vat_amount"})` |  |  |
| movementtypeCode | `"OTX-01"` |  |  |
| movementtypeName | `"ภาษีขาย"` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| vat_branchCode | `$M.{"vat_branchCode"}` |  |  |
| vat_branchName | `$M.{"vat_branchName"}` |  |  |
| document_categoryCode | `"DT-OTX-01"` |  |  |
| document_categoryName | `"ภาษีขาย"` |  |  |
| posidCode | `QUERYDATA("select stx.txno from salestaxinvoicesalestaxinvoice stx left join businessplacebusinessplace vatbranch on stx.VAT_BRANCHCODE=vatbranch.`CODE` left join posterminalposterminal posterm on stx.POSIDCODE=posterm.code where vatbranch.IS_VAT='Y' and posterm.IS_VAT='Y' and stx.txno= '"+$M.getProperty("txNo")+"' " +TO_M_FILTER("vatbranch,posterm"),"").size()==0?(""):($M.{"posidCode"}==null?"":$M.{"posidCode"})` |  |  |
| posidName | `QUERYDATA("select stx.txno from salestaxinvoicesalestaxinvoice stx left join businessplacebusinessplace vatbranch on stx.VAT_BRANCHCODE=vatbranch.`CODE` left join posterminalposterminal posterm on stx.POSIDCODE=posterm.code where vatbranch.IS_VAT='Y' and posterm.IS_VAT='Y' and stx.txno= '"+$M.getProperty("txNo")+"' " +TO_M_FILTER("vatbranch,posterm"),"").size()==0?(""):($M.{"posidName"}==null?"":$M.{"posidName"})` |  |  |

- **ตารางลูก `OutputTaxItem`** 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| taxinvoice_txdate | `$M.{"taxinvoice_txdate"}` |  |  |
| taxinvoice_txno | `$M.{"taxinvoice_txno"}` |  |  |
| netamount_before_vat | `($M.{"movementtypeCode"}.equals("STX-04") \|\| $M.{"movementtypeCode"}.equals("STX-06"))?($M.{"netamount_before_vat"}*(-1)):($M.{"netamount_before_vat"})` |  |  |
| vat_amount | `($M.{"movementtypeCode"}.equals("STX-04") \|\| $M.{"movementtypeCode"}.equals("STX-06"))?($M.{"vat_amount"}*(-1)):($M.{"vat_amount"})` |  |  |
| remark | `$M.{"remark"}+" ("+$M.{"document_categoryName"}+")"` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| customer_taxid | `$M.{"businesspartner_taxid"}` |  |  |
| vat_branch | `$M.{"customer_vatbranch"}` |  |  |
| customerCode | `$M.{"taxinvoice_customerCode"}` |  |  |
| flow_movementtypeCode | `$M.{"movementtypeCode"}` |  |  |
| flow_movementtypeName | `$M.{"movementtypeName"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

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
| posidID | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidCode | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidName | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |

**OutputTaxItem** — refMasterField=OUTPUTTAXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| flow_movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
