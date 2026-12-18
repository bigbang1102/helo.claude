# mapping SS_Initial_Rvvoid_From_Saleorder

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Initial_Rvvoid_From_Saleorder.xml`

- จาก `-` → `Rvvoid`
- description: SS_Initial_Rvvoid_From_Saleorder

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Rvvoid`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| internal_refdoctype | `"Rv"` |  |  |
| internal_refdocno | `$F.getModel("RvFacade","txtype=Rv,flow_refdocno="+$M.getProperty("flow_refdocno")).getProperty("txNo")` |  |  |
| internal_refdocdate | `$M.getProperty("txDate")` |  |  |

- **ตารางลูก `MaterialItem`** ← จาก `MaterialItem` 
  - กลุ่ม `1` — order-no `1` ; condition `$ITEM.getInt("detailOrderNo")==$DESTITEM.getInt("detailOrderNo")` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| internal_refdoctype | `"Rv"` |  |  |
| internal_refdocno | `$F.getModel("RvFacade","txtype=Rv,flow_refdocno="+$M.getProperty("flow_refdocno")).getProperty("txNo")` |  |  |
| internal_refdocdate | `$M.getProperty("txDate")` |  |  |
| status | `"void"` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**MaterialItem** — refMasterField=RVVOIDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
