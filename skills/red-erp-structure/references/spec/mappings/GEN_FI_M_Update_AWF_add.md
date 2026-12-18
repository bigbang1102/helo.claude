# mapping GEN_FI_M_Update_AWF_add

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_M_Update_AWF_add.xml`

- จาก `-` → `Witholdingtaxform`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Witholdingtaxform`

- **ตารางลูก `WitholdingTaxItem`** ← แถวต้นทาง = `$M.{"WitholdingTaxItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| witholdingtax_book_no | `$ITEM.{"witholdingtax_book_no"}` |  |  |
| witholdingtax_date | `$ITEM.{"witholdingtax_date"}` |  |  |
| witholdingtax_rate | `$ITEM.{"witholdingtax_rate"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| witholdingtax_amount | `$ITEM.{"witholdingtax_amount"}` |  |  |
| remark | `$ITEM.{"remark"}` |  |  |
| flow_refdoctype | `$ITEM.{"parent_refdoctype"}` |  |  |
| flow_refdocno | `$ITEM.{"parent_refdocno"}` |  |  |
| parent_refdoctype |  | `PV` |  |
| parent_refdocno | `QUERYDATA("select flow_refdocno from taxtxtaxtx where TXNO='"+$ITEM.{"parent_refdocno"}+"'","").size()>0?((Model)QUERYDATA("select flow_refdocno from taxtxtaxtx where TXNO='"+$ITEM.{"parent_refdocno"}+"'","").get(0)).getString("flow_refdocno"):""` |  |  |
| witholdingtax_vendorCode | `$ITEM.{"witholdingtax_vendorCode"}` |  |  |
| witholdingtax_vendorName | `$ITEM.{"witholdingtax_vendorName"}` |  |  |
| taxtypeCode | `$ITEM.{"taxtypeCode"}` |  |  |
| taxtypeName | `$ITEM.{"taxtypeName"}` |  |  |
| witholdingtaxCode | `$ITEM.{"witholdingtaxCode"}` |  |  |
| witholdingtaxName | `$ITEM.{"witholdingtaxName"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| vat_branchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**WitholdingTaxItem** — refMasterField=WITHOLDINGTAXFORMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_book_no | (ชื่อเดียวกัน) |  | Y |  |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxtypeID | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeCode | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeName | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
