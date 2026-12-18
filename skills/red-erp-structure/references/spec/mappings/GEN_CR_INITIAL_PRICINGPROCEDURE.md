# mapping GEN_CR_INITIAL_PRICINGPROCEDURE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_PRICINGPROCEDURE.xml`

- จาก `-` → `Pricingprocedure`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Pricingprocedure`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `CalculationtypeItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**CalculationtypeItem** — refMasterField=PRICINGPROCEDUREID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| conditiongroupID | (ชื่อเดียวกัน) |  |  | reference=conditiongroupconditiongroup referenceName=conditiongroup |
| conditiongroupCode | (ชื่อเดียวกัน) |  |  | reference=conditiongroupconditiongroup referenceName=conditiongroup |
| conditiongroupName | (ชื่อเดียวกัน) |  |  | reference=conditiongroupconditiongroup referenceName=conditiongroup |
