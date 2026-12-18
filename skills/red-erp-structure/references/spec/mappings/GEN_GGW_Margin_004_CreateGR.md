# mapping GEN_GGW_Margin_004_CreateGR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_Margin_004_CreateGR.xml`

- จาก `-` → `Gr`
- description: create GR By Margin

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gr`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"GR"` |  |  |
| txDate | `$M.getDate("margin_cust_date")` |  |  |
| remark | `$M.{"remark"}==null?"":$M.{"remark"}` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| init_type |  | `Y` |  |
| businesspartner_taxid | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("taxid"):""` |  |  |
| businesspartner_vatbranch | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("branchno"):""` |  |  |
| businesspartner_address | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("address"):""` |  |  |
| businesspartner_city | `QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("city"):""` |  |  |
| businesspartner_zipcode | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("zipcode"):""` |  |  |
| businesspartner_country | `QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("country"):""` |  |  |
| businesspartner_tel | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("phone"):""` |  |  |
| vat_businesspartner_name | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("name"):""` |  |  |
| vat_businesspartner_taxid | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("taxid"):""` |  |  |
| vat_businesspartner_vatbranch | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("branchno"):""` |  |  |
| vat_businesspartner_address | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("address"):""` |  |  |
| vat_businesspartner_city | `QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("city"):""` |  |  |
| vat_businesspartner_zipcode | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("zipcode"):""` |  |  |
| vat_businesspartner_country | `QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,IF"+"NULL(city,'') as city,zipcode,IFN"+"ULL(country,'') as country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("country"):""` |  |  |
| vat_businesspartner_tel | `QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").size()!=0?((Model)QUERYDATA("SELECT name,taxid,branchno,address,city,zipcode,country,phone from businesspartnerbusinesspartner where code='"+$M.getString("businesspartnerCode")+"'","").get(0)).getString("phone"):""` |  |  |
| vat_type | `0` |  |  |
| amount | `GETSUMVALUE($M.getProperty("GrItem"), "cost_amount")` |  |  |
| netamount_before_vat | `GETSUMVALUE($M.getProperty("GrItem"), "cost_amount")` |  |  |
| netamount_after_vat | `GETSUMVALUE($M.getProperty("GrItem"), "cost_amount")` |  |  |
| cost_amount | `GETSUMVALUE($M.getProperty("GrItem"), "cost_amount")` |  |  |
| branchCode | `(((Model)QUERYDATA("select branchcode from ggwkyccorporationggwkyccorporation where businesspartner_code='"+$M.getProperty("businesspartnerCode")+"'","").get(0)).getString("branchcode")!=null?((Model)QUERYDATA("select branchcode from ggwkyccorporationggwkyccorporation where businesspartner_code='"+$M.getProperty("businesspartnerCode")+"'","").get(0)).getString("branchcode"):"")` |  |  |
| movementtypeCode | `$M.getString("isvendor").equals("Y")?("GR-47"):("GR-44")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| currencyCode | `($M.getString("currencyCode")==null \|\| $M.getString("currencyCode").equals("")) ?$VG.getProperty("STANDARD_CURRENCY"):$M.getString("currencyCode")` |  |  |
| businesspartnerCode | `$M.{"businesspartnerCode"}` |  |  |
| vat_businesspartnerCode | `$M.{"businesspartnerCode"}` |  |  |
| storagelocationCode | `(((Model)QUERYDATA("select b.storagelocationCode from ggwcustomermarginggwcustomermargin a inner join ggwcustomermarginggwcustomermargingritem b on a.id=b.ggwcustomermarginid where a.txno='"+$M.getProperty("txNo")+"' order by b.detailorderno limit 1","").get(0)).getString("storagelocationCode")!=null?((Model)QUERYDATA("select b.storagelocationCode from ggwcustomermarginggwcustomermargin a inner join ggwcustomermarginggwcustomermargingritem b on a.id=b.ggwcustomermarginid where a.txno='"+$M.getProperty("txNo")+"' order by b.detailorderno limit 1","").get(0)).getString("storagelocationCode"):"")` |  |  |
| document_categoryCode | `$M.getString("isvendor").equals("Y")?("DT-GR-47"):("DT-GR-44")` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `(Models)$M.{"GrItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("gold_qty")` |  |  |
| handling_quantity | `$ITEM.getDouble("gold_qty")` |  |  |
| status |  | `1` |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailOrderNo")` |  |  |
| price_per_unit | `$ITEM.getDouble("price_per_unit")` |  |  |
| amount | `$ITEM.getDouble("cost_amount")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("cost_amount")` |  |  |
| vat_value | `"0.00%"` |  |  |
| vat_amount | `0` |  |  |
| netamount_after_vat | `$ITEM.getDouble("cost_amount")` |  |  |
| costing_model | `$F.{"MaterialtypeFacade",$F.{"MaterialgroupFacade",$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getProperty("materialgroupCode")}.getProperty("materialtypeCode")}.getProperty("costing_model")` |  |  |
| cost_per_unit | `$ITEM.getString("goldtype").equals("9999")?$ITEM.getDouble("cost_per_unit"):$ITEM.getDouble("goldprice")` |  |  |
| cost_amount | `$ITEM.getDouble("cost_amount")` |  |  |
| quantity2 | `$ITEM.getDouble("quantity2")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")==null?"":$ITEM.getString("order_unitCode")` |  |  |
| handling_unitCode | `$ITEM.getString("order_unitCode")==null?"":$ITEM.getString("order_unitCode")` |  |  |
| storagelocationCode | `$ITEM.getString("storagelocationCode")` |  |  |
| stocktypeCode | `$ITEM.getString("stocktypeCode")==null?"":$ITEM.getString("stocktypeCode")` |  |  |
| stockstatusCode | `$ITEM.getString("stockstatusCode")==null?"":$ITEM.getString("stockstatusCode")` |  |  |
| itemcategoryCode | `"IC_001"` |  |  |
| weight_unitCode | `$ITEM.getString("weight_unitCode")==null?"":$ITEM.getString("weight_unitCode")` |  |  |
| order_unit2Code | `$ITEM.getString("order_unit2Code")==null?"":$ITEM.getString("order_unit2Code")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `MaterialtypeFacade`: `costing_model`
- `MaterialgroupFacade`: `materialtypeCode`
- `MaterialFacade`: `materialgroupCode`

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
