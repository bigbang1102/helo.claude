# mapping QPO_P_002_Initial_QPO_FROM_QPR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/QPO_P_002_Initial_QPO_FROM_QPR.xml`

- จาก `-` → `Po`
- description: QPO initial from QPR

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Po`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| vat_type | `$M.{"init_type"}.equals("Y")?$M.{"vat_type"}:$VG.getProperty("INPUT_TAX_TYPE")` |  |  |
| exchange_rate | `$M.{"init_type"}.equals("Y")?$M.{"exchange_rate"}:1` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| currencyCode | `$M.{"init_type"}.equals("Y")?$M.{"currencyCode"}:$VG.getString("STANDARD_CURRENCY")` |  |  |
| request_departmentCode | `((Models)$M.getProperty("MaterialItem").groupBy("request_departmentCode")).size()==1?$M.{"request_departmentCode"}:"000"` |  |  |
| request_departmentName | `((Models)$M.getProperty("MaterialItem").groupBy("request_departmentCode")).size()==1?$M.{"request_departmentName"}:"หลายหน่วยงาน"` |  |  |
| businessentityCode | `$M.getString("init_type").equals("Y")?($M.getString("businessentityCode")):$VG.getProperty("businessentity")` |  |  |
| purchasegroupCode | `"PCG001"` |  |  |
| branchCode | `$M.{"init_type"}.equals("Y")?$M.getProperty("branchCode"):$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")` |  |  |
| branchName | `$M.{"init_type"}.equals("Y")?$M.getProperty("branchName"):$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")` |  |  |
| request_personCode | `$M.{"init_type"}.equals("Y")?$M.getProperty("request_personCode"):$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| request_personName | `$M.{"init_type"}.equals("Y")?$M.getProperty("request_personCode"):$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ExpendItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GLAccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DeliveryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `red.plugin.core.CoreFunction.calculateItem((Model)$M)` 
  - กลุ่ม `1` — order-no `1` ; condition `$ITEM.getInt("detailOrderNo")==$DESTITEM.getInt("detailOrderNo")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `$ITEM.{"amount"}` |  |  |
| discount_value | `$ITEM.{"discount_value"}` |  |  |
| extra_discount_amount | `$ITEM.{"extra_discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| prevoius_discount_amount | `$ITEM.{"prevoius_discount_amount"}` |  |  |
| return_status |  | `0` |  |
| discount_value_per_unit | `$ITEM.{"discount_value_per_unit"}` |  |  |
| previous_discount_value_per_unit | `$ITEM.{"previous_discount_value_per_unit"}` |  |  |
| total_discount_per_unit | `$ITEM.{"total_discount_per_unit"}` |  |  |
| extra_discount_per_unit | `$ITEM.{"extra_discount_per_unit"}` |  |  |
| netamount_before_extra_discount | `$ITEM.{"netamount_before_extra_discount"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| collection_type | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_address | (ชื่อเดียวกัน) |  | Y |  |
| netamount_after_vat | (ชื่อเดียวกัน) |  | Y |  |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| acc_formularID | (ชื่อเดียวกัน) |  |  | reference=accountingformularaccountingformular referenceName=accountingformular |
| acc_formularCode | (ชื่อเดียวกัน) |  |  | reference=accountingformularaccountingformular referenceName=accountingformular |
| acc_formularName | (ชื่อเดียวกัน) |  |  | reference=accountingformularaccountingformular referenceName=accountingformular |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| deliveryplaceID | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| request_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| purchasegroupID | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupCode | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupName | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| request_personID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| request_personCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| request_personName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| present_toID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| present_toCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| present_toName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| marketlistID | (ชื่อเดียวกัน) |  |  | reference=marketlistmarketlist referenceName=marketlist |
| marketlistCode | (ชื่อเดียวกัน) |  |  | reference=marketlistmarketlist referenceName=marketlist |
| marketlistName | (ชื่อเดียวกัน) |  |  | reference=marketlistmarketlist referenceName=marketlist |

**MaterialItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| request_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| stockstatusID | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| material_categoryID | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryCode | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryName | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| request_personID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**SerialNumberItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**DeliveryItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| deliveryplaceID | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**DistributecostcenterItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**GLAccountItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**ExpendItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AttachItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
