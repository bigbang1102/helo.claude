# mapping GEN_CR_INITIAL_ACTIVITYSTEP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_ACTIVITYSTEP.xml`

- จาก `-` → `Activitystep`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Activitystep`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| activityinappID | (ชื่อเดียวกัน) |  |  | reference=activityinappactivityinapp referenceName=activityinapp |
| activityinappCode | (ชื่อเดียวกัน) |  |  | reference=activityinappactivityinapp referenceName=activityinapp |
| activityinappName | (ชื่อเดียวกัน) |  |  | reference=activityinappactivityinapp referenceName=activityinapp |
| activitygroupID | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| activitygroupCode | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
| activitygroupName | (ชื่อเดียวกัน) |  |  | reference=activitygroupactivitygroup referenceName=activitygroup |
