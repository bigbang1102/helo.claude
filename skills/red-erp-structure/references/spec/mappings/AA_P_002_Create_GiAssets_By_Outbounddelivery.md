# mapping AA_P_002_Create_GiAssets_By_Outbounddelivery

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_002_Create_GiAssets_By_Outbounddelivery.xml`

- จาก `-` → `Giassets`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Giassets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status |  | `new` |  |
| txType |  | `ASS` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getString("refDocNo")` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| businesspartner_name | `$M.{"businesspartner_name"}!=null?$M.{"businesspartner_name"}:""` |  |  |
| businesspartner_taxid | `$M.{"businesspartner_taxid"}!=null?$M.{"businesspartner_taxid"}:""` |  |  |
| businesspartner_address | `$M.{"businesspartner_address"}!=null?$M.{"businesspartner_address"}:""` |  |  |
| businesspartner_city | `$M.{"businesspartner_city"}!=null?$M.{"businesspartner_city"}:""` |  |  |
| businesspartner_zipcode | `$M.{"businesspartner_zipcode"}!=null?$M.{"businesspartner_zipcode"}:""` |  |  |
| businesspartner_country | `$M.{"businesspartner_country"}!=null?$M.{"businesspartner_country"}:""` |  |  |
| businesspartner_tel | `$M.{"businesspartner_tel"}!=null?$M.{"businesspartner_tel"}:""` |  |  |
| contact_addressbook_name | `$M.{"contact_addressbook_name"}!=null?$M.{"contact_addressbook_name"}:""` |  |  |
| contact_addressbook_tel | `$M.{"contact_addressbook_tel"}!=null?$M.{"contact_addressbook_tel"}:""` |  |  |
| contact_address | `$M.{"contact_address"}!=null?$M.{"contact_address"}:""` |  |  |
| contract_city | `$M.{"contact_city"}!=null?$M.{"contact_city"}:""` |  |  |
| contract_zipcode | `$M.{"contact_zipcode"}!=null?$M.{"contact_zipcode"}:""` |  |  |
| contract_country | `$M.{"contact_country"}!=null?$M.{"contact_country"}:""` |  |  |
| vat_businesspartner_name | `$M.{"vat_businesspartner_name"}!=null?$M.{"vat_businesspartner_name"}:""` |  |  |
| vat_businesspartner_taxid | `$M.{"vat_businesspartner_taxid"}!=null?$M.{"vat_businesspartner_taxid"}:""` |  |  |
| vat_businesspartner_address | `$M.{"vat_businesspartner_address"}!=null?$M.{"vat_businesspartner_address"}:""` |  |  |
| vat_businesspartner_city | `$M.{"vat_businesspartner_city"}!=null?$M.{"vat_businesspartner_city"}:""` |  |  |
| vat_businesspartner_zipcode | `$M.{"vat_businesspartner_zipcode"}!=null?$M.{"vat_businesspartner_zipcode"}:""` |  |  |
| vat_businesspartner_country | `$M.{"vat_businesspartner_country"}!=null?$M.{"vat_businesspartner_country"}:""` |  |  |
| vat_businesspartner_tel | `$M.{"vat_businesspartner_tel"}!=null?$M.{"vat_businesspartner_tel"}:""` |  |  |
| vat_type | `$M.getInt("vat_type")` |  |  |
| amount | `$M.getDouble("amount")` |  |  |
| netamount_before_vat | `$M.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `$M.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$M.getDouble("netamount_after_vat")` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| branchName | `$M.getString("branchName")` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "ASS" , $M.{"movementtypeCode"})` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| currencyCode | `$M.getString("currencyCode")` |  |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")` |  |  |
| vat_businesspartnerCode | `$M.getString("vat_businesspartnerCode")` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.getString("txType"), "", "ASS" , $M.getString("document_categoryCode"))` |  |  |
| departmentCode | `$M.getString("departmentCode")==null?"":$M.getString("departmentCode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** ← แถวต้นทาง = `$M.{"AssetItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| discount_value | `$ITEM.{"discount_value"}==null?"":$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| extra_discount_amount | `$ITEM.{"extra_discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}==null?"":$ITEM.{"vat_value"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| status |  | `1` |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| assetsCode | `$ITEM.{"assetsCode"}` |  |  |
| storagelocationCode | `$ITEM.{"storagelocationCode"}==null?"":$ITEM.{"storagelocationCode"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}==null?"":$ITEM.{"itemcategoryCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| coscenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| coscenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| coscenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**AssetItem** — refMasterField=GIASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**AttachItem** — refMasterField=GIASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
