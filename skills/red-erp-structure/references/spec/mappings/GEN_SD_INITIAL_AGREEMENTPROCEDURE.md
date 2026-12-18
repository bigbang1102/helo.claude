# mapping GEN_SD_INITIAL_AGREEMENTPROCEDURE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_INITIAL_AGREEMENTPROCEDURE.xml`

- จาก `-` → `Agreementprocedure`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Agreementprocedure`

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

**CalculationtypeItem** — refMasterField=AGREEMENTPROCEDUREID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| agreementgroupID | (ชื่อเดียวกัน) |  |  | reference=agreementgroupagreementgroup referenceName=agreementgroup |
| agreementgroupCode | (ชื่อเดียวกัน) |  |  | reference=agreementgroupagreementgroup referenceName=agreementgroup |
| agreementgroupName | (ชื่อเดียวกัน) |  |  | reference=agreementgroupagreementgroup referenceName=agreementgroup |
