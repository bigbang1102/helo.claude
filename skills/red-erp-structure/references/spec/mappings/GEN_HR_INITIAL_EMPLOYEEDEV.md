# mapping GEN_HR_INITIAL_EMPLOYEEDEV

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_HR_INITIAL_EMPLOYEEDEV.xml`

- จาก `-` → `Employeedev`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Employeedev`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `TrainingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ComputerskillItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TalentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TraingworkingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `LanguageItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| employeeID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |

**TalentItem** — refMasterField=EMPLOYEEDEVID


**ComputerskillItem** — refMasterField=EMPLOYEEDEVID


**TrainingItem** — refMasterField=EMPLOYEEDEVID


**LanguageItem** — refMasterField=EMPLOYEEDEVID


**TraingworkingItem** — refMasterField=EMPLOYEEDEVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| courseID | (ชื่อเดียวกัน) |  |  | reference=coursecourse referenceName=course |
| courseCode | (ชื่อเดียวกัน) |  |  | reference=coursecourse referenceName=course |
| courseName | (ชื่อเดียวกัน) |  |  | reference=coursecourse referenceName=course |
| lecturerID | (ชื่อเดียวกัน) |  |  | reference=lecturerlecturer referenceName=lecturer |
| lecturerCode | (ชื่อเดียวกัน) |  |  | reference=lecturerlecturer referenceName=lecturer |
| lecturerName | (ชื่อเดียวกัน) |  |  | reference=lecturerlecturer referenceName=lecturer |
| locationID | (ชื่อเดียวกัน) |  |  | reference=trainingplacetrainingplace referenceName=trainingplace |
| locationCode | (ชื่อเดียวกัน) |  |  | reference=trainingplacetrainingplace referenceName=trainingplace |
| locationName | (ชื่อเดียวกัน) |  |  | reference=trainingplacetrainingplace referenceName=trainingplace |
