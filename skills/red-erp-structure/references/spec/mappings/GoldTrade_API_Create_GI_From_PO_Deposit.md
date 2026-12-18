# mapping GoldTrade_API_Create_GI_From_PO_Deposit

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GoldTrade_API_Create_GI_From_PO_Deposit.xml`

- จาก `-` → `Gi`
- data-from-expression: `QUERYDATA("select a.txtype, a.txno, c.txtype as flow_refdoctype, c.txno as flow_refdocno, c.movementtypecode as flow_movementtypecode, c.document_categorycode as flow_document_categorycode, b.txtype as parent_refdoctype, b.txno as parent_refdocno, b.txdate, c.movementtypecode, c.refdocno, b.refdocdate, b.external_refdoctype, b.external_refdocno, b.internal_refdoctype, b.internal_refdocno, b.remark, c.vat_businesspartnercode, c.vat_businesspartner_name, c.vat_businesspartner_vatbranch, c.vat_businesspartner_address, c.vat_businesspartner_city, c.vat_businesspartner_country, c.vat_businesspartner_zipcode, c.vat_businesspartner_taxid, c.vat_businesspartner_tel, c.businesspartnercode, c.businesspartner_vatbranch, c.businesspartner_address, c.businesspartner_city, c.businesspartner_country, c.businesspartner_zipcode, c.businesspartner_taxid, c.businesspartner_tel, c.vat_type, b.amount, b.netamount_before_vat, b.vat_amount, b.netamount_after_vat, c.branchcode, c.storagelocationcode, c.departmentcode, b.createbycode from doccontroldoccontrol a left join popo b on a.parent_refdoctype=b.txtype and a.parent_refdocno=b.txno left join gdgd c on b.external_refdoctype=c.external_refdoctype and c.status<>'cancel' where a.txno='"+$M.getProperty("txNo")+"'","")`
- description: Create_GI_From_PO_Deposit

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gi`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `GI` |  |
| txDate | `$MITEM.getDate("txdate")` |  |  |
| refDocNo | `$MITEM.getString("refdocno")` |  |  |
| refDocDate | `$MITEM.getDate("refdocdate")` |  |  |
| remark | `$MITEM.getString("remark")` |  |  |
| flow_refdoctype | `$MITEM.getString("flow_refdoctype")` |  |  |
| flow_refdocno | `$MITEM.getString("flow_refdocno")` |  |  |
| parent_refdoctype | `$MITEM.getString("parent_refdoctype")` |  |  |
| parent_refdocno | `$MITEM.getString("parent_refdocno")` |  |  |
| distribute_cost |  | `Y` |  |
| init_type |  | `Y` |  |
| external_refdoctype | `$MITEM.getString("flow_refdoctype")` |  |  |
| external_refdocno | `$MITEM.getString("flow_refdocno")` |  |  |
| businesspartner_taxid | `$MITEM.getString("businesspartner_taxid")` |  |  |
| businesspartner_vatbranch | `$MITEM.getString("businesspartner_vatbranch")` |  |  |
| businesspartner_address | `$MITEM.getString("businesspartner_address ")` |  |  |
| businesspartner_city | `$MITEM.getString("businesspartner_city")` |  |  |
| businesspartner_zipcode | `$MITEM.getString("businesspartner_zipcode")` |  |  |
| businesspartner_country | `$MITEM.getString("businesspartner_country")` |  |  |
| businesspartner_tel | `$MITEM.getString("businesspartner_tel")` |  |  |
| vat_businesspartner_name | `$MITEM.getString("vat_businesspartner_name")` |  |  |
| vat_businesspartner_taxid | `$MITEM.getString("vat_businesspartner_taxid")` |  |  |
| vat_businesspartner_vatbranch | `$MITEM.getString("vat_businesspartner_vatbranch")` |  |  |
| vat_businesspartner_address | `$MITEM.getString("vat_businesspartner_address")` |  |  |
| vat_businesspartner_city | `$MITEM.getString("vat_businesspartner_city")` |  |  |
| vat_businesspartner_zipcode | `$MITEM.getString("vat_businesspartner_zipcode")` |  |  |
| vat_businesspartner_country | `$MITEM.getString("vat_businesspartner_country")` |  |  |
| vat_businesspartner_tel | `$MITEM.getString("vat_businesspartner_tel ")` |  |  |
| vat_type | `$MITEM.getInt("vat_type")` |  |  |
| amount | `$MITEM.getDouble("amount")` |  |  |
| netamount_before_vat | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `$MITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$MITEM.getDouble("netamount_after_vat")` |  |  |
| cost_amount | `$MITEM.getDouble("netamount_before_vat")` |  |  |
| branchCode | `$MITEM.getString("branchCode")` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($MITEM.{"flow_refdoctype"}, "GI" , $MITEM.{"flow_movementtypeCode"})` |  |  |
| createbyCode | `$MITEM.getString("createbycode")` |  |  |
| businesspartnerCode | `$MITEM.getString("businesspartnerCode")` |  |  |
| vat_businesspartnerCode | `$MITEM.getString("vat_businesspartnerCode")` |  |  |
| storagelocationCode | `$MITEM.getString("storagelocationCode")` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($MITEM.{"flow_refdoctype"}, "", "GI" , $MITEM.{"flow_document_categorycode"})` |  |  |
| departmentCode | `$MITEM.getString("departmentCode")` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SerialNumberItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `QUERYDATA("select c.txtype, c.txno, e.detailorderno, d.quantity, e.price_per_unit, ifnull(round(d.quantity*e.price_per_unit,5),0) as amount, e.materialcode, e.order_unitcode, e.storagelocationcode, e.stocktypecode, e.stockstatuscode, e.itemcategorycode ,e.costing_model, ifnull(e.cost_per_unit,0) as cost_per_unit, ifnull(round(d.quantity*e.cost_per_unit,5),0) as cost_amount from doccontroldoccontrol a left join popo b on a.parent_refdoctype=b.txtype and a.parent_refdocno=b.txno left join gdgd c on b.external_refdoctype=c.external_refdoctype and c.status<>'cancel' left join popomaterialitem d on b.id=d.poid left join gdgdmaterialitem e on c.id=e.gdid and d.detailorderno=e.detailorderno where a.txno='"+$M.getProperty("txNo")+"'","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| flow_refdoctype | `$ITEM.getString("txtype")` |  |  |
| flow_refdocno | `$ITEM.getString("txno")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("detailorderno")` |  |  |
| price_per_unit | `$ITEM.getDouble("price_per_unit")` |  |  |
| amount | `$ITEM.getDouble("amount")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("amount")` |  |  |
| vat_amount |  | `0` |  |
| netamount_after_vat | `$ITEM.getDouble("amount")` |  |  |
| costing_model | `$ITEM.getString("costing_model")` |  |  |
| cost_per_unit | `$ITEM.getDouble("cost_per_unit")` |  |  |
| cost_amount | `$ITEM.getDouble("cost_amount")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| storagelocationCode | `$ITEM.getString("storagelocationCode")` |  |  |
| stocktypeCode | `$ITEM.getString("stocktypeCode")` |  |  |
| stockstatusCode | `$ITEM.getString("stockstatusCode")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |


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
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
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

**MaterialItem** — refMasterField=GIID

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

**AttachItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**DistributecostcenterItem** — refMasterField=GIID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**SerialNumberItem** — refMasterField=GIID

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

**DistributeprofitcenterItem** — refMasterField=GIID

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
