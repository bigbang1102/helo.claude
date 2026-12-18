# mapping GEN_HR_INITIAL_PAYROLLPERIOD

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_HR_INITIAL_PAYROLLPERIOD.xml`

- จาก `-` → `Payrollperiod`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Payrollperiod`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `EmployeetypeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PeriodItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**EmployeetypeItem** — refMasterField=PAYROLLPERIODID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| employeetypeID | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| employeetypeCode | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |
| employeetypeName | (ชื่อเดียวกัน) |  |  | reference=employeetypeemployeetype referenceName=employeetype |

**PeriodItem** — refMasterField=PAYROLLPERIODID

