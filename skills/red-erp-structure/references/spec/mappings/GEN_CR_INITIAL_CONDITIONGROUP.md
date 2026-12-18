# mapping GEN_CR_INITIAL_CONDITIONGROUP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_CONDITIONGROUP.xml`

- จาก `-` → `Conditiongroup`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Conditiongroup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `SequenceItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| conditiontypeID | (ชื่อเดียวกัน) |  |  | reference=conditiontypeconditiontype referenceName=conditiontype |
| conditiontypeCode | (ชื่อเดียวกัน) |  |  | reference=conditiontypeconditiontype referenceName=conditiontype |
| conditiontypeName | (ชื่อเดียวกัน) |  |  | reference=conditiontypeconditiontype referenceName=conditiontype |

**SequenceItem** — refMasterField=CONDITIONGROUPID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| conditionmasterID | (ชื่อเดียวกัน) |  |  | reference=conditionmasterconditionmaster referenceName=conditionmaster |
| conditionmasterCode | (ชื่อเดียวกัน) |  |  | reference=conditionmasterconditionmaster referenceName=conditionmaster |
| conditionmasterName | (ชื่อเดียวกัน) |  |  | reference=conditionmasterconditionmaster referenceName=conditionmaster |
