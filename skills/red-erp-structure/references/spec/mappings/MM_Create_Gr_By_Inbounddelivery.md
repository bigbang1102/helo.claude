# mapping MM_Create_Gr_By_Inbounddelivery

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/MM_Create_Gr_By_Inbounddelivery.xml`

- จาก `-` → `Gr`
- description: MM_Create_Gr_By_Inbounddelivery

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gr`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Gr"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdocdate | `$M.{"txDate"}` |  |  |
| amount | `$M.{"amount"}` |  |  |
| exchangerate | `$M.{"exchangerate"}` |  |  |
| fixrate | `$M.{"fixrate"}` |  |  |
| after_exchange_amount | `$M.{"after_exchange_amount"}` |  |  |
| currencyCode | `$M.{"currencyCode"}` |  |  |
| vendorCode | `$M.{"vendorCode"}` |  |  |

- **ตารางลูก `ChangeStateItem`** ← แถวต้นทาง = `$M.{"ChangeStateItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdoctype | `$ITEM.{"refdoctype"}` |  |  |
| refdocno | `$ITEM.{"refdocno"}` |  |  |
| refdocdate | `$ITEM.{"refdocdate"}` |  |  |
| change_date | `$ITEM.{"change_date"}` |  |  |
| change_time | `$ITEM.{"change_time"}` |  |  |
| change_status | `$ITEM.{"change_status"}` |  |  |
| remark | `$ITEM.{"remark"}` |  |  |
| action_byCode | `$ITEM.{"action_byCode"}` |  |  |
| action_byName | `$ITEM.{"action_byName"}` |  |  |

- **ตารางลูก `PrintItem`** ← แถวต้นทาง = `$M.{"PrintItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| copy_number | `$ITEM.{"copy_number"}` |  |  |
| printing_date | `$ITEM.{"printing_date"}` |  |  |
| printing_time | `$ITEM.{"printing_time"}` |  |  |
| print_status | `$ITEM.{"print_status"}` |  |  |
| print_byCode | `$ITEM.{"print_byCode"}` |  |  |
| print_byName | `$ITEM.{"print_byName"}` |  |  |

- **ตารางลูก `TransportItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select b.detailorderno, b.price, j.code as base_cost_unitCode, j.name as base_cost_unitName,b.quantity,b.barcode,b.batchno,b.serialno,b.weight,b.status,b.remark,b.price,b.netamount_before_vat,b.amount,b.exchangerate,b.fixrate ,b.after_exchange_amount,b.keep_in_warehouse ,b.base_cost_quantity,b.base_cost_price,c.code as materialCode,c.name as materialName,e.code as order_unitCode,e.name as order_unitName,f.code as materialtypeCode,f.name as materialtypeName,i.code as warehouseCode,i.name as warehouseName,k.code as stocktypeCode,k.name as stocktypeName,l.code as movementtypeCode,l.name as movementtypeName,m.code as base_cost_unitCode,m.name as base_cost_unitName from inbounddeliveryinbounddelivery a left join inbounddeliveryinbounddeliverymaterialitem b on a.id=b.inbounddeliveryid left join materialmaterial c on b.materialid=c.id left join unitofmeasureunitofmeasure e on b.order_unitid=e.id left join materialtypematerialtype f on b.materialtypeid=f.id left join warehousewarehouse i on b.warehouseid=i.id left join unitofmeasureunitofmeasure j on c.base_cost_unitid=j.id left join stocktypestocktype k on b.stocktypeid=k.id left join movementtypemovementtype l on b.movementtypeid=l.id left join unitofmeasureunitofmeasure m on b.base_cost_unitid=m.id where a.txno='" + $M.getProperty("txNo") + "' and c.do_gr='Y' and b.is_asset='N' ","")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$RESULT.{"quantity"}` |  |  |
| barcode | `$RESULT.{"barcode"}` |  |  |
| batchno | `$RESULT.{"batchno"}` |  |  |
| serialno | `$RESULT.{"serialno"}` |  |  |
| weight | `$RESULT.{"weight"}` |  |  |
| status | `$RESULT.{"status"}` |  |  |
| remark | `$RESULT.{"remark"}` |  |  |
| price | `$RESULT.{"price"}` |  |  |
| amount | `$RESULT.{"amount"}` |  |  |
| exchangerate | `$RESULT.{"exchangerate"}` |  |  |
| fixrate | `$RESULT.{"fixrate"}` |  |  |
| after_exchange_amount | `$RESULT.{"after_exchange_amount"}` |  |  |
| netamount_before_vat | `$RESULT.{"netamount_before_vat"}` |  |  |
| keep_in_warehouse | `$RESULT.{"keep_in_warehouse"}` |  |  |
| base_cost_quantity | `$RESULT.{"base_cost_quantity"}` |  |  |
| base_cost_price | `$RESULT.{"base_cost_price"}` |  |  |
| materialCode | `$RESULT.{"materialCode"}` |  |  |
| materialName | `$RESULT.{"materialName"}` |  |  |
| order_unitCode | `($RESULT.{"order_unitCode"}==null\|\|$RESULT.{"order_unitCode"}.equals("")?$RESULT.{"base_cost_unitCode"}:$RESULT.{"order_unitCode"})` |  |  |
| materialtypeCode | `$RESULT.{"materialtypeCode"}` |  |  |
| materialtypeName | `$RESULT.{"materialtypeName"}` |  |  |
| warehouseCode | `$RESULT.{"warehouseCode"}` |  |  |
| warehouseName | `$RESULT.{"warehouseName"}` |  |  |
| stocktypeCode | `$RESULT.{"stocktypeCode"}` |  |  |
| stocktypeName | `$RESULT.{"stocktypeName"}` |  |  |
| movementtypeCode | `$RESULT.{"movementtypeCode"}` |  |  |
| movementtypeName | `$RESULT.{"movementtypeName"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| materialtypeID | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| valuationclassID | (ชื่อเดียวกัน) |  |  | reference=valuationclassvaluationclass referenceName=valuationclass |
| valuationclassCode | (ชื่อเดียวกัน) |  |  | reference=valuationclassvaluationclass referenceName=valuationclass |
| valuationclassName | (ชื่อเดียวกัน) |  |  | reference=valuationclassvaluationclass referenceName=valuationclass |
| valuationareaID | (ชื่อเดียวกัน) |  |  | reference=valuationareavaluationarea referenceName=valuationarea |
| valuationareaCode | (ชื่อเดียวกัน) |  |  | reference=valuationareavaluationarea referenceName=valuationarea |
| valuationareaName | (ชื่อเดียวกัน) |  |  | reference=valuationareavaluationarea referenceName=valuationarea |
| requisition_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| requisition_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| requisition_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| requisitionerID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| requisitionerCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| requisitionerName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| batchprofileID | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| batchprofileCode | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| batchprofileName | (ชื่อเดียวกัน) |  |  | reference=batchprofilebatchprofile referenceName=batchprofile |
| serialprofileID | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileCode | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileName | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**ChangeStateItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| action_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| action_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| action_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PrintItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| print_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**TransportItem** — refMasterField=GRID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transportID | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportCode | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportName | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
