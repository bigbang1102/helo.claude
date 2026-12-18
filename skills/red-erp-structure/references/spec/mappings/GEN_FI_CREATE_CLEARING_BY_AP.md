# mapping GEN_FI_CREATE_CLEARING_BY_AP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_CREATE_CLEARING_BY_AP.xml`

- จาก `-` → `Clearing`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Clearing`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `CAP` |  |
| refDocDate | `$M.{"txDate"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| ap_clearing_amount | `GETSUMVALUE($M.getProperty("MaterialItem"), "netamount_after_vat")-GETSUMVALUE($M.getProperty("MaterialItem"), "pay_amount")` |  |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "CAP" , $M.{"movementtypeCode"})` |  |  |
| movementtypeName | `$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "CAP" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "CAP" , $M.{"movementtypeCode"})}.getProperty("name")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| vat_businesspartnerCode | `$M.{"vat_businesspartnerCode"}` |  |  |
| document_categoryCode | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "CAP" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "CAP" , $M.{"document_categoryCode"})}.getProperty("code")` |  |  |
| document_categoryName | `$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "CAP" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "CAP" , $M.{"document_categoryCode"})}.getProperty("name")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `APItem`** ← แถวต้นทาง = `$M.getProperty("MaterialItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `($ITEM.getDouble("netamount_after_vat")-$ITEM.getDouble("pay_amount"))!=0?$M.{"txType"}:null` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailorderno"}` |  |  |
| ap_netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| ap_pay_amount | `$ITEM.{"pay_amount"}` |  |  |
| ap_unpaid_amount | `$ITEM.getDouble("netamount_after_vat")-$ITEM.getDouble("pay_amount")` |  |  |
| ap_clearing_amount | `$ITEM.getDouble("netamount_after_vat")-$ITEM.getDouble("pay_amount")` |  |  |
| materialCode | `$ITEM.{"materialcode"}` |  |  |
| itemcategoryCode | `"IC_026"` |  |  |

- **ตารางลูก `ARItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PurchaseTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SalesTaxInvoiceItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `MovementtypeFacade`: `"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "CAP" , $M.{"movementtypeCode"})}.getProperty("name`
- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`
- `DocumentcategoryFacade`: `"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "CAP" , $M.{"document_categoryCode"})}.getProperty("code`, `"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "CAP" , $M.{"document_categoryCode"})}.getProperty("name`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**ARItem** — refMasterField=CLEARINGID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**APItem** — refMasterField=CLEARINGID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**SalesTaxInvoiceItem** — refMasterField=CLEARINGID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PurchaseTaxInvoiceItem** — refMasterField=CLEARINGID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**AttachItem** — refMasterField=CLEARINGID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
