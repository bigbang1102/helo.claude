# mapping BTNC_01_03_01_Create_IB_From_SO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/BTNC_01_03_01_Create_IB_From_SO.xml`

- จาก `-` → `Inbounddelivery`
- data-from-expression: `QUERYDATA("select ifnull(d.code,'') as businesspartnercode, ifnull(d.name,'') as businesspartnername , c.standard_purchase_price, ifnull(d.taxid,'') as taxid, ifnull(d.phone,'') as phone, ifnull(d.mobile,'') as mobile , ifnull(d.fax,'') as fax, ifnull(d.email,'') as email, ifnull(d.address,'') as address, ifnull(d.zipcode,'') as zipcode , ifnull(d.city,'') as city, ifnull(d.country,'') as country, ifnull(d.phone,'') as tel, ifnull(d.branchno,'') as vatbranch , ifnull(e.contactname,'') as contact_name, ifnull(e.address,'') as contact_address, ifnull(e.position,'') as contact_position , ifnull(f.storagelocationcode,'') as storagelocationcode, ifnull(h.deliveryplacecode,'') as deliveryplacecode , ifnull(e.tel,'') as contact_tel, sum(c.standard_purchase_price*b.quantity) as amount , sum(c.standard_purchase_price*b.quantity*mid(b.vat_value,1,length(b.vat_value)-1)/100) as vat_amount from saleordersaleorder a left join saleordersaleordermaterialitem b on a.id=b.saleorderid left join materialmaterial c on b.materialid=c.id left join businesspartnerbusinesspartner d on d.code='"+$M.getString("external_refdoctype")+"' left join businesspartnerbusinesspartnervendorcontactitem e on d.id=e.businesspartnerid left join outletoutlet f on a.outletid=f.id left join branchbranch g on f.branchid=g.id left join branchbranchdeliveryplaceitem h on g.id=h.branchid where a.txno='" + $M.getString("txNo") + "' group by a.txno ", "")`
- description: Create_IB_From_SO

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Inbounddelivery`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `IB` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getString("refDocNo")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| user_owner | `$M.getString("user_owner")` |  |  |
| credit_term | `$M.getInt("credit_term")` |  |  |
| duedate | `$M.getDate("duedate")` |  |  |
| vat_type | `$M.getString("vat_type")` |  |  |
| exchange_rate |  | `1` |  |
| projectno | `$M.getString("projectno")` |  |  |
| init_type |  | `Y` |  |
| internal_refdoctype | `"autowebservice"` |  |  |
| internal_refdocno | `$M.getString("internal_refdocno")` |  |  |
| external_refdoctype | `$M.getString("external_refdoctype")` |  |  |
| external_refdocno | `$M.getString("external_refdocno")` |  |  |
| external_refdocdate | `$M.getDate("txdate")` |  |  |
| businesspartner_taxid | `$MITEM.getString("taxid")` |  |  |
| businesspartner_vatbranch | `$MITEM.getString("vatbranch")` |  |  |
| businesspartner_address | `$MITEM.getString("address")` |  |  |
| businesspartner_city | `$MITEM.getString("city")` |  |  |
| businesspartner_zipcode | `$MITEM.getString("zipcode")` |  |  |
| businesspartner_country | `$MITEM.getString("country")` |  |  |
| businesspartner_tel | `$MITEM.getString("tel")` |  |  |
| vat_businesspartner_name | `$MITEM.getString("businesspartnername")` |  |  |
| vat_businesspartner_taxid | `$MITEM.getString("taxid")` |  |  |
| vat_businesspartner_vatbranch | `$MITEM.getString("vatbranch")` |  |  |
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
| netamount_before_vat | `$MITEM.getDouble("amount")` |  |  |
| vat_amount | `$MITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$MITEM.getDouble("amount")+$MITEM.getDouble("vat_amount")` |  |  |
| cur_amount | `$MITEM.getDouble("amount")` |  |  |
| cur_netamount_before_vat | `$MITEM.getDouble("amount")` |  |  |
| cur_vat_amount | `$MITEM.getDouble("vat_amount")` |  |  |
| cur_netamount_after_vat | `$MITEM.getDouble("amount")+$MITEM.getDouble("vat_amount")` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| movementtypeCode |  | `IB-01` |  |
| createbyCode | `$M.getString("createbyCode")` |  |  |
| currencyCode | `"THB"` |  |  |
| businesspartnerCode | `$MITEM.getString("businesspartnercode")` |  |  |
| businesspartnerName | `$MITEM.getString("businesspartnername")` |  |  |
| vat_businesspartnerCode | `$MITEM.getString("businesspartnercode")` |  |  |
| vat_businesspartnerName | `$MITEM.getString("businesspartnername")` |  |  |
| storagelocationCode | `$MITEM.getString("storagelocationcode")` |  |  |
| deliveryplaceCode | `$MITEM.getString("deliveryplaceCode")` |  |  |
| document_categoryCode |  | `DT-IB-01` |  |

- **ตารางลูก `ReferenceTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ExpendItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.getProperty("MaterialItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| price_per_unit | `$F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")` |  |  |
| amount | `$F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")*$ITEM.getDouble("quantity")` |  |  |
| vat_businesspartner_name | `$MITEM.getString("businesspartnername")` |  |  |
| netamount_before_vat | `$F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")*$ITEM.getDouble("quantity")` |  |  |
| vat_value | `$ITEM.getString("vat_value")` |  |  |
| vat_amount | `($ITEM.getString("vat_value").indexOf("%",0)<0)?($ITEM.getString("vat_value").trim().equals("")?0:Double.parseDouble($ITEM.getString("vat_value"))):(Double.parseDouble($ITEM.getString("vat_value").substring(0,$ITEM.getString("vat_value").indexOf("%")))*0.01*($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")*$ITEM.getDouble("quantity")))` |  |  |
| netamount_after_vat | `($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")*$ITEM.getDouble("quantity"))+(($ITEM.getString("vat_value").indexOf("%",0)<0)?($ITEM.getString("vat_value").trim().equals("")?0:Double.parseDouble($ITEM.getString("vat_value"))):(Double.parseDouble($ITEM.getString("vat_value").substring(0,$ITEM.getString("vat_value").indexOf("%")))*0.01*($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")*$ITEM.getDouble("quantity"))))` |  |  |
| handling_quantity | `$ITEM.getDouble("quantity")` |  |  |
| status |  | `1` |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| parent_date | `$M.getDate("txDate")` |  |  |
| ma_cost_per_unit | `$F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")` |  |  |
| cost_per_unit | `$F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")` |  |  |
| cost_amount | `$F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")*$ITEM.getDouble("quantity")` |  |  |
| discount_value_per_unit | `($ITEM.getString("discount_value").indexOf("%",0)<0)?($ITEM.getString("discount_value").trim().equals("")?0:(Double.parseDouble($ITEM.getString("discount_value"))/$ITEM.getDouble("quantity"))):((Double.parseDouble($ITEM.getString("discount_value").substring(0,$ITEM.getString("discount_value").indexOf("%")))*0.01*($ITEM.getDouble("quantity"))*($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")))/($ITEM.getDouble("quantity")))` |  |  |
| previous_discount_value_per_unit | `$ITEM.getDouble("total_discount_per_unit")+$ITEM.getDouble("extra_discount_per_unit")` |  |  |
| total_discount_per_unit | `($ITEM.getString("discount_value").indexOf("%",0)<0)?($ITEM.getString("discount_value").trim().equals("")?0:(Double.parseDouble($ITEM.getString("discount_value"))/$ITEM.getDouble("quantity"))):((Double.parseDouble($ITEM.getString("discount_value").substring(0,$ITEM.getString("discount_value").indexOf("%")))*0.01*($ITEM.getDouble("quantity"))*($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")))/($ITEM.getDouble("quantity")))` |  |  |
| extra_discount_per_unit |  | `0` |  |
| netamount_before_extra_discount | `$F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getDouble("standard_purchase_price")*$ITEM.getDouble("quantity")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| businesspartnerCode | `$MITEM.getString("businesspartnercode")` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| handling_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| stockstatusCode | `$ITEM.getString("stockstatusCode")` |  |  |
| storagelocationCode | `$MITEM.getString("storagelocationcode")` |  |  |
| stocktypeCode | `$ITEM.getString("stocktypeCode")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |
| base_cost_unitCode | `$ITEM.getString("order_unitCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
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
| deliveryplaceID | (ชื่อเดียวกัน) |  | Y | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceCode | (ชื่อเดียวกัน) |  | Y | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| deliveryplaceName | (ชื่อเดียวกัน) |  | Y | reference=deliveryplacedeliveryplace referenceName=deliveryplace |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=INBOUNDDELIVERYID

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
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| request_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| request_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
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
| request_personID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**SerialNumberItem** — refMasterField=INBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |

**ReferenceTaxInvoiceItem** — refMasterField=INBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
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

**DistributecostcenterItem** — refMasterField=INBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**ExpendItem** — refMasterField=INBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AttachItem** — refMasterField=INBOUNDDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
