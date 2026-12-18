# mapping GEN_MM_INITIAL_TAXTX

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MM_INITIAL_TAXTX.xml`

- จาก `-` → `Taxtx`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxtx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_book_no | (ชื่อเดียวกัน) |  | Y |  |
| witholdingtax_date | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_branchID | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |

**WitholdingTaxItem** — refMasterField=TAXTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxtypeID | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeCode | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeName | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| witholdingtaxID | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
