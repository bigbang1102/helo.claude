# mapping F_19_11_CreateGR_From_Transfer

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_19_11_CreateGR_From_Transfer.xml`

- จาก `-` → `Gr`
- description: create GR By IB

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gr`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"GR"` |  |  |
| txDate | `$VG.getString("GEN_MM_001_GR_TXDATE_BY_SOURCE").equals("Y")?$M.{"txDate"}:CURRENTDATE()` |  |  |
| remark | `$M.{"MaterialItem"}.size()>0?((Model)($M.{"MaterialItem"}.get(0))).getProperty("remark"):""` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| businesspartner_taxid | `$VC.getString("COMPANY_TAXID")` |  |  |
| businesspartner_vatbranch | `$VC.getString("VAT_BRANCH")` |  |  |
| businesspartner_address | `$VC.getString("COMPANY_ADDRESS_TH1")+" "+$VC.getString("COMPANY_ADDRESS_TH2")` |  |  |
| businesspartner_city | `$VC.getString("COMPANY_PROVINCE_TH")` |  |  |
| businesspartner_zipcode | `$VC.getString("COMPANY_ZIPCODE_TH")` |  |  |
| businesspartner_country | `$VC.getString("COMPANY_COUNTRY_TH")` |  |  |
| businesspartner_tel | `$VC.getString("COMPANY_TEL")` |  |  |
| vat_businesspartner_name | `$VC.getString("COMPANY_NAME_TH")` |  |  |
| vat_businesspartner_taxid | `$VC.getString("COMPANY_TAXID")` |  |  |
| vat_businesspartner_vatbranch | `$VC.getString("VAT_BRANCH")` |  |  |
| vat_businesspartner_address | `$VC.getString("COMPANY_ADDRESS_TH1")+" "+$VC.getString("COMPANY_ADDRESS_TH2")` |  |  |
| vat_businesspartner_city | `$VC.getString("COMPANY_PROVINCE_TH")` |  |  |
| vat_businesspartner_zipcode | `$VC.getString("COMPANY_ZIPCODE_TH")` |  |  |
| vat_businesspartner_country | `$VC.getString("COMPANY_COUNTRY_TH")` |  |  |
| vat_businesspartner_tel | `$VC.getString("COMPANY_TEL")` |  |  |
| vat_type | `QUERYDATA("select b.vat_type from transferstocktransferstock a inner join outbounddeliveryoutbounddelivery b on b.txno=a.refdocno and b.status<>'cancel' where a.txno='"+$M.getString("txNo")+"' order by b.id desc limit 1","").size()==1?((Model)QUERYDATA("select b.vat_type from transferstocktransferstock a inner join outbounddeliveryoutbounddelivery b on b.txno=a.refdocno and b.status<>'cancel' where a.txno='"+$M.getString("txNo")+"' order by b.id desc limit 1","").get(0)).getProperty("vat_type"):2` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.getString("txType"), "GR" , $M.getString("movementtypeCode"))` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| businesspartnerCode | `QUERYDATA("select b.businesspartnercode from transferstocktransferstock a left join saleordersaleorder b on a.parent_refdocno=b.txno where a.txno='"+$M.getString("txNo")+"' limit 1","").size()==1?(((Model)QUERYDATA("select b.businesspartnercode from transferstocktransferstock a left join saleordersaleorder b on a.parent_refdocno=b.txno where a.txno='"+$M.getString("txNo")+"' limit 1","").get(0)).getProperty("businesspartnercode")):($VC.getString("COMPANY_CODE"))` |  |  |
| vat_businesspartnerCode | `QUERYDATA("select b.businesspartnercode from transferstocktransferstock a left join saleordersaleorder b on a.parent_refdocno=b.txno where a.txno='"+$M.getString("txNo")+"' limit 1","").size()==1?(((Model)QUERYDATA("select b.businesspartnercode from transferstocktransferstock a left join saleordersaleorder b on a.parent_refdocno=b.txno where a.txno='"+$M.getString("txNo")+"' limit 1","").get(0)).getProperty("businesspartnercode")):($VC.getString("COMPANY_CODE"))` |  |  |
| storagelocationCode | `$M.getString("storagelocation_toCode")` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GR" , $M.{"document_categoryCode"})` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** ← แถวต้นทาง = `(Models)$M.{"SerialNumberItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| serialnumber | `$ITEM.getString("serialnumber")` |  |  |
| status_SerialNumber | `$ITEM.getString("status_SerialNumber")==null?"2":$ITEM.getString("status_SerialNumber")` |  |  |
| flow_refdoctype | `$ITEM.getDouble("receive_quantity") !=0?$M.getString("txType"):null` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getString("detailOrderNo")` |  |  |
| weight | `$ITEM.getDouble("weight")` |  |  |
| price | `$ITEM.getDouble("price")` |  |  |
| ref_orderkey | `$ITEM.getInt("ref_orderkey")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| weightunitCode | `$ITEM.getString("weightunitCode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("receive_quantity")` |  |  |
| handling_quantity | `$ITEM.getDouble("receive_quantity")` |  |  |
| status |  | `1` |  |
| remark | `$ITEM.getDouble("receive_quantity")!=0 && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdate($M.getString("movementtypeCode"),$ITEM.getString("itemcategoryCode"),$ITEM.getString("stocktypeCode"))?$ITEM.{"remark"}:null` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| price_per_unit | `$ITEM.getDouble("cost_per_unit")` |  |  |
| amount | `$ITEM.getDouble("receive_quantity")==0?0:$ITEM.getDouble("cost_per_unit")*$ITEM.getDouble("receive_quantity")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("receive_quantity")==0?0:$ITEM.getDouble("cost_per_unit")*$ITEM.getDouble("receive_quantity")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("receive_quantity")==0?0:$ITEM.getDouble("cost_per_unit")*$ITEM.getDouble("receive_quantity")` |  |  |
| costing_model | `$ITEM.getString("costing_model")` |  |  |
| st_cost_per_unit | `$ITEM.getDouble("st_cost_per_unit")` |  |  |
| ma_cost_per_unit | `$ITEM.getDouble("ma_cost_per_unit")` |  |  |
| wa_cost_per_unit | `$ITEM.getDouble("wa_cost_per_unit")` |  |  |
| fifo_cost_per_unit | `$ITEM.getDouble("fifo_cost_per_unit")` |  |  |
| lifo_cost_per_unit | `$ITEM.getDouble("lifo_cost_per_unit")` |  |  |
| cost_per_unit | `$ITEM.getDouble("cost_per_unit")` |  |  |
| cost_amount | `$ITEM.getDouble("cost_amount")` |  |  |
| ma_cost_storage_per_unit | `($F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem")!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem").size()>0) && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]")!=null ? $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]").getProperty("ma_cost_storage_per_unit"): $ITEM.getDouble("ma_cost_per_unit")` |  |  |
| cost_storage_per_unit | `($F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem")!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem").size()>0) && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]")!=null ? $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]").getProperty("cost_storage_per_unit"): $ITEM.getDouble("cost_per_unit")` |  |  |
| cost_storage_amount | `($F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem")!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem").size()>0) && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]")!=null ? $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]").getProperty("cost_storage_amount"): $ITEM.getDouble("cost_amount")` |  |  |
| ref_orderkey | `$ITEM.getInt("ref_orderkey")` |  |  |
| quantity2 | `$ITEM.getString("receive_quantity2")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| batchnumberCode | `$ITEM.getString("batchnumberCode")==null?"":$ITEM.getString("batchnumberCode")` |  |  |
| handling_unitCode | `$ITEM.getString("handling_unitCode")` |  |  |
| storagelocationCode | `$ITEM.getString("to_storagelocationCode")` |  |  |
| storagelocationName | `$ITEM.getString("to_storagelocationName")` |  |  |
| stocktypeCode | `$ITEM.getString("stocktypeCode")` |  |  |
| stockstatusCode | `$ITEM.getString("to_stockstatusCode")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |
| weight_unitCode | `$ITEM.getString("weight_unitCode")` |  |  |
| serialnumberCode | `$ITEM.getString("serialnumberCode")==null?"":$ITEM.getString("serialnumberCode")` |  |  |
| base_cost_unitCode | `$ITEM.getString("base_cost_unitCode")` |  |  |
| order_unit2Code | `$ITEM.getString("order_unit2Code")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `GiFacade`: `flow_refdocno`, `flow_refdocno`, `MaterialItem`, `"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem")!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem").size()>`, `flow_refdocno`, `MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]`, `flow_refdocno`, `ma_cost_storage_per_unit`, `flow_refdetailorderno`, `flow_refdocno`, `flow_refdocno`, `MaterialItem`, `"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem")!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem").size()>`, `flow_refdocno`, `MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]`, `flow_refdocno`, `cost_storage_per_unit`, `flow_refdetailorderno`, `flow_refdocno`, `flow_refdocno`, `MaterialItem`, `"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem")!=null && $F.{"GiFacade","flow_refdocno="+$M.getString("txNo")}.getProperty("MaterialItem").size()>`, `flow_refdocno`, `MaterialItem[flow_refdetailorderno="+$ITEM.{"detailOrderNo"}+"]`, `flow_refdocno`, `cost_storage_amount`, `flow_refdetailorderno`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| stocktypeID | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  | Y | reference=stocktypestocktype referenceName=stocktype |
| stockstatusID | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  | Y | reference=stockstatusstockstatus referenceName=stockstatus |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AttachItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**SerialNumberItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| weightunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**DistributecostcenterItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| costcenterviewID | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewName | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**DistributeprofitcenterItem** — refMasterField=GRID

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
