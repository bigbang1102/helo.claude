# mapping SS_Create_Pdo_By_Saleorderupdate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Create_Pdo_By_Saleorderupdate.xml`

- จาก `-` → `Pdo`
- data-from-expression: `$M.{"MaterialappendItem"}.groupBy("kitchenCode","amount")`
- description: SS_Create_Pdo_By_Saleorderupdate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Pdo`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Pdo` |  |
| parent_refdoctype | `$M.getProperty("txType")` |  |  |
| parent_refdocno | `$M.getProperty("txNo")` |  |  |
| parent_refdocdate | `$M.getProperty("txDate")` |  |  |
| parent_orderdoctype | `$M.getProperty("flow_refdoctype")` |  |  |
| parent_orderdocno | `$M.getProperty("flow_refdocno")` |  |  |
| parent_orderdocdate | `$M.getProperty("flow_refdocdate")` |  |  |
| kitchenCode | `$MITEM.getProperty("kitchenCode")` |  |  |

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select h.code as salebomcode,h.name as salebomname,b.detailorderno, b.quantity as order_quantity, b.description, b.seat, c.code as materialCode, if(d.code is not null, d.code, '') as order_unitCode , if(e.code is not null, e.code, '') as warehouseCode from saleorderupdatesaleorderupdate a left join saleorderupdatesaleorderupdatematerialappenditem b on a.id=b.saleorderupdateid left join materialmaterial c on b.materialid=c.id left join unitofmeasureunitofmeasure d on c.baseunitid=d.id left join materialsubgroupmaterialsubgroup e on c.materialsubgroupid=e.id left join kitchenkitchen f on c.kitchenid=f.id left join warehousewarehouse g on f.warehouseid=g.id left join salebomsalebom h on b.salebomid=h.id where a.txno='"+ $M.getProperty("txNo")+"' and f.code='" + $MITEM.getProperty("kitchenCode") + "' ","")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| flow_refdetailorderno | `$RESULT.getProperty("DETAILORDERNO")` |  |  |
| order_quantity | `$RESULT.getProperty("ORDER_QUANTITY")` |  |  |
| description | `$RESULT.getProperty("DESCRIPTION")` |  |  |
| seat | `$RESULT.getProperty("SEAT")` |  |  |
| materialCode | `$RESULT.getProperty("MATERIALCODE")` |  |  |
| order_unitCode | `$RESULT.getProperty("ORDER_UNITCODE")` |  |  |
| salebomCode | `$RESULT.getProperty("SALEBOMCODE")==null?"":$RESULT.getProperty("SALEBOMCODE")` |  |  |
| salebomName | `$RESULT.getProperty("SALEBOMNAME")==null?"":$RESULT.getProperty("SALEBOMNAME")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| kitchenID | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenCode | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenName | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |

**MaterialItem** — refMasterField=PDOID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| salebomID | (ชื่อเดียวกัน) |  |  | reference=salebomsalebom referenceName=salebom |
| salebomCode | (ชื่อเดียวกัน) |  |  | reference=salebomsalebom referenceName=salebom |
| salebomName | (ชื่อเดียวกัน) |  |  | reference=salebomsalebom referenceName=salebom |
