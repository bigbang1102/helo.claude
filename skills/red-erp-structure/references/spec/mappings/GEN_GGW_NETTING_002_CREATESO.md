# mapping GEN_GGW_NETTING_002_CREATESO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_NETTING_002_CREATESO.xml`

- จาก `-` → `Saleorder`
- data-from-expression: `red.plugin.core.KYCCorporation.NettingCreateSO($M)`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Saleorder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"new"` |  |  |
| txType | `"SO"` |  |  |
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
| businesspartner_taxid | `$MITEM.{"businesspartner_taxid"}==null?"":$MITEM.{"businesspartner_taxid"}` |  |  |
| businesspartner_vatbranch | `$MITEM.{"businesspartner_vatbranch"}==null?"":$MITEM.{"businesspartner_vatbranch"}` |  |  |
| businesspartner_address | `$MITEM.{"businesspartner_address"}==null?"":$MITEM.{"businesspartner_address"}` |  |  |
| businesspartner_city | `$MITEM.{"businesspartner_city"}==null?"":$MITEM.{"businesspartner_city"}` |  |  |
| businesspartner_zipcode | `$MITEM.{"businesspartner_zipcode"}==null?"":$MITEM.{"businesspartner_zipcode"}` |  |  |
| businesspartner_country | `$MITEM.{"businesspartner_country"}==null?"":$MITEM.{"businesspartner_country"}` |  |  |
| businesspartner_tel | `$MITEM.{"businesspartner_tel"}==null?"":$MITEM.{"businesspartner_tel"}` |  |  |
| businesspartner_type | `$MITEM.{"businesspartner_type"}==null?"":$MITEM.{"businesspartner_type"}` |  |  |
| vat_businesspartner_name | `$MITEM.{"vat_businesspartner_name"}==null?"":$MITEM.{"vat_businesspartner_name"}` |  |  |
| vat_businesspartner_taxid | `$MITEM.{"vat_businesspartner_taxid"}==null?"":$MITEM.{"vat_businesspartner_taxid"}` |  |  |
| vat_businesspartner_vatbranch | `$MITEM.{"vat_businesspartner_vatbranch"}==null?"":$MITEM.{"vat_businesspartner_vatbranch"}` |  |  |
| vat_businesspartner_address | `$MITEM.{"vat_businesspartner_address"}==null?"":$MITEM.{"vat_businesspartner_address"}` |  |  |
| vat_businesspartner_city | `$MITEM.{"businesspartner_city"}==null?"":$MITEM.{"businesspartner_city"}` |  |  |
| vat_businesspartner_zipcode | `$MITEM.{"vat_businesspartner_zipcode"}==null?"":$MITEM.{"vat_businesspartner_zipcode"}` |  |  |
| vat_businesspartner_country | `$MITEM.{"vat_businesspartner_country"}==null?"":$MITEM.{"vat_businesspartner_country"}` |  |  |
| vat_businesspartner_tel | `$MITEM.{"vat_businesspartner_tel"}==null?"":$MITEM.{"vat_businesspartner_tel"}` |  |  |
| init_type | `$MITEM.{"init_type"}==null?"":$MITEM.{"init_type"}` |  |  |
| internal_refdocno | `$MITEM.{"internal_refdocno"}==null?"":$MITEM.{"internal_refdocno"}` |  |  |
| external_refdoctype | `$MITEM.{"external_refdoctype"}==null?"":$MITEM.{"external_refdoctype"}` |  |  |
| amount | `$MITEM.{"amount"}==null?0:$MITEM.{"amount"}` |  |  |
| discount_amount | `$MITEM.{"discount_amount"}==null?0:$MITEM.{"discount_amount"}` |  |  |
| extra_discount_value | `$MITEM.{"extra_discount_value"}==null?"":$MITEM.{"extra_discount_value"}` |  |  |
| extra_discount_amount | `$MITEM.{"extra_discount_amount"}==null?0:$MITEM.{"extra_discount_amount"}` |  |  |
| netamount_before_vat | `$MITEM.{"netamount_before_vat"}==null?0:$MITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$MITEM.{"vat_amount"}==null?0:$MITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$MITEM.{"netamount_after_vat"}==null?0:$MITEM.{"netamount_after_vat"}` |  |  |
| cur_amount | `$MITEM.{"amount"}==null?0:$MITEM.{"amount"}` |  |  |
| cur_discount_amount | `$MITEM.{"discount_amount"}==null?0:$MITEM.{"discount_amount"}` |  |  |
| cur_netamount_before_vat | `$MITEM.{"netamount_before_vat"}==null?0:$MITEM.{"netamount_before_vat"}` |  |  |
| cur_vat_amount | `$MITEM.{"vat_amount"}==null?0:$MITEM.{"vat_amount"}` |  |  |
| cur_netamount_after_vat | `$MITEM.{"netamount_after_vat"}==null?0:$MITEM.{"netamount_after_vat"}` |  |  |
| salepersonCode | `$MITEM.{"salepersonCode"}==null?"":$MITEM.{"salepersonCode"}` |  |  |
| currencyCode | `$MITEM.{"currencyCode"}==null?"THB":$MITEM.{"currencyCode"}` |  |  |
| businesspartnerCode | `$MITEM.{"businesspartnerCode"}==null?"":$MITEM.{"businesspartnerCode"}` |  |  |
| vat_businesspartnerCode | `$MITEM.{"businesspartnerCode"}==null?"":$MITEM.{"businesspartnerCode"}` |  |  |
| document_categoryCode | `$MITEM.{"document_categoryCode"}==null?"":$MITEM.{"document_categoryCode"}` |  |  |
| storagelocationCode | `$MITEM.{"storagelocationCode"}==null?"":$MITEM.{"storagelocationCode"}` |  |  |
| departmentCode | `$MITEM.{"departmentCode"}==null?"":$MITEM.{"departmentCode"}` |  |  |
| outletCode | `$MITEM.{"outletCode"}==null?"":$MITEM.{"outletCode"}` |  |  |
| movementtypeCode | `$MITEM.{"movementtypeCode"}==null?"":$MITEM.{"movementtypeCode"}` |  |  |
| branchCode | `$MITEM.{"branchCode"}==null?"":$MITEM.{"branchCode"}` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| salegroupCode | `$MITEM.{"salegroupCode"}==null?"":$MITEM.{"salegroupCode"}` |  |  |

- **ตารางลูก `ReceiveItem`** ← แถวต้นทาง = `(Models)$MITEM.{"ReceiveItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| paymedium_date | `$ITEM.{"paymedium_date"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| receivemethodCode | `$ITEM.{"receivemethodCode"}` |  |  |
| receivableCode | `$ITEM.{"receivableCode"}` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialPackageItem`** (คัดลอกทั้งตาราง)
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
| so_cost_per_unit | `$ITEM.{"so_cost_per_unit"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |

- **ตารางลูก `DeliveryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$MITEM.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount "}` |  |  |
| quantity2 | `$ITEM.{"quantity2"}` |  |  |
| discount_value | `$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| extra_discount_amount | `$ITEM.{"extra_discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| handling_quantity | `$ITEM.{"handling_quantity"}` |  |  |
| status | `"1"` |  |  |
| delivery_status | `"1"` |  |  |
| billing_status | `"1"` |  |  |
| deposit_status | `"1"` |  |  |
| flow_refdoctype | `$ITEM.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$ITEM.{"flow_refdocno"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"flow_refdetailorderno"}` |  |  |
| return_status | `"1"` |  |  |
| remark | `$ITEM.{"remark"}` |  |  |
| discount_value_per_unit | `$ITEM.{"discount_value_per_unit"}` |  |  |
| total_discount_per_unit | `$ITEM.{"total_discount_per_unit"}` |  |  |
| extra_discount_per_unit | `$ITEM.{"extra_discount_per_unit"}` |  |  |
| netamount_before_extra_discount | `$ITEM.{"netamount_before_extra_discount"}` |  |  |
| selling_base_price | `$ITEM.{"selling_base_price"}` |  |  |
| so_cost_per_unit | `$ITEM.{"so_cost_per_unit"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |
| order_unit2Code | `$ITEM.{"order_unit2Code"}` |  |  |
| branchCode | `$MITEM.{"branchCode"}==null?"":$MITEM.{"branchCode"}` |  |  |
| departmentCode | `$MITEM.{"departmentCode"}==null?"":$MITEM.{"departmentCode"}` |  |  |
| handling_unitCode | `$ITEM.{"handling_unitCode"}` |  |  |
| stockstatusCode | `$ITEM.{"stockstatusCode"}` |  |  |
| stocktypeCode | `$ITEM.{"stocktypeCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |
| storagelocationCode | `$MITEM.{"storagelocationCode"}==null?"":$MITEM.{"storagelocationCode"}` |  |  |

- **ตารางลูก `PromotionItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| customer_shippingID | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customer_shippingCode | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customer_shippingName | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| promotionID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotion_pointID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotion_pointCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotion_pointName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotion_receive_pointID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotion_receive_pointCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotion_receive_pointName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| taxinvoiceinfoID | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| taxinvoiceinfoCode | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| taxinvoiceinfoName | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| rebateID | (ชื่อเดียวกัน) |  |  | reference=rebaterebate referenceName=rebate |
| rebateCode | (ชื่อเดียวกัน) |  |  | reference=rebaterebate referenceName=rebate |
| rebateName | (ชื่อเดียวกัน) |  |  | reference=rebaterebate referenceName=rebate |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| marketingchanelID | (ชื่อเดียวกัน) |  |  | reference=marketingchanelmarketingchanel referenceName=marketingchanel |
| marketingchanelCode | (ชื่อเดียวกัน) |  |  | reference=marketingchanelmarketingchanel referenceName=marketingchanel |
| marketingchanelName | (ชื่อเดียวกัน) |  |  | reference=marketingchanelmarketingchanel referenceName=marketingchanel |
| campaignID | (ชื่อเดียวกัน) |  |  | reference=campaigncampaign referenceName=campaign |
| campaignCode | (ชื่อเดียวกัน) |  |  | reference=campaigncampaign referenceName=campaign |
| campaignName | (ชื่อเดียวกัน) |  |  | reference=campaigncampaign referenceName=campaign |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| present_toID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| present_toCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| present_toName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |

**MaterialItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| material_categoryID | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryCode | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryName | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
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
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |

**PromotionItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| promotionID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |

**SerialNumberItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**AssetItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  | Y | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  | Y | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  | Y | reference=assetsassets referenceName=assets |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**MaterialPackageItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| material_categoryID | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryCode | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| material_categoryName | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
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
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |

**DeliveryItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |

**ReceiveItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| paymentcardID | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardCode | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardName | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| issuebankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| issuebankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| issuebankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardtypeID | (ชื่อเดียวกัน) |  |  | reference=creditcardtypecreditcardtype referenceName=creditcardtype |
| creditcardtypeCode | (ชื่อเดียวกัน) |  |  | reference=creditcardtypecreditcardtype referenceName=creditcardtype |
| creditcardtypeName | (ชื่อเดียวกัน) |  |  | reference=creditcardtypecreditcardtype referenceName=creditcardtype |
| voucherID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| voucherCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| voucherName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| thirdparty_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| thirdparty_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| thirdparty_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| receivableID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| receivableCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| receivableName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**DistributeprofitcenterItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |

**AttachItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
