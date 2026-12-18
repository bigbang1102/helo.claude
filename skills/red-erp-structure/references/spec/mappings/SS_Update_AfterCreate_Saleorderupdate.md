# mapping SS_Update_AfterCreate_Saleorderupdate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Update_AfterCreate_Saleorderupdate.xml`

- จาก `-` → `Saleorderupdate`
- description: SS_Update_AfterCreate_Saleorderupdate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Saleorderupdate`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `GETSUMVALUE($M.{"MaterialappendItem"} , "amount" )` |  |  |
| netamount_before_vat | `GETSUMVALUE($M.getProperty("MaterialappendItem") , "amount" )` |  |  |
| netamount_after_vat | `GETSUMVALUE($M.getProperty("MaterialappendItem") , "amount" )` |  |  |

- **ตารางลูก `MaterialappendItem`** ← แถวต้นทาง = `QUERYDATA("select b.detailOrderNo, c.code as materialcode, if(e.code is not null, e.code, '') as order_unitcode, if(f.code is not null, f.code, '') as kitchencode, if(g.code is not null, g.code, '') as warehousecode from saleorderupdatesaleorderupdate a left join saleorderupdatesaleorderupdatematerialappenditem b on a.id=b.saleorderupdateid left join materialmaterial c on b.materialid=c.id left join materialsubgroupmaterialsubgroup d on c.materialsubgroupid=d.id left join unitofmeasureunitofmeasure e on c.baseunitid=e.id left join kitchenkitchen f on c.kitchenid=f.id left join warehousewarehouse g on f.warehouseid=g.id where a.txno='" + $M.getProperty("txNo") + "' order by b.detailorderno ", "")` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailOrderNo=$ITEM.detailOrderNo")` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| order_unitCode | `$ITEM.getProperty("order_unitCode")` |  |  |
| kitchenCode | `$ITEM.getProperty("kitchenCode")` |  |  |

- **ตารางลูก `MaterialorderItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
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
