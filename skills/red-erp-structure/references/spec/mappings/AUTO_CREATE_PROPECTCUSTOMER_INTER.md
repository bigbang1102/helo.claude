# mapping AUTO_CREATE_PROPECTCUSTOMER_INTER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AUTO_CREATE_PROPECTCUSTOMER_INTER.xml`

- จาก `-` → `Prospectcustomerinter`
- description: AUTO_CREATE_PROPECTCUSTOMER_INTER

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Prospectcustomerinter`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `AUTOGENERATECODE("$Str(PROS_INTER_)$AUTOCOUNT(PROS_INTER,3)",CURRENTDATE())` |  |  |
| name | `$M.{"cus_name"}` |  |  |
| cus_name_title | `$M.{"cus_name_title"}` |  |  |
| mcutage | `$M.{"cus_age"}` |  |  |
| mcutsex | `$M.{"cus_sex"}` |  |  |
| cus_county | `$M.{"cus_county"}` |  |  |
| cus_tel1_1 | `$M.{"cus_tel1_1"}` |  |  |
| cus_tel1_3 | `$M.{"cus_tel1_3"}` |  |  |
| cus_tel2_1 | `$M.{"cus_tel2_1"}` |  |  |
| cus_tel2_3 | `$M.{"cus_tel2_3"}` |  |  |
| mcutcomfortbletelcallback | `$M.{"mcutcomfortbletelcallback"}` |  |  |
| cus_email | `$M.{"cus_email"}` |  |  |
| cus_fax | `$M.{"cus_fax"}` |  |  |
| description | `$M.{"doccontactdetail96"}` |  |  |
| cus_have_property | `$M.{"surveyq8"}` |  |  |
| cus_data_property | `$M.{"surveyq10"}` |  |  |
| cus_project_property | `$M.{"surveyq11"}` |  |  |
| cus_county_property | `$M.{"surveyq12"}` |  |  |
| cus_status_property | `$M.{"surveyq13"}` |  |  |
| cus_finish_month_property | `$M.{"surveyq14"}` |  |  |
| cus_finish_year_property | `$M.{"surveyq14_2"}` |  |  |
| cus_surveyq15 | `$M.{"surveyq15"}` |  |  |
| cus_surveyq16 | `$M.{"surveyq16"}` |  |  |
| cus_surveyq17 | `$M.{"surveyq17"}` |  |  |
| cus_surveyq18 | `$M.{"surveyq18"}` |  |  |
| cus_surveyq23 | `$M.{"surveyq23"}` |  |  |
| cus_surveyq24 | `$M.{"surveyq24"}` |  |  |
| cus_sourcesCode | `$M.{"cus_sourcesCode"}` |  |  |
| cus_sourcesName | `$M.{"cus_sourcesName"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| cus_sourcesID | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesCode | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesName | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
