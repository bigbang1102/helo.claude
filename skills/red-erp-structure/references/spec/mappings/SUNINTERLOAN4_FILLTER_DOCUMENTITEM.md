# mapping SUNINTERLOAN4_FILLTER_DOCUMENTITEM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SUNINTERLOAN4_FILLTER_DOCUMENTITEM.xml`

- จาก `-` → `Suninterloan4`
- description: SUNINTERLOAN4_FILLTER_DOCUMENTITEM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Suninterloan4`

- **ตารางลูก `documentprivate`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select b.work_i_1 , b.work_i_2 from suninterloan3suninterloan3 a left join suninterloan3suninterloan3documentprivate b on a.id = b.suninterloan3id where a.txno = '"+$M.getProperty("flowrefdocno")+"' and b.work_i_2 = 'A'" ,"")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| work_i_1 | `$RESULT.getProperty("work_i_1")` |  |  |
| work_i_2 | `$RESULT.getProperty("work_i_2")` |  |  |

- **ตารางลูก `documentproperty`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select b.work_i_1 , b.work_i_2 from suninterloan3suninterloan3 a left join suninterloan3suninterloan3documentproperty b on a.id = b.suninterloan3id where a.txno = '"+$M.getProperty("flowrefdocno")+"' and b.work_i_2 = 'A'" ,"")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| work_i_1 | `$RESULT.getProperty("work_i_1")` |  |  |
| work_i_2 | `$RESULT.getProperty("work_i_2")` |  |  |

- **ตารางลูก `documentbank`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select b.work_i_1 , b.work_i_2 from suninterloan3suninterloan3 a left join suninterloan3suninterloan3documentbank b on a.id = b.suninterloan3id where a.txno = '"+$M.getProperty("flowrefdocno")+"' and b.work_i_2 = 'A'" ,"")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| work_i_1 | `$RESULT.getProperty("work_i_1")` |  |  |
| work_i_2 | `$RESULT.getProperty("work_i_2")` |  |  |

- **ตารางลูก `documentoffice`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select b.work_i_1 , b.work_i_2 from suninterloan3suninterloan3 a left join suninterloan3suninterloan3documentoffice b on a.id = b.suninterloan3id where a.txno = '"+$M.getProperty("flowrefdocno")+"' and b.work_i_2 = 'A'" ,"")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| work_i_1 | `$RESULT.getProperty("work_i_1")` |  |  |
| work_i_2 | `$RESULT.getProperty("work_i_2")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_name | (ชื่อเดียวกัน) |  | Y |  |
| work_1 | (ชื่อเดียวกัน) |  | Y |  |
| cus_name_sale_surID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**documentbank** — refMasterField=SUNINTERLOAN4ID


**documentoffice** — refMasterField=SUNINTERLOAN4ID


**documentprivate** — refMasterField=SUNINTERLOAN4ID


**documentproperty** — refMasterField=SUNINTERLOAN4ID

