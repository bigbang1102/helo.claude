# mapping SS_Initial_Soupchangetable_From_Saleorder

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Initial_Soupchangetable_From_Saleorder.xml`

- จาก `-` → `Saleorderupdate`
- description: SS_Initial_Saleorderupdate_From_Saleorder

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Saleorderupdate`

- **ตารางลูก `MaterialappendItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialorderItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select if(j.code is null,'', j.code) as outletcode,b.detailorderno, b.status, b.quantity, b.price_per_unit, b.amount, c.code as materialcode, c.name as materialname, if(d.code is null, '', d.code) as kitchenCode, if(d.name is null, '', d.name) as kitchenName, if(e.code is not null, e.code, '') as order_unitcode, if(e.name is not null, e.name, '') as order_unitname, b.description , b.netamount_before_vat, b.vat_amount, b.netamount_after_vat, b.discount_value , i.txtype as internal_refdoctype, i.txno as internal_refdocno, i.txdate as internal_refdocdate from saleordersaleorder a left join saleordersaleordermaterialitem b on a.id=b.saleorderid left join materialmaterial c on b.materialid=c.id left join kitchenkitchen d on b.kitchenid=d.id left join unitofmeasureunitofmeasure e on b.order_unitid=e.id left join saleorderupdatesaleorderupdate f on b.flow_refdocno=f.txno left join saleorderupdatesaleorderupdatematerialappenditem g on f.id=g.saleorderupdateid and b.flow_refdetailorderno=g.detailorderno left join pdopdomaterialitem h on f.txno=h.flow_refdocno and g.detailorderno=h.flow_refdetailorderno left join pdopdo i on h.pdoid=i.id left join outletoutlet j on j.id=b.outletid where a.txno='"+$M.getProperty("flow_refdocno")+"' order by b.detailorderno ","")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$RESULT.getProperty("detailOrderNo")` |  |  |
| quantity | `$RESULT.getProperty("quantity")` |  |  |
| price_per_unit | `$RESULT.getProperty("price_per_unit")` |  |  |
| amount | `$RESULT.getProperty("amount")` |  |  |
| discount_value | `$RESULT.getProperty("discount_value")` |  |  |
| netamount_before_vat | `$RESULT.getProperty("netamount_before_vat")` |  |  |
| vat_amount | `$RESULT.getProperty("vat_amount")` |  |  |
| netamount_after_vat | `$RESULT.getProperty("netamount_after_vat")` |  |  |
| internal_refdoctype | `$RESULT.getProperty("internal_refdoctype")==null?"":$RESULT.getProperty("internal_refdoctype")` |  |  |
| internal_refdocno | `$RESULT.getProperty("internal_refdocno")==null?"":$RESULT.getProperty("internal_refdocno")` |  |  |
| internal_refdocdate | `$RESULT.getProperty("internal_refdocdate")==null?"":$RESULT.getProperty("internal_refdocdate")` |  |  |
| materialCode | `$RESULT.getProperty("materialCode")` |  |  |
| materialName | `$RESULT.getProperty("materialName")` |  |  |
| order_unitCode | `$RESULT.getProperty("order_unitCode")` |  |  |
| order_unitName | `$RESULT.getProperty("order_unitName")` |  |  |
| outletCode | `$RESULT.getProperty("outletcode")` |  |  |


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

**MaterialorderItem** — refMasterField=SALEORDERUPDATEID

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

**MaterialappendItem** — refMasterField=SALEORDERUPDATEID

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
