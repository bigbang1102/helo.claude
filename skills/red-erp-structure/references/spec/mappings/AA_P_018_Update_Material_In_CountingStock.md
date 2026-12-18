# mapping AA_P_018_Update_Material_In_CountingStock

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_018_Update_Material_In_CountingStock.xml`

- จาก `-` → `Countingstock`
- description: ÍÑ·à´¾ item CountingStock â´Â poststockmovement

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Countingstock`

- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CountingStockItem`** ← แถวต้นทาง = `QUERYDATA("SELECT c.code as material_code,c.name as material_name ,sum(a.amount) as amount ,sum(quantity) as quantity FROM poststockpoststockmovement as a left join warehousewarehouse as b on a.warehouseid=b.id left join materialmaterial as c on a.materialid=c.id where a.txdate>= ADDDATE('"+$M.getProperty("checkstock_date")+"',(DAYOFMONTH('"+$M.getProperty("checkstock_date")+"')-1)*-1) and a.txdate<='"+$M.getProperty("checkstock_date")+"' and b.code='"+$M.getProperty("warehouseCode")+"' group by a.materialid order by a.materialid ","")` 
  - กลุ่ม `1` — order-no `1` ; condition `($DESTITEM.getString("materialCode").equals($ITEM.getString("MATERIAL_CODE")))` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| total_material | `$DESTITEM.getDouble("total_material")+$ITEM.getDouble("QUANTITY")` |  |  |
| difference | `$DESTITEM.getDouble("total_material")+$ITEM.getDouble("QUANTITY")` |  |  |

- **ตารางลูก `CountingUploadItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| employee_countingID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_countingCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_countingName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_examinerID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_examinerCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_examinerName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**CountingStockItem** — refMasterField=COUNTINGSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| stock_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| stock_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| stock_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**CountingUploadItem** — refMasterField=COUNTINGSTOCKID


**reminderItem** — refMasterField=COUNTINGSTOCKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
