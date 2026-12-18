# mapping F_65_06_Update_MaterialItem_Amount_Outbound

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_65_06_Update_MaterialItem_Amount_Outbound.xml`

- จาก `-` → `Outbounddelivery`
- description: Update Outbound MaterialItem

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Outbounddelivery`

- **ตารางลูก `ReferenceTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CollectionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReturnPaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| discount_amount | `(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))` |  |  |
| netamount_before_vat | `$P.getInt("vat_type")!=1?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):($DESTITEM.getString("vat_value").trim().equals("")?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):(($DESTITEM.getString("vat_value").indexOf("%",0)<0)?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))-Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))):(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*100/(100+Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))))))` |  |  |
| vat_amount | `$P.getInt("vat_type")==0?0:($DESTITEM.getString("vat_value").trim().equals("")?0:(($DESTITEM.getString("vat_value").indexOf("%",0)<0)?(Double.parseDouble($DESTITEM.getString("vat_value"))):($P.getInt("vat_type")==1?(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))/(100+(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))))):(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))*0.01)))))` |  |  |
| netamount_after_vat | `($P.getInt("vat_type")!=1?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):($DESTITEM.getString("vat_value").trim().equals("")?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):(($DESTITEM.getString("vat_value").indexOf("%",0)<0)?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))-Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))):(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*100/(100+Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))))))) + ($P.getInt("vat_type")==0?0:($DESTITEM.getString("vat_value").trim().equals("")?0:(($DESTITEM.getString("vat_value").indexOf("%",0)<0)?(Double.parseDouble($DESTITEM.getString("vat_value"))):($P.getInt("vat_type")==1?(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))/(100+(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))))):(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))*0.01))))))` |  |  |
| policy_discount | `(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))))` |  |  |
| discount_value_per_unit | `$DESTITEM.getDouble("quantity")!=0?((($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))/$DESTITEM.getDouble("quantity")):0` |  |  |
| total_discount_per_unit | `$DESTITEM.getDouble("quantity")!=0?((($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))/$DESTITEM.getDouble("quantity")):0` |  |  |
| netamount_before_extra_discount | `($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))` |  |  |
| vat_base | `$P.getInt("vat_type")==1?(($P.getInt("vat_type")!=1?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):($DESTITEM.getString("vat_value").trim().equals("")?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):(($DESTITEM.getString("vat_value").indexOf("%",0)<0)?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))-Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))):(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*100/(100+Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))))))) + ($P.getInt("vat_type")==0?0:($DESTITEM.getString("vat_value").trim().equals("")?0:(($DESTITEM.getString("vat_value").indexOf("%",0)<0)?(Double.parseDouble($DESTITEM.getString("vat_value"))):($P.getInt("vat_type")==1?(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))/(100+(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))))):(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*(Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))*0.01))))))):($P.getInt("vat_type")!=1?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):($DESTITEM.getString("vat_value").trim().equals("")?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))):(($DESTITEM.getString("vat_value").indexOf("%",0)<0)?($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount")))-Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%")))):(($DESTITEM.getDouble("amount")-(($DESTITEM.getString("discount_value").indexOf("%",0)<0)?($DESTITEM.getString("discount_value").trim().equals("")?0:Double.parseDouble($DESTITEM.getString("discount_value"))):(Double.parseDouble($DESTITEM.getString("discount_value").substring(0,$DESTITEM.getString("discount_value").indexOf("%")))*0.01*$DESTITEM.getDouble("amount"))))*100/(100+Double.parseDouble($DESTITEM.getString("vat_value").substring(0,$DESTITEM.getString("vat_value").indexOf("%"))))))))` |  |  |

- **ตารางลูก `PromotionItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| shippingpoint_name | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_address | (ชื่อเดียวกัน) |  | Y |  |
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
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| thirdpartyID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| thirdpartyCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| thirdpartyName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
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
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| posidID | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidCode | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidName | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |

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
| stockstatusID | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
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
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialsubgroupID | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupName | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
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

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| promotionID | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionCode | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |
| promotionName | (ชื่อเดียวกัน) |  |  | reference=promotionpromotion referenceName=promotion |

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

**SerialNumberItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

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
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**CollectionItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymedium_date | (ชื่อเดียวกัน) |  | Y |  |
| receivemethodID | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| paymentcardID | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardCode | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardName | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |

**ReturnPaymentItem** — refMasterField=OUTBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymedium_date | (ชื่อเดียวกัน) |  | Y |  |
| paymentmethodID | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymedium_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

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
