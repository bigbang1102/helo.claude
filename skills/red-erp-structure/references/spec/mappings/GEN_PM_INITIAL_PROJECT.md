# mapping GEN_PM_INITIAL_PROJECT

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PM_INITIAL_PROJECT.xml`

- จาก `-` → `Project`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Project`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `EmployeeItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| percent_progress | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| task_typeID | (ชื่อเดียวกัน) |  |  | reference=tasktypetasktype referenceName=tasktype |
| task_typeCode | (ชื่อเดียวกัน) |  |  | reference=tasktypetasktype referenceName=tasktype |
| task_typeName | (ชื่อเดียวกัน) |  |  | reference=tasktypetasktype referenceName=tasktype |
| project_typeID | (ชื่อเดียวกัน) |  | Y | reference=projecttypeprojecttype referenceName=projecttype |
| project_typeCode | (ชื่อเดียวกัน) |  | Y | reference=projecttypeprojecttype referenceName=projecttype |
| project_typeName | (ชื่อเดียวกัน) |  | Y | reference=projecttypeprojecttype referenceName=projecttype |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| test_personID | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| test_personCode | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| test_personName | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| responsible_personID | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| responsible_personCode | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| responsible_personName | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |

**EmployeeItem** — refMasterField=PROJECTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
