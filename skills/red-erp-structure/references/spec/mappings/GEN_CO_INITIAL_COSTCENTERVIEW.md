# mapping GEN_CO_INITIAL_COSTCENTERVIEW

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CO_INITIAL_COSTCENTERVIEW.xml`

- จาก `-` → `Costcenterview`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Costcenterview`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| costcentergroup_rootID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcentergroup_rootCode | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcentergroup_rootName | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
