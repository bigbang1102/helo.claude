# mapping GEN_HR_RUNSCHEDULEWORK_001

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_HR_RUNSCHEDULEWORK_001.xml`

- จาก `-` → `Runschedulework`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Runschedulework`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| remark | `red.plugin.hr.HrDAO.runTimeAttandance($M.getProperty("txNo"),$M.getProperty("txType"),$M.getProperty("datelist"))` |  |  |

- **ตารางลูก `EmployeeItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| patternworkdayID | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| patternworkdayCode | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |
| patternworkdayName | (ชื่อเดียวกัน) |  |  | reference=patternworkdaypatternworkday referenceName=patternworkday |

**EmployeeItem** — refMasterField=RUNSCHEDULEWORKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
