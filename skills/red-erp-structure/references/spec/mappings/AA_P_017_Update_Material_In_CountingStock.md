# mapping AA_P_017_Update_Material_In_CountingStock

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_017_Update_Material_In_CountingStock.xml`

- จาก `-` → `Countingstock`
- description: ÍÑ¾à´· item CountingStock ¨Ò¡ poststocksummary

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Countingstock`

- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CountingStockItem`** ← แถวต้นทาง = `QUERYDATA("select d.code as baseunit_code,c.code as material_code,c.name as material_name,sum(openamount) as total_openamount,sum(openquantity) as total_openquantity ,b.code as warehouse_code,b.name as warehouse_name from poststockpoststocksummary as a left join warehousewarehouse as b on a.warehouseid=b.id left join materialmaterial as c on a.materialid=c.id left join unitofmeasureunitofmeasure as d on c.baseunitid=D.id where a.processyear = year('"+$M.getProperty("checkstock_date")+"') and a.processmonth = month('"+$M.getProperty("checkstock_date")+"') and b.code='"+$M.getProperty("warehouseCode")+"' group by a.materialid order by a.materialid","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| total_material | `$ITEM.getDouble("TOTAL_OPENQUANTITY")` |  |  |
| total_count | `0` |  |  |
| difference | `$ITEM.getDouble("TOTAL_OPENQUANTITY")` |  |  |
| status_counting | `"N"` |  |  |
| materialCode | `$ITEM.getString("MATERIAL_CODE")` |  |  |
| stock_unitCode | `$ITEM.getString("BASEUNIT_CODE")` |  |  |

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
