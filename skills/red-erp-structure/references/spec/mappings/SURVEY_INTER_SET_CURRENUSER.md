# mapping SURVEY_INTER_SET_CURRENUSER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SURVEY_INTER_SET_CURRENUSER.xml`

- จาก `-` → `Surveyquestionsinter`
- data-from-expression: `QUERYDATA("select code , name , username from employeeemployee where name = '"+$M.getProperty("cus_name_saleName")+"'" ,"")`
- description: SURVEY_INTER_SET_CURRENUSER

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Surveyquestionsinter`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| cus_name_saleCode | `$MITEM.getProperty("CODE")` |  |  |
| cus_name_saleName | `$MITEM.getProperty("NAME")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_code | (ชื่อเดียวกัน) |  | Y |  |
| cus_name | (ชื่อเดียวกัน) |  | Y |  |
| cus_sourcesID | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesCode | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesName | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_name_saleID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_saleCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_saleName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_prospectID | (ชื่อเดียวกัน) |  |  | reference=prospectcustomerinterprospectcustomerinter referenceName=prospectcustomerinter |
| cus_name_prospectCode | (ชื่อเดียวกัน) |  |  | reference=prospectcustomerinterprospectcustomerinter referenceName=prospectcustomerinter |
| cus_name_prospectName | (ชื่อเดียวกัน) |  |  | reference=prospectcustomerinterprospectcustomerinter referenceName=prospectcustomerinter |
