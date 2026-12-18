# mapping GEN_HR_INITIAL_POSITION

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_HR_INITIAL_POSITION.xml`

- จาก `-` → `Position`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Position`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `WelfareItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `KpitopicItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `KpilevelItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `RolepositionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CompetencyItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| comander_position1ID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| comander_position1Code | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| comander_position1Name | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| comander_position2ID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| comander_position2Code | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| comander_position2Name | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| departmentID | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |

**WelfareItem** — refMasterField=POSITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| welfareID | (ชื่อเดียวกัน) |  |  | reference=welfarewelfare referenceName=welfare |
| welfareCode | (ชื่อเดียวกัน) |  |  | reference=welfarewelfare referenceName=welfare |
| welfareName | (ชื่อเดียวกัน) |  |  | reference=welfarewelfare referenceName=welfare |

**CompetencyItem** — refMasterField=POSITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| competencyID | (ชื่อเดียวกัน) |  |  | reference=competencycompetency referenceName=competency |
| competencyCode | (ชื่อเดียวกัน) |  |  | reference=competencycompetency referenceName=competency |
| competencyName | (ชื่อเดียวกัน) |  |  | reference=competencycompetency referenceName=competency |

**KpilevelItem** — refMasterField=POSITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| kpilevelID | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelCode | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelName | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |

**KpitopicItem** — refMasterField=POSITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| kpilevelID | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelCode | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpilevelName | (ชื่อเดียวกัน) |  |  | reference=kpilevelkpilevel referenceName=kpilevel |
| kpitopicID | (ชื่อเดียวกัน) |  |  | reference=kpitopickpitopic referenceName=kpitopic |
| kpitopicCode | (ชื่อเดียวกัน) |  |  | reference=kpitopickpitopic referenceName=kpitopic |
| kpitopicName | (ชื่อเดียวกัน) |  |  | reference=kpitopickpitopic referenceName=kpitopic |

**RolepositionItem** — refMasterField=POSITIONID

