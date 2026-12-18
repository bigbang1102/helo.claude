# mapping GEN_SUN_INITIAL_SLATERMS

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SUN_INITIAL_SLATERMS.xml`

- จาก `-` → `Slaterms`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Slaterms`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `SLATopicItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| proceduregroupID | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| proceduregroupCode | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| proceduregroupName | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |

**SLATopicItem** — refMasterField=SLATERMSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| slatopic1ID | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slatopic1Code | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slatopic1Name | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slavalue1ID | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slavalue1Code | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slavalue1Name | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slatopic2ID | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slatopic2Code | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slatopic2Name | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slavalue2ID | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slavalue2Code | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slavalue2Name | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slatopic3ID | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slatopic3Code | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slatopic3Name | (ชื่อเดียวกัน) |  |  | reference=slatopicslatopic referenceName=slatopic |
| slavalue3ID | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slavalue3Code | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
| slavalue3Name | (ชื่อเดียวกัน) |  |  | reference=slavalueslavalue referenceName=slavalue |
