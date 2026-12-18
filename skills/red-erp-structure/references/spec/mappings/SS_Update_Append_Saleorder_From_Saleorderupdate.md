# mapping SS_Update_Append_Saleorder_From_Saleorderupdate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Update_Append_Saleorder_From_Saleorderupdate.xml`

- จาก `-` → `Saleorder`
- description: SS_Update_Saleorder_From_Saleorderupdate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Saleorder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `$P.getDouble("amount")+$M.getDouble("amount")` |  |  |
| netamount_before_vat | `$P.getDouble("netamount_before_vat")+$M.getDouble("netamount_before_vat")` |  |  |
| netamount_after_vat | `$P.getDouble("netamount_after_vat")+$M.getDouble("netamount_after_vat")` |  |  |
| outletCode | `$M.getDouble("outletCode")` |  |  |

- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DiscountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select ifnull(i.code,'')as outletcode,h.code as salebomcode,h.name as salebomname,b.detailorderno, c.code as materialcode, b.remark, b.quantity, b.price_per_unit, b.amount, b.netamount_before_vat, b.vat_rate, b.vat_amount, b.netamount_after_vat, b.description, b.seat, if(d.code is not null, d.code, '') as warehouseCode , if(e.code is not null, e.code, '') as order_unitCode, if(f.code is not null, f.code, '') as kitchenCode from saleorderupdatesaleorderupdate a left join saleorderupdatesaleorderupdatematerialappenditem b on a.id=b.saleorderupdateid left join materialmaterial c on b.materialid=c.id left join materialsubgroupmaterialsubgroup d on c.materialsubgroupid=d.id left join unitofmeasureunitofmeasure e on c.baseunitid=e.id left join kitchenkitchen f on c.kitchenid=f.id left join warehousewarehouse g on f.warehouseid=g.id left join salebomsalebom h on b.salebomid=h.id left join outletoutlet i on i.id=b.outletid where a.txno='" + $M.getProperty("txNo") + "' and b.status<>'cancel'","")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$RESULT.getDouble("quantity")` |  |  |
| price_per_unit | `$RESULT.getDouble("price_per_unit")` |  |  |
| amount | `$RESULT.getDouble("amount")` |  |  |
| netamount_before_vat | `$RESULT.getDouble("netamount_before_vat")` |  |  |
| netamount_after_vat | `$RESULT.getDouble("netamount_before_vat")` |  |  |
| status |  | `new_order` |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| flow_refdocdate | `$M.getDate("txDate")` |  |  |
| flow_refdetailorderno | `$RESULT.getInt("detailOrderNo")` |  |  |
| description | `$RESULT.getProperty("description")` |  |  |
| seat | `$RESULT.getInt("seat")` |  |  |
| payment_status |  | `1` |  |
| materialCode | `$RESULT.getProperty("materialCode")` |  |  |
| order_unitCode | `$RESULT.getProperty("order_unitCode")` |  |  |
| kitchenCode | `$RESULT.getProperty("kitchenCode")` |  |  |
| salebomCode | `$RESULT.getProperty("salebomcode")==null?"":$RESULT.getProperty("salebomcode")` |  |  |
| salebomName | `$RESULT.getProperty("salebomname")==null?"":$RESULT.getProperty("salebomname")` |  |  |
| outletCode | `$RESULT.getProperty("outletCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| shiftID | (ชื่อเดียวกัน) |  |  | reference=shiftshift referenceName=shift |
| shiftCode | (ชื่อเดียวกัน) |  |  | reference=shiftshift referenceName=shift |
| shiftName | (ชื่อเดียวกัน) |  |  | reference=shiftshift referenceName=shift |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| officerID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| officerCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| officerName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| salemanID | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanCode | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanName | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| kitchenID | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenCode | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenName | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| salebomID | (ชื่อเดียวกัน) |  |  | reference=salebomsalebom referenceName=salebom |
| salebomCode | (ชื่อเดียวกัน) |  |  | reference=salebomsalebom referenceName=salebom |
| salebomName | (ชื่อเดียวกัน) |  |  | reference=salebomsalebom referenceName=salebom |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |

**DiscountItem** — refMasterField=SALEORDERID


**PaymentItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| creditcardbankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
