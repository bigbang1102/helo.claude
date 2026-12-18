# mapping SS_Update_Tablematerial_Status_Notuse

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Update_Tablematerial_Status_Notuse.xml`

- จาก `-` → `Tablematerial`
- description: SS_Update_Tablematerial_Status_InUse

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Tablematerial`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| tablestatus |  | `N` |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| zonetableID | (ชื่อเดียวกัน) |  |  | reference=zonetablezonetable referenceName=zonetable |
| zonetableCode | (ชื่อเดียวกัน) |  |  | reference=zonetablezonetable referenceName=zonetable |
| zonetableName | (ชื่อเดียวกัน) |  |  | reference=zonetablezonetable referenceName=zonetable |
