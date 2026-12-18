# mapping GEN_MM_INITIAL_MATERIALSUBGROUP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MM_INITIAL_MATERIALSUBGROUP.xml`

- จาก `-` → `Materialsubgroup`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Materialsubgroup`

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
| materialgroupID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| mainmaterialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| mainmaterialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| mainmaterialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| kitchenID | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenCode | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenName | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
