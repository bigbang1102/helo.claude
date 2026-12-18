# mapping F_32_02_15_Create_AR5_By_OB5_List

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_32_02_15_Create_AR5_By_OB5_List.xml`

- จาก `-` → `Ar`
- data-from-expression: `red.plugin.core.MappingFunction.mappingOB_LIST_TO_AR($F, $M)`
- description: ÊÃéÒ§ AR 5¨Ò¡ OB5 áºº ¨Ñ´¡ÅØèÁ

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Ar`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `($M.getString("flow_refdoctype").equals("OB")?"AR4":"AR5")` |  |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark | `($M.getString("flow_refdoctype").equals("OB")?$M.getString("remark"):($M.getString("remark").equals("")?"เนื่องจากสินค้าไม่ตรงตามสั่ง":$M.getString("remark")))` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$MITEM.getString("txType")` |  |  |
| parent_refdocno | `$MITEM.getString("txNo")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| role_destination |  | `autoaction` |  |
| vat_type | `$MITEM.getString("vat_type")` |  |  |
| init_type |  | `Y` |  |
| internal_refdoctype |  | `Sell-In` |  |
| businesspartner_taxid | `$MITEM.getString("vat_businesspartner_taxid")` |  |  |
| businesspartner_vatbranch | `$MITEM.getString("businesspartner_vatbranch")` |  |  |
| businesspartner_address | `$MITEM.getString("vat_businesspartner_address")` |  |  |
| businesspartner_city | `$MITEM.getString("vat_businesspartner_city")` |  |  |
| businesspartner_zipcode | `$MITEM.getString("vat_businesspartner_zipcode")` |  |  |
| businesspartner_country | `$MITEM.getString("businesspartner_country")` |  |  |
| businesspartner_tel | `$MITEM.getString("vat_businesspartner_tel")` |  |  |
| vat_businesspartner_name | `$VC.getString("COMPANY_NAME_TH")` |  |  |
| vat_businesspartner_taxid | `$VC.getString("COMPANY_TAXID")` |  |  |
| vat_businesspartner_vatbranch | `$MITEM.getString("businesspartner_vatbranch")` |  |  |
| vat_businesspartner_address | `$VC.getString("COMPANY_ADDRESS_TH1")+" "+$VC.getString("COMPANY_ADDRESS_TH2")` |  |  |
| vat_businesspartner_city | `$VC.getString("COMPANY_PROVINCE_TH")` |  |  |
| vat_businesspartner_zipcode | `$VC.getString("COMPANY_ZIPCODE_TH")` |  |  |
| vat_businesspartner_country | `$VC.getString("COMPANY_COUNTRY_TH")` |  |  |
| vat_businesspartner_tel | `$VC.getString("COMPANY_TEL")` |  |  |
| amount | `$MITEM.getDouble("amount")` |  |  |
| arap_netamount_before_vat | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| deposit_before_vat | `$MITEM.getDouble("deposit_before_vat")` |  |  |
| netamount_before_vat | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| arap_vat | `$MITEM.getDouble("vat_amount")` |  |  |
| deposit_vat | `$MITEM.getDouble("deposit_vat")` |  |  |
| vat_amount | `$MITEM.getDouble("vat_amount")` |  |  |
| arap_netamount_after_vat | `$MITEM.getDouble("netamount_after_vat")` |  |  |
| deposit_after_vat | `$MITEM.getDouble("deposit_after_vat")` |  |  |
| netamount_after_vat | `$MITEM.getDouble("netamount_after_vat")` |  |  |
| outletCode | `$MITEM.getString("outletCode")` |  |  |
| branchCode | `$MITEM.getString("branchCode")` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.getString("flow_refdoctype"), ($M.getString("flow_refdoctype").equals("OB")?"AR4":"AR5"), $MITEM.{"movementtypeCode"})` |  |  |
| createbyCode | `$M.getString("createbyCode")` |  |  |
| currencyCode | `$MITEM.getString("currencyCode")` |  |  |
| businesspartnerCode | `$MITEM.{"vat_businesspartnerCode"}` |  |  |
| payer_businesspartnerCode | `$MITEM.{"vat_businesspartnerCode"}` |  |  |
| vat_businesspartnerCode | `$MITEM.{"vat_businesspartnerCode"}` |  |  |
| storagelocationtoCode | `$MITEM.getString("storagelocationtoCode")` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.getString("flow_refdoctype"), "", ($M.getString("flow_refdoctype").equals("OB")?"AR4":"AR5"), $MITEM.{"document_categoryCode"})` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BillingItem`** ← แถวต้นทาง = `red.plugin.core.CoreFunction.sumGroupByMainMaterial("price_per_unit,order_unitCode,discount_value,vat_value", "quantity,amount,netamount_before_vat,vat_amount,netamount_after_vat",$MITEM.getREDModels("ToarmaterialItem"))` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| material_description | `$ITEM.{"materialCode"}+ " "+$ITEM.{"materialName"}` |  |  |
| quantity | `$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| discount_value | `$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |
| itemcategoryCode |  | `IC_001` |  |

- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReturnPaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceTaxInvoiceItem`** ← แถวต้นทาง = `$MITEM.getREDModels("ToarrefTaxInvoiceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `$ITEM.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$ITEM.{"flow_refdocno"}` |  |  |
| taxinvoice_txno | `$ITEM.{"taxinvoice_txno"}` |  |  |
| taxinvoice_txdate | `$ITEM.{"taxinvoice_txdate"}` |  |  |
| refdetailorderno | `$ITEM.{"refdetailorderno"}` |  |  |
| quantity | `$ITEM.{"quantity"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| cn_amount | `$ITEM.{"cn_amount"}` |  |  |
| cn_used_amount | `$ITEM.{"cn_used_amount"}` |  |  |
| cn_used_status | `$ITEM.{"cn_used_status"}` |  |  |
| cn_balance | `$ITEM.{"cn_balance"}` |  |  |
| settlement_amount | `$ITEM.{"settlement_amount"}` |  |  |
| settlement_status | `$ITEM.{"settlement_status"}` |  |  |
| remark | `$ITEM.{"remark"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| st_cost_per_unit | `$ITEM.{"st_cost_per_unit"}` |  |  |
| ma_cost_per_unit | `$ITEM.{"ma_cost_per_unit"}` |  |  |
| cost_per_unit | `$ITEM.{"cost_per_unit"}` |  |  |
| cost_amount | `$ITEM.{"cost_amount"}` |  |  |
| cn_qty | `$ITEM.{"cn_qty"}` |  |  |
| cn_qty_status | `$ITEM.{"cn_qty_status"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| discount_reference | `$ITEM.{"discount_reference"}` |  |  |
| discount_value | `$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}` |  |  |
| reference_price | `$ITEM.{"reference_price"}` |  |  |
| doc_qty | `$ITEM.{"doc_qty"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |

- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceItem`** ← แถวต้นทาง = `$MITEM.getREDModels("ToarmaterialItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| price_per_unit | `$ITEM.getDouble("price_per_unit")` |  |  |
| amount | `$ITEM.getDouble("amount")` |  |  |
| discount_value | `$ITEM.getString("discount_value")` |  |  |
| discount_amount | `$ITEM.getDouble("discount_amount")` |  |  |
| extra_discount_amount | `$ITEM.getDouble("extra_discount_amount")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| vat_value | `$ITEM.getString("vat_value")` |  |  |
| vat_amount | `$ITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| status |  | `1` |  |
| flow_refdoctype | `$ITEM.getString("h_txType")` |  |  |
| flow_refdocno | `$ITEM.getString("h_txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| price_reference | `$ITEM.getString("price_reference")` |  |  |
| discount_reference | `$ITEM.getString("discount_reference")` |  |  |
| tag_price | `$ITEM.getDouble("tag_price")` |  |  |
| tag_price_reference | `$ITEM.getString("tag_price_reference")` |  |  |
| st_cost_per_unit | `$ITEM.getDouble("st_cost_per_unit")` |  |  |
| ma_cost_per_unit | `$ITEM.getDouble("ma_cost_per_unit")` |  |  |
| cost_per_unit | `$ITEM.getDouble("cost_per_unit")` |  |  |
| cost_amount | `$ITEM.getDouble("cost_amount")` |  |  |
| reference_price_reference | `$ITEM.getString("reference_price_reference")` |  |  |
| reference_price | `$ITEM.getDouble("reference_price")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |
| outletCode | `$MITEM.getString("outletCode")` |  |  |

- **ตารางลูก `PrepaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$MITEM.getREDModels("ToarmaterialItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| discount_value | `$ITEM.{"discount_value"}==null?"":$ITEM.{"discount_value"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}==null?0:$ITEM.{"discount_amount"}` |  |  |
| extra_discount_amount | `$ITEM.{"extra_discount_amount"}==null?0:$ITEM.{"extra_discount_amount"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| status |  | `1` |  |
| settlement_status |  | `1` |  |
| flow_refdoctype | `$ITEM.{"h_txType"}` |  |  |
| flow_refdocno | `$ITEM.{"h_txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| handling_quantity | `$ITEM.{"handling_quantity"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}` |  |  |
| itemcategoryCode |  | `IC_001` |  |
| ref_materialCode | `QUERYDATA("select mainmaterialcode from materialmaterial a,materialgroupmaterialgroup b where a.materialgroupid=b.id and a.code='"+$ITEM.getString("materialCode")+ "' order by b.id desc limit 1","").size()==1?((Model)QUERYDATA("select mainmaterialcode from materialmaterial a,materialgroupmaterialgroup b where a.materialgroupid=b.id and a.code='"+$ITEM.getString("materialCode")+ "' order by b.id desc limit 1","").get(0)).getProperty("mainmaterialcode"):""` |  |  |

- **ตารางลูก `CreditNoteItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_address | (ชื่อเดียวกัน) |  | Y |  |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**ReferenceTaxInvoiceItem** — refMasterField=ARID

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

**PrepaidItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| refdetailorderno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**DepositItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**InvoiceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**BillingItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**WitholdingTaxItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_departmentID | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentCode | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentName | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**CreditNoteItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**ReturnPaymentItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymedium_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**AttachItem** — refMasterField=ARID


**ReferenceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| distributionchannelID | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelCode | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelName | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| saleorganizationID | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationCode | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationName | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| divisionID | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionCode | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionName | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**DistributeprofitcenterItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
