# mapping GEN_SOP_INITIAL_SOPCENTERVIEW

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SOP_INITIAL_SOPCENTERVIEW.xml`

- จาก `-` → `Sopcenterview`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Sopcenterview`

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
| sopcentergroup_rootID | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| sopcentergroup_rootCode | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| sopcentergroup_rootName | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
