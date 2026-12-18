# mapping GEN_AS_INITIAL_MATGROUPASASSETS

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AS_INITIAL_MATGROUPASASSETS.xml`

- จาก `-` → `Matgroupasasset`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Matgroupasasset`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| useful_life | (ชื่อเดียวกัน) |  | Y |  |
| scrap_value | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| materialgroupID | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| assetsclassID | (ชื่อเดียวกัน) |  | Y | reference=assetsclassassetsclass referenceName=assetsclass |
| assetsclassCode | (ชื่อเดียวกัน) |  | Y | reference=assetsclassassetsclass referenceName=assetsclass |
| assetsclassName | (ชื่อเดียวกัน) |  | Y | reference=assetsclassassetsclass referenceName=assetsclass |
