# mapping Not_Used_F_17_08_Update_Outbound_Cost_GI

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/Not_Used_F_17_08_Update_Outbound_Cost_GI.xml`

- จาก `-` → `Outbounddelivery`
- description: Update Outbound Cost

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Outbounddelivery`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txDate | `$M.{"txDate"}` |  |  |

- **ตารางลูก `ReferenceTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CollectionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| handling_quantity | `red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode"))` |  |  |
| st_cost_per_unit | `red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode"))` |  |  |
| ma_cost_per_unit | `red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCost_new($M.{"txDate"},$DESTITEM.getString("materialCode"),$DESTITEM.getString("stockstatusCode"),"",""):0` |  |  |
| cost_per_unit | `!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.getProperty("movementtypeCode"),$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCost_new($M.getProperty("txDate"),$DESTITEM.getString("materialCode"),$DESTITEM.getString("stockstatusCode"),"",""):0):0)):0` |  |  |
| cost_amount | `!$DESTITEM.getString("materialCode").equals("")?(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("ST")?(red.plugin.core.CoreFunction.F18_02_CheckConfigSTCostUnitUpdate ($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice($M.getDate("txDate"),$DESTITEM.getString("materialCode"),$DESTITEM.getString("order_unitCode")):0):(red.plugin.core.CoreFunction.getCostingModel($DESTITEM.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($M.{"movementtypeCode"},$DESTITEM.getString("itemcategoryCode"),$DESTITEM.getString("stocktypeCode"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCost_new($M.getProperty("txDate"),$DESTITEM.getString("materialCode"),$DESTITEM.getString("stockstatusCode"),"","")*red.plugin.core.CoreFunction.F15_01_convertUnit( $DESTITEM.getString("materialCode"), $DESTITEM.getDouble("quantity"), $DESTITEM.getString("order_unitCode"),$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")):0):0)):0` |  |  |
| handling_unitCode | `$F.getModel("MaterialFacade", $DESTITEM.getString("materialCode")).getString("baseunitCode")` |  |  |
| stockstatusCode | `!$DESTITEM.getString("itemcategoryCode").equals("") && $F.{"ItemcategoryFacade",$DESTITEM.getString("itemcategoryCode")} !=null?$F.{"ItemcategoryFacade",$DESTITEM.getString("itemcategoryCode")}.getString("stockstatusCode"):""` |  |  |
| stocktypeCode | `QUERYDATA("select c.stocktypecode from materialmaterial a ,materialgroupmaterialgroup b,materialtypematerialtype c where a.materialgroupid=b.id and b.materialtypeid=c.id and a.code='"+$DESTITEM.getProperty("materialCode")+"' " +TO_M_FILTER("a,b,c"),"").size()!=0?((Model)QUERYDATA("select c.stocktypecode from materialmaterial a ,materialgroupmaterialgroup b,materialtypematerialtype c where a.materialgroupid=b.id and b.materialtypeid=c.id and a.code='"+$DESTITEM.getProperty("materialCode")+"' " +TO_M_FILTER("a,b,c"),"").get(0)).getString("stocktypeCode"):""` |  |  |

- **ตารางลูก `PromotionItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `ItemcategoryFacade`: `temcategoryFacade",$DESTITEM.getString("itemcategoryCode")}.getString("stockstatusCode"):`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| shippingpoint_name | (ชื่อเดียวกัน) |  | Y |  |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| promotionID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| deliveryplaceID | (ชื่อเดียวกัน) |  | Y | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  | Y | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  | Y | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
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
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| campaignID | (ชื่อเดียวกัน) |  |  | reference=campaigncampaign referenceName=campaign |
| campaignCode | (ชื่อเดียวกัน) |  |  | reference=campaigncampaign referenceName=campaign |
| campaignName | (ชื่อเดียวกัน) |  |  | reference=campaigncampaign referenceName=campaign |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |

**MaterialItem** — refMasterField=OUTBOUNDDELIVERYID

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
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| stockstatusID | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| promotionID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| specialconditionID | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| specialconditionCode | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| specialconditionName | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**PromotionItem** — refMasterField=OUTBOUNDDELIVERYID


**InvoiceItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

**ReferenceTaxInvoiceItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**CollectionItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| paymentcardID | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardCode | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardName | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |

**DistributeprofitcenterItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |

**AttachItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
