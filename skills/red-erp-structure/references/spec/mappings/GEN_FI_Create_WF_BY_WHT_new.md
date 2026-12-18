# mapping GEN_FI_Create_WF_BY_WHT_new

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_Create_WF_BY_WHT_new.xml`

- จาก `-` → `Witholdingtaxform`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Witholdingtaxform`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `WF` |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocDate | `$M.{"txDate"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| user_owner | `$M.{"user_owner "}!=null?$M.{"user_owner "}:""` |  |  |
| init_type |  | `Y` |  |
| netamount_before_vat | `$M.{"pay_amount_before_vat"}` |  |  |
| taxform | `$M.getString("movementtypeCode").equals("WHT-01")?"3":($M.getString("movementtypeCode").equals("WHT-02")?"53":($M.getString("movementtypeCode").equals("WHT-03")?"2":($M.getString("movementtypeCode").equals("WHT-04")?"54":"36")))` |  |  |
| witholdingtax_amount | `$M.{"witholdingtax_amount"}` |  |  |
| vat_year | `($M.{"txDate"}.getYear())+1900` |  |  |
| vat_month | `($M.{"txDate"}.getMonth())+1` |  |  |
| submittype | `QUERYDATA("SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year='"+(($M.{"txDate"}.getYear())+1900)+"' and vat_month= '"+(($M.{"txDate"}.getMonth())+1)+"' and vat_branchcode= '"+$M.{"vat_branchCode"}+"' and taxform= '"+($M.getString("movementtypeCode").equals("WHT-01")?"3":"53")+"' and status in ('success','active') order by txNo","").size()>0?"ยื่นเพิ่มเติม":"ยื่นปกติ"` |  |  |
| submitcount | `QUERYDATA("SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year='"+(($M.{"txDate"}.getYear())+1900)+"' and vat_month= '"+(($M.{"txDate"}.getMonth())+1)+"' and vat_branchcode= '"+$M.{"vat_branchCode"}+"' and taxform= '"+($M.getString("movementtypeCode").equals("WHT-01")?"3":"53")+"' and status in ('success','active') order by txNo","").size()>0?QUERYDATA("SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year='"+(($M.{"txDate"}.getYear())+1900)+"' and vat_month= '"+(($M.{"txDate"}.getMonth())+1)+"' and vat_branchcode= '"+$M.{"vat_branchCode"}+"' and taxform= '"+($M.getString("movementtypeCode").equals("WHT-01")?"3":"53")+"' and status in ('success','active') order by txNo","").size():0` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "WF" , $M.{"movementtypeCode"})` |  |  |
| movementtypeName | `$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "WF" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "WF" , $M.{"movementtypeCode"})}.getProperty("name")` |  |  |
| vat_branchCode | `$M.{"vat_branchCode"}` |  |  |
| vat_branchName | `$M.{"vat_branchName"}` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "WF" , $M.{"document_categoryCode"})` |  |  |
| document_categoryName | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "WF" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "WF" , $M.{"document_categoryCode"})}.getProperty("name")` |  |  |

- **ตารางลูก `WitholdingTaxItem`** 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| witholdingtax_book_no | `$M.{"witholdingtax_book_no"}` |  |  |
| witholdingtax_date | `$M.{"witholdingtax_date"}` |  |  |
| witholdingtax_rate | `($M.getDouble("witholdingtax_amount")*100)/$M.getDouble("pay_amount_before_vat")` |  |  |
| netamount_before_vat | `$M.{"pay_amount_before_vat"}` |  |  |
| witholdingtax_amount | `$M.{"witholdingtax_amount"}` |  |  |
| remark | `$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| witholdingtax_vendorCode | `$M.{"witholdingtax_vendorCode"}` |  |  |
| witholdingtax_vendorName | `$M.{"witholdingtax_vendorName"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MovementtypeFacade`: `"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "WF" , $M.{"movementtypeCode"})}.getProperty("name`
- `DocumentcategoryFacade`: `"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "WF" , $M.{"document_categoryCode"})}.getProperty("name`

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
