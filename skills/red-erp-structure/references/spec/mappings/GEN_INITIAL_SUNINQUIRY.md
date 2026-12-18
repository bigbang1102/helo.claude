# mapping GEN_INITIAL_SUNINQUIRY

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_INITIAL_SUNINQUIRY.xml`

- จาก `-` → `Suninquiry`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Suninquiry`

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
| nameID | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| nameCode | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| nameName | (ชื่อเดียวกัน) |  |  | reference=prospectprospect referenceName=prospect |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| property_consignmentID | (ชื่อเดียวกัน) |  |  | reference=propertyconsignmentpropertyconsignment referenceName=propertyconsignment |
| property_consignmentCode | (ชื่อเดียวกัน) |  |  | reference=propertyconsignmentpropertyconsignment referenceName=propertyconsignment |
| property_consignmentName | (ชื่อเดียวกัน) |  |  | reference=propertyconsignmentpropertyconsignment referenceName=propertyconsignment |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
