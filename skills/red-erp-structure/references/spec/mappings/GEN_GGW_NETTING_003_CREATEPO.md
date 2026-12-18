# mapping GEN_GGW_NETTING_003_CREATEPO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_NETTING_003_CREATEPO.xml`

- จาก `-` → `Po`
- data-from-expression: `red.plugin.core.KYCCorporation.NettingCreatePO($M)`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Po`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"new"` |  |  |
| txType | `"PO"` |  |  |
| txDate | `$MITEM.{"txDate"}` |  |  |
| refDocNo | `$MITEM.{"refDocNo"}` |  |  |
| remark | `$MITEM.{"remark"}` |  |  |
| flow_refdoctype | `$MITEM.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$MITEM.{"flow_refdocno"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| role_destination | `"autoaction"` |  |  |
| collection_type | `$MITEM.{"collection_type"}` |  |  |
| credit_term | `$MITEM.{"credit_term"}` |  |  |
| duedate | `$MITEM.{"duedate"}` |  |  |
| vat_type | `$MITEM.getInt("vat_type")` |  |  |
| exchange_rate | `1` |  |  |
| init_type | `$MITEM.{"init_type"}` |  |  |
| internal_refdoctype | `$MITEM.{"internal_refdoctype"}` |  |  |
| internal_refdocno | `$MITEM.{"internal_refdocno"}` |  |  |
| external_refdoctype | `$MITEM.{"external_refdoctype"}` |  |  |
| businesspartner_taxid | `$MITEM.getProperty("vat_businesspartner_taxid")==null?"":$MITEM.getProperty("vat_businesspartner_taxid")` |  |  |
| businesspartner_vatbranch | `$MITEM.getProperty("vat_businesspartner_vatbranch")==null?"":$MITEM.getProperty("vat_businesspartner_vatbranch")` |  |  |
| businesspartner_address | `$MITEM.getProperty("vat_businesspartner_address")==null?"":$MITEM.getProperty("vat_businesspartner_address")` |  |  |
| businesspartner_city | `$MITEM.getProperty("vat_businesspartner_city")==null?"":$MITEM.getProperty("vat_businesspartner_city")` |  |  |
| businesspartner_zipcode | `$MITEM.getProperty("vat_businesspartner_zipcode")==null?"":$MITEM.getProperty("vat_businesspartner_zipcode")` |  |  |
| businesspartner_country | `$MITEM.getProperty("vat_businesspartner_country")==null?"":$MITEM.getProperty("vat_businesspartner_country")` |  |  |
| businesspartner_tel | `$MITEM.getProperty("vat_businesspartner_tel")==null?"":$MITEM.getProperty("vat_businesspartner_tel")` |  |  |
| businesspartner_type | `$MITEM.getProperty("businesspartner_type")==null?"":$MITEM.getProperty("businesspartner_type")` |  |  |
| vat_businesspartner_name | `$MITEM.getProperty("vat_businesspartner_name")==null?"":$MITEM.getProperty("vat_businesspartner_name")` |  |  |
| vat_businesspartner_taxid | `$MITEM.getProperty("vat_businesspartner_taxid")==null?"":$MITEM.getProperty("vat_businesspartner_taxid")` |  |  |
| vat_businesspartner_vatbranch | `$MITEM.getProperty("vat_businesspartner_vatbranch")==null?"":$MITEM.getProperty("vat_businesspartner_vatbranch")` |  |  |
| vat_businesspartner_address | `$MITEM.getProperty("vat_businesspartner_address")==null?"":$MITEM.getProperty("vat_businesspartner_address")` |  |  |
| vat_businesspartner_city | `$MITEM.getProperty("vat_businesspartner_city")==null?"":$MITEM.getProperty("vat_businesspartner_city")` |  |  |
| vat_businesspartner_zipcode | `$MITEM.getProperty("vat_businesspartner_zipcode")==null?"":$MITEM.getProperty("vat_businesspartner_zipcode")` |  |  |
| vat_businesspartner_country | `$MITEM.getProperty("vat_businesspartner_country")==null?"":$MITEM.getProperty("vat_businesspartner_country")` |  |  |
| vat_businesspartner_tel | `$MITEM.getProperty("vat_businesspartner_tel")==null?"":$MITEM.getProperty("vat_businesspartner_tel")` |  |  |
| amount | `$MITEM.getProperty("amount")==null?0:$MITEM.getProperty("amount")` |  |  |
| discount_amount | `$MITEM.getProperty("discount_amount")==null?0:$MITEM.getProperty("discount_amount")` |  |  |
| netamount_before_vat | `$MITEM.getProperty("netamount_before_vat")==null?0:$MITEM.getProperty("netamount_before_vat")` |  |  |
| vat_amount | `$MITEM.getProperty("vat_amount")==null?0:$MITEM.getProperty("vat_amount")` |  |  |
| netamount_after_vat | `$MITEM.getProperty("netamount_after_vat")==null?0:$MITEM.getProperty("netamount_after_vat")` |  |  |
| cur_amount | `$MITEM.getProperty("amount")==null?0:$MITEM.getProperty("amount")` |  |  |
| cur_discount_amount | `$MITEM.getProperty("discount_amount")==null?0:$MITEM.getProperty("discount_amount")` |  |  |
| cur_netamount_before_vat | `$MITEM.getProperty("netamount_before_vat")==null?0:$MITEM.getProperty("netamount_before_vat")` |  |  |
| cur_vat_amount | `$MITEM.getProperty("vat_amount")==null?0:$MITEM.getProperty("vat_amount")` |  |  |
| cur_netamount_after_vat | `$MITEM.getProperty("netamount_after_vat")==null?0:$MITEM.getProperty("netamount_after_vat")` |  |  |
| purchasegroupCode | `$MITEM.getProperty("purchasegroupCode")==null?"":$MITEM.getProperty("purchasegroupCode")` |  |  |
| movementtypeCode | `$MITEM.getProperty("movementtypeCode")==null?"":$MITEM.getProperty("movementtypeCode")` |  |  |
| branchCode | `$MITEM.getProperty("branchCode")==null?"":$MITEM.getProperty("branchCode")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| request_personCode | `$MITEM.getProperty("request_personCode")==null?"":$MITEM.getProperty("request_personCode")` |  |  |
| currencyCode | `$MITEM.getProperty("currencyCode")==null?"":$MITEM.getProperty("currencyCode")` |  |  |
| businesspartnerCode | `$MITEM.getProperty("businesspartnerCode")==null?"":$MITEM.getProperty("businesspartnerCode")` |  |  |
| vat_businesspartnerCode | `$MITEM.getProperty("businesspartnerCode")==null?"":$MITEM.getProperty("businesspartnerCode")` |  |  |
| storagelocationCode | `$MITEM.getProperty("storagelocationCode")==null?"":$MITEM.getProperty("storagelocationCode")` |  |  |
| deliveryplaceCode | `$MITEM.getProperty("deliveryplaceCode")==null?"":$MITEM.getProperty("deliveryplaceCode")` |  |  |
| document_categoryCode | `$MITEM.getProperty("document_categoryCode")==null?"":$MITEM.getProperty("document_categoryCode")` |  |  |
| request_departmentCode | `$MITEM.getProperty("request_departmentCode")==null?"":$MITEM.getProperty("request_departmentCode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** ← แถวต้นทาง = `(Models)$MITEM.{"PaymentItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| instalment |  | `1` |  |
| duedate | `$ITEM.{"duedate"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| is_settlement | `$ITEM.{"is_settlement"}` |  |  |
| arap_status |  | `1` |  |
| po_cost_per_unit | `$ITEM.{"po_cost_per_unit"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |

- **ตารางลูก `ExpendItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DeliveryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$MITEM.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount "}` |  |  |
| discount_value | `$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| handling_quantity | `$ITEM.{"handling_quantity"}` |  |  |
| status |  | `1` |  |
| delivery_status |  | `1` |  |
| billing_status |  | `1` |  |
| deposit_status |  | `1` |  |
| storagelocation | `$MITEM.getProperty("storagelocationCode")==null?"":$MITEM.getProperty("storagelocationCode")` |  |  |
| approve_status |  | `1` |  |
| flow_refdoctype | `$ITEM.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$ITEM.{"flow_refdocno"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"flow_refdetailorderno"}` |  |  |
| remark | `$ITEM.{"remark"}` |  |  |
| return_status | `1` |  |  |
| discount_value_per_unit | `$ITEM.getProperty("discount_value_per_unit")==null?0:$ITEM.getProperty("discount_value_per_unit")` |  |  |
| total_discount_per_unit | `$ITEM.getProperty("total_discount_per_unit")==null?0:$ITEM.getProperty("total_discount_per_unit")` |  |  |
| extra_discount_per_unit | `$ITEM.getProperty("extra_discount_per_unit")==null?0:$ITEM.getProperty("extra_discount_per_unit")` |  |  |
| netamount_before_extra_discount | `$ITEM.getProperty("netamount_before_extra_discount")==null?0:$ITEM.getProperty("netamount_before_extra_discount")` |  |  |
| reference_price | `$ITEM.getProperty("reference_price")==null?0:$ITEM.getProperty("reference_price")` |  |  |
| po_cost_per_unit | `$ITEM.getProperty("po_cost_per_unit")==null?0:$ITEM.getProperty("po_cost_per_unit")` |  |  |
| quantity2 | `$ITEM.getProperty("quantity2")==null?0:$ITEM.getProperty("quantity2")` |  |  |
| materialCode | `$ITEM.getProperty("materialCode")==null?"":$ITEM.getProperty("materialCode")` |  |  |
| order_unitCode | `$ITEM.getProperty("order_unitCode")==null?"":$ITEM.getProperty("order_unitCode")` |  |  |
| branchCode | `$MITEM.getProperty("branchCode")==null?"":$MITEM.getProperty("branchCode")` |  |  |
| request_departmentCode | `$MITEM.getProperty("request_departmentCode")==null?"":$MITEM.getProperty("request_departmentCode")` |  |  |
| handling_unitCode | `$ITEM.getProperty("handling_unitCode")==null?"":$ITEM.getProperty("handling_unitCode")` |  |  |
| stockstatusCode | `$ITEM.getProperty("stockstatusCode")==null?"":$ITEM.getProperty("stockstatusCode")` |  |  |
| stocktypeCode | `$ITEM.getProperty("stocktypeCode")==null?"":$ITEM.getProperty("stocktypeCode")` |  |  |
| itemcategoryCode | `$ITEM.getProperty("itemcategoryCode")==null?"":$ITEM.getProperty("itemcategoryCode")` |  |  |
| request_personCode | `$MITEM.getProperty("request_personCode")==null?"":$MITEM.getProperty("request_personCode")` |  |  |
| order_unit2Code | `$ITEM.getProperty("order_unit2Code")==null?"":$ITEM.getProperty("order_unit2Code")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_address | (ชื่อเดียวกัน) |  | Y |  |
| purchasegroupID | (ชื่อเดียวกัน) |  | Y | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupCode | (ชื่อเดียวกัน) |  | Y | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupName | (ชื่อเดียวกัน) |  | Y | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| request_personCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| request_personName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| present_toID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| present_toCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| present_toName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| marketlistID | (ชื่อเดียวกัน) |  |  | reference=marketlistmarketlist referenceName=marketlist |
| marketlistCode | (ชื่อเดียวกัน) |  |  | reference=marketlistmarketlist referenceName=marketlist |
| marketlistName | (ชื่อเดียวกัน) |  |  | reference=marketlistmarketlist referenceName=marketlist |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| deliveryplaceID | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| request_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| request_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| material_categoryID | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryCode | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryName | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| stockstatusID | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| request_personID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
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
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |

**DistributecostcenterItem** — refMasterField=POID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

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
