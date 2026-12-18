# mapping GEN_SD_INITIAL_AGREEMENTGROUP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_INITIAL_AGREEMENTGROUP.xml`

- จาก `-` → `Agreementgroup`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Agreementgroup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `SequenceItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| agreementtypeID | (ชื่อเดียวกัน) |  |  | reference=agreementtypeagreementtype referenceName=agreementtype |
| agreementtypeCode | (ชื่อเดียวกัน) |  |  | reference=agreementtypeagreementtype referenceName=agreementtype |
| agreementtypeName | (ชื่อเดียวกัน) |  |  | reference=agreementtypeagreementtype referenceName=agreementtype |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**SequenceItem** — refMasterField=AGREEMENTGROUPID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| agreementmasterID | (ชื่อเดียวกัน) |  |  | reference=agreementmasteragreementmaster referenceName=agreementmaster |
| agreementmasterCode | (ชื่อเดียวกัน) |  |  | reference=agreementmasteragreementmaster referenceName=agreementmaster |
| agreementmasterName | (ชื่อเดียวกัน) |  |  | reference=agreementmasteragreementmaster referenceName=agreementmaster |
