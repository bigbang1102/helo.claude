# mapping F_11_01_So_Update_Receive_unit_PO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_11_01_So_Update_Receive_unit_PO.xml`

- จาก `-` → `Saleorder`
- description: update ÂÍ´ÃÑº SO

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Saleorder`

- **ตารางลูก `ReceiveItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DeliveryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssetItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$P.txNo=$ITEM.flow_refdocno,$DESTITEM.detailOrderNo=$ITEM.flow_refdetailorderno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `($DESTITEM.getDouble("delivery_document_unit")+F15_01_CONVERTUNIT($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")))>=$DESTITEM.getDouble("quantity")?0:1` |  |  |
| delivery_document_unit | `$DESTITEM.getDouble("delivery_document_unit")+F15_01_CONVERTUNIT($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode"))` |  |  |
| return_status | `($DESTITEM.getDouble("delivery_unit")+F15_01_CONVERTUNIT($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),$DESTITEM.getString("order_unitCode")))>0?1:0` |  |  |
| delivery_unit | `$DESTITEM.getDouble("delivery_unit")+F15_01_CONVERTUNIT($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),red.plugin.core.CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode($ITEM.getString("materialCode")))` |  |  |
| delivery_value | `$DESTITEM.getDouble("delivery_value")+($DESTITEM.getDouble("price_per_unit")*F15_01_CONVERTUNIT($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),red.plugin.core.CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode($ITEM.getString("materialCode"))))` |  |  |
| remark | `$DESTITEM.getString("remark")+", "+$M.getString("txNo")` |  |  |
| delivery_unit_amount | `$DESTITEM.getDouble("delivery_unit_amount")+($DESTITEM.getDouble("price_per_unit")*F15_01_CONVERTUNIT($ITEM.getString("materialCode"),$ITEM.getDouble("quantity"),$ITEM.getString("order_unitCode"),red.plugin.core.CoreFunction.F15_01_05_getBaseUnitCodeByMaterialCode($ITEM.getString("materialCode"))))` |  |  |

- **ตารางลูก `PromotionItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_type | (ชื่อเดียวกัน) |  | Y |  |
| plan_delivery_date | (ชื่อเดียวกัน) |  | Y |  |
| salepersonID | (ชื่อเดียวกัน) |  | Y | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  | Y | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  | Y | reference=salepersonsaleperson referenceName=saleperson |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| customer_shippingID | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customer_shippingCode | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customer_shippingName | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| promotionID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| outletID | (ชื่อเดียวกัน) |  | Y | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  | Y | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  | Y | reference=outletoutlet referenceName=outlet |
| rebateID | (ชื่อเดียวกัน) |  |  | reference=rebaterebate referenceName=rebate |
| rebateCode | (ชื่อเดียวกัน) |  |  | reference=rebaterebate referenceName=rebate |
| rebateName | (ชื่อเดียวกัน) |  |  | reference=rebaterebate referenceName=rebate |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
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
