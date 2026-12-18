# mapping F_32_02_13_Create_STX_By_AR_List

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_32_02_13_Create_STX_By_AR_List.xml`

- จาก `-` → `Salestaxinvoice`
- data-from-expression: `red.plugin.core.MappingFunction.mappingAR_LIST_TO_STX($F, $M)`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salestaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `STX` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark |  | `AR` |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$MITEM.getString("txType")` |  |  |
| parent_refdocno | `$MITEM.getString("txNo")` |  |  |
| init_type |  | `Y` |  |
| vat_businesspartner_name | `$VC.getString("COMPANY_NAME_TH")` |  |  |
| vat_businesspartner_taxid | `$VC.getString("COMPANY_TAXID")` |  |  |
| vat_businesspartner_address | `$VC.getString("COMPANY_ADDRESS_TH1")+" "+$VC.getString("COMPANY_ADDRESS_TH2")` |  |  |
| vat_businesspartner_city | `$VC.getString("COMPANY_PROVINCE_TH")` |  |  |
| vat_businesspartner_zipcode | `$VC.getString("COMPANY_ZIPCODE_TH")` |  |  |
| vat_businesspartner_country | `$VC.getString("COMPANY_COUNTRY_TH")` |  |  |
| vat_businesspartner_tel | `$VC.getString("COMPANY_TEL")` |  |  |
| tax_netamount_before_vat | `$MITEM.getDouble("tax_netamount_before_vat")` |  |  |
| deposit_before_vat | `$MITEM.getDouble("deposit_before_vat")` |  |  |
| netamount_before_vat | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| tax_vat_amount | `$MITEM.getDouble("tax_vat_amount")` |  |  |
| deposit_vat | `$MITEM.getDouble("deposit_vat")` |  |  |
| vat_amount | `$MITEM.getDouble("vat_amount")` |  |  |
| tax_netamount_after_vat | `$MITEM.getDouble("tax_netamount_after_vat")` |  |  |
| deposit_after_vat | `$MITEM.getDouble("deposit_after_vat")` |  |  |
| netamount_after_vat | `$MITEM.getDouble("netamount_after_vat")` |  |  |
| vat_type | `$MITEM.getInt("vat_type")` |  |  |
| businesspartner_name | `$MITEM.getString("vat_businesspartner_name")` |  |  |
| businesspartner_taxid | `$MITEM.getString("vat_businesspartner_taxid")` |  |  |
| customer_vatbranch | `$MITEM.getString("businesspartner_vatbranch")` |  |  |
| businesspartner_address | `$MITEM.getString("vat_businesspartner_address")` |  |  |
| businesspartner_city | `$MITEM.getString("vat_businesspartner_city")` |  |  |
| businesspartner_zipcode | `$MITEM.getString("vat_businesspartner_zipcode")` |  |  |
| businesspartner_country | `$MITEM.getString("businesspartner_country")` |  |  |
| businesspartner_tel | `$MITEM.getString("vat_businesspartner_tel")` |  |  |
| old_before_vat | `$MITEM.getDouble("old_before_vat")` |  |  |
| before_vat | `$MITEM.getDouble("before_vat")` |  |  |
| outletCode | `$MITEM.getString("outletCode")` |  |  |
| branchCode | `$MITEM.getString("branchCode")` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($MITEM.{"txType"}, "STX" , $MITEM.{"movementtypeCode"})` |  |  |
| vat_branchCode | `$F.getModel("BranchFacade", $MITEM.getString("branchCode")).getString("businessplaceCode")` |  |  |
| taxinvoice_vendorCode | `$VC.getString("COMPANY_CODE")` |  |  |
| taxinvoice_customerCode | `$MITEM.getString("vat_businesspartnerCode")` |  |  |
| storagelocationtoCode | `$MITEM.getString("storagelocationtoCode")` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $MITEM.{"document_categoryCode"})` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$MITEM.getREDModels("TostxmaterialItem")` 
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
| vat_amount | `$ITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| pay_status |  | `1` |  |
| settlement_status |  | `1` |  |
| cn_status |  | `1` |  |
| billing_status |  | `1` |  |
| tax_netamount_before_vat | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| tax_vat_amount | `$ITEM.getDouble("vat_amount")` |  |  |
| tax_netamount_after_vat | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| flow_refdoctype | `$MITEM.getString("txType")` |  |  |
| flow_refdocno | `$MITEM.getString("txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getString("detailOrderNo")` |  |  |
| vat_rate | `$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0` |  |  |
| undo_status |  | `1` |  |
| price_reference | `$ITEM.getString("price_reference")` |  |  |
| discount_reference | `$ITEM.getString("discount_reference")` |  |  |
| tag_price | `$ITEM.getDouble("tag_price")` |  |  |
| tag_price_reference | `$ITEM.getString("tag_price_reference")` |  |  |
| st_cost_per_unit | `$ITEM.getDouble("st_cost_per_unit")` |  |  |
| ma_cost_per_unit | `$ITEM.getDouble("ma_cost_per_unit")` |  |  |
| cost_per_unit | `$ITEM.getDouble("cost_per_unit")` |  |  |
| cost_amount | `$ITEM.getDouble("cost_amount")` |  |  |
| ext_str1 | `$ITEM.getString("ext_str1")` |  |  |
| ext_str2 | `$ITEM.getString("ext_str2 ")` |  |  |
| ext_str3 | `$ITEM.getString("ext_str3")` |  |  |
| ext_str4 | `$ITEM.getString("ext_str4")` |  |  |
| ext_str5 | `$ITEM.getString("ext_str5")` |  |  |
| reference_price | `$ITEM.getDouble("reference_price")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |
| ref_materialCode | `$ITEM.getString("ref_materialCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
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
| vat_branchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=SALESTAXINVOICEID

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
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**DepositItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**BillingItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
