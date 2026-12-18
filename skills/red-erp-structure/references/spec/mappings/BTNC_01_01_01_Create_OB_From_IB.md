# mapping BTNC_01_01_01_Create_OB_From_IB

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/BTNC_01_01_01_Create_OB_From_IB.xml`

- จาก `-` → `Outbounddelivery`
- data-from-expression: `QUERYDATA("select a.code as storagelocation, b.branchcode, b.code as outletcode, c.code as customercode, c.name as customername, c.taxid, c.address , c.city, c.zipcode, c.country, concat(c.phone,' ',c.mobile) as tel, d.contactname as contact_name , d.position as contact_position, d.address as contact_address, concat(d.tel,' ',d.mobile) as contact_tel, e.shippingpoint_name , e.address as shippingpoint_address, e.city as shippingpoint_city, e.zipcode as shippingpoint_zipcode, f.salegroupcode , f.salegroupname, round(sum(ibitem.quantity*ibitem.policy_price),2) as amount , round(sum(ibitem.quantity*ibitem.policy_price*ibitem.policy_discount*0.01),2) as discount_amount , round(sum(ibitem.quantity*ibitem.policy_price*(100-ibitem.policy_discount)*0.01),2) as netamount_before_vat , round(sum(ibitem.quantity*ibitem.policy_price*(100-ibitem.policy_discount)*0.01)*left(ibitem.vat_value,locate('%',ibitem.vat_value)-1)*0.01,2) as vat_amount , round(sum(ibitem.quantity*ibitem.policy_price*(100-ibitem.policy_discount)*0.01)*(1+left(ibitem.vat_value,locate('%',ibitem.vat_value)-1)*0.01),2) as netamount_after_vat from inbounddeliveryinbounddelivery as ib left join inbounddeliveryinbounddeliverymaterialitem as ibitem on ib.id=ibitem.inbounddeliveryid left join storagelocationstoragelocation a on ib.storagelocationid=a.id left join outletoutlet b on ib.internal_refdocno=b.code left join businesspartnerbusinesspartner c on b.customerid=c.id left join businesspartnerbusinesspartnercustomercontactitem d on c.id=d.businesspartnerid left join businesspartnerbusinesspartnershippingpointitem e on c.id=e.businesspartnerid left join outletoutletsalegroupitem f on b.id=f.outletid where ib.txno='" + $M.getString("txNo") + "' group by ib.txno ", "")`
- description: WebServiceBackEnd_Create_OB_Consign

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Outbounddelivery`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `OB` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getString("refdocno")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| user_owner | `$M.getString("user_owner")` |  |  |
| duedate | `$M.getDate("txDate")` |  |  |
| vat_type | `$M.getString("vat_type")` |  |  |
| shippingpoint_name | `$MITEM.getString("shippingpoint_name")` |  |  |
| shippingpoint_address | `$MITEM.getString("shippingpoint_address")` |  |  |
| shippingpoint_city | `$MITEM.getString("shippingpoint_city")` |  |  |
| shippingpoint_zipcode | `$MITEM.getString("shippingpoint_zipcode")` |  |  |
| consigment_stockstatus |  | `Consign` |  |
| init_type |  | `Y` |  |
| internal_refdoctype | `$M.getString("internal_refdoctype")` |  |  |
| internal_refdocno | `$M.getString("internal_refdocno")` |  |  |
| external_refdoctype | `$M.getString("external_refdoctype")` |  |  |
| external_refdocno | `$M.getString("external_refdocno")` |  |  |
| external_refdocdate | `$M.getDate("external_refdocdate")` |  |  |
| businesspartner_taxid | `$MITEM.getString("taxid")` |  |  |
| businesspartner_address | `$MITEM.getString("address")` |  |  |
| businesspartner_city | `$MITEM.getString("city")` |  |  |
| businesspartner_zipcode | `$MITEM.getString("zipcode")` |  |  |
| businesspartner_country | `$MITEM.getString("country")` |  |  |
| businesspartner_tel | `$MITEM.getString("tel")` |  |  |
| vat_businesspartner_name | `$MITEM.getString("customername")` |  |  |
| vat_businesspartner_taxid | `$MITEM.getString("taxid")` |  |  |
| vat_businesspartner_address | `$MITEM.getString("address")` |  |  |
| vat_businesspartner_city | `$MITEM.getString("city")` |  |  |
| vat_businesspartner_zipcode | `$MITEM.getString("zipcode")` |  |  |
| vat_businesspartner_country | `$MITEM.getString("country")` |  |  |
| vat_businesspartner_tel | `$MITEM.getString("tel")` |  |  |
| contact_addressbook_name | `$MITEM.getString("contact_name")` |  |  |
| contact_position | `$MITEM.getString("contact_position")` |  |  |
| contact_addressbook_address | `$MITEM.getString("contact_address")` |  |  |
| contact_addressbook_tel | `$MITEM.getString("contact_tel")` |  |  |
| amount | `$MITEM.getDouble("amount")` |  |  |
| netamount_before_vat | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `$MITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$MITEM.getDouble("netamount_after_vat")` |  |  |
| businesspartnerCode | `$MITEM.getString("customercode")` |  |  |
| vat_businesspartnerCode | `$MITEM.getString("customercode")` |  |  |
| document_categoryCode |  | `DT-OB-05` |  |
| deliveryplaceCode | `$M.getString("deliveryplaceCode")` |  |  |
| storagelocationCode | `$M.getString("storagelocationcode")` |  |  |
| storagelocationtoCode | `$M.getString("internal_refdocno")` |  |  |
| outletCode | `$MITEM.getString("outletcode")` |  |  |
| movementtypeCode |  | `OB-05` |  |
| branchCode | `$MITEM.getString("branchcode")` |  |  |
| createbyCode | `$M.getString("createbyCode")` |  |  |
| salegroupCode | `$MITEM.getString("salegroupcode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CollectionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.getProperty("MaterialItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| price_per_unit | `$ITEM.getDouble("policy_price")` |  |  |
| amount | `$ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity")` |  |  |
| discount_value | `$ITEM.getDouble("policy_discount")+"%"` |  |  |
| discount_amount | `$ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity")*$ITEM.getDouble("policy_discount")/100` |  |  |
| netamount_before_vat | `($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity"))-($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity")*$ITEM.getDouble("policy_discount")/100)` |  |  |
| vat_value | `$ITEM.getString("vat_value")` |  |  |
| vat_amount | `(($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity"))-($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity")*$ITEM.getDouble("policy_discount")/100))*Double.parseDouble($ITEM.getString("vat_value").substring(0,$ITEM.getString("vat_value").indexOf("%")))/100` |  |  |
| netamount_after_vat | `(($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity"))-($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity")*$ITEM.getDouble("policy_discount")/100)) + ((($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity"))-($ITEM.getDouble("policy_price")*$ITEM.getDouble("quantity")*$ITEM.getDouble("policy_discount")/100))*Double.parseDouble($ITEM.getString("vat_value").substring(0,$ITEM.getString("vat_value").indexOf("%")))/100)` |  |  |
| handling_quantity | `$ITEM.getDouble("quantity")` |  |  |
| status |  | `1` |  |
| discount_reference | `$ITEM.getString("remark")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| base_cost_quantity | `$ITEM.getDouble("quantity")` |  |  |
| remark | `$ITEM.getString("remark")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| branchCode | `$MITEM.getString("branchCode")` |  |  |
| handling_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| stockstatusCode | `$ITEM.getString("stockstatusCode")` |  |  |
| batchnumberCode | `$ITEM.getString("batchnumberCode")` |  |  |
| serialnumberCode | `$ITEM.getString("serialnumberCode")` |  |  |
| storagelocationCode | `$ITEM.getString("storagelocationCode")` |  |  |
| stocktypeCode | `$ITEM.getString("stocktypeCode")` |  |  |
| itemcategoryCode |  | `IC_001` |  |
| base_cost_unitCode | `$ITEM.getString("order_unitCode")` |  |  |

- **ตารางลูก `PromotionItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| shippingpoint_name | (ชื่อเดียวกัน) |  | Y |  |
| contact_addressbook_name | (ชื่อเดียวกัน) |  | Y |  |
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
| deliveryplaceID | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  |  | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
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
| stockstatusCode | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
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
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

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
