# mapping AUTO_CREATE_FORMCONTACT_INTER_PROS_RE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AUTO_CREATE_FORMCONTACT_INTER_PROS_RE.xml`

- จาก `-` → `Formcontactinter`
- description: AUTO_CREATE_FORMCONTACT_INTER_PROS_RE

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formcontactinter`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `Formcontactinter` |  |
| remark | `($M.{"doccontactsuccesscall"}.equals("yes"))?"first":"unsuccess"` |  |  |
| cus_county | `$M.{"cus_county"}` |  |  |
| cus_code | `$F.{"FormcontactinterFacade","surveyrefdocno="+$M.{"surveyrefdocno"}}.getProperty("cus_code")` |  |  |
| cus_language | `$M.{"cus_language"}` |  |  |
| cus_name_title | `$M.{"cus_name_title"}` |  |  |
| cus_name | `$M.{"cus_name"}` |  |  |
| cus_tel1_1 | `$M.{"cus_tel1_1"}` |  |  |
| cus_tel1_2 | `$M.{"cus_tel1_2"}` |  |  |
| cus_tel1_3 | `$M.{"cus_tel1_3"}` |  |  |
| cus_tel2_1 | `$M.{"cus_tel2_1"}` |  |  |
| cus_tel2_2 | `$M.{"cus_tel2_2"}` |  |  |
| cus_tel2_3 | `$M.{"cus_tel2_3"}` |  |  |
| cus_email | `$M.{"cus_email"}` |  |  |
| cus_fax | `$M.{"cus_fax"}` |  |  |
| cus_age | `$M.{"cus_age"}` |  |  |
| cus_sex | `$M.{"cus_sex"}` |  |  |
| cus_status | `$M.{"cus_status"}` |  |  |
| cus_mate | `$M.{"cus_mate"}` |  |  |
| cus_marriage | `$M.{"cus_marriage"}` |  |  |
| cus_address | `$M.{"cus_address"}` |  |  |
| cus_addressstreet | `$M.{"cus_addressstreet"}` |  |  |
| cus_addresscity | `$M.{"cus_addresscity"}` |  |  |
| cus_addressstate | `$M.{"cus_addressstate"}` |  |  |
| cus_addresscountry | `$M.{"cus_addresscountry"}` |  |  |
| cus_addresszipcode | `$M.{"cus_addresszipcode"}` |  |  |
| mcutcomfortbletelcallback | `$M.{"mcutcomfortbletelcallback"}` |  |  |
| mcutquotableinthai | `$M.{"mcutquotableinthai"}` |  |  |
| mcutrelate | `$M.{"mcutrelate"}` |  |  |
| mcutrelatetel | `$M.{"mcutrelatetel"}` |  |  |
| cus_type_loan | `$M.{"surveyq7"}` |  |  |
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
| cus_surveyq19 | `$M.{"surveyq19"}` |  |  |
| cus_surveyq20 | `$M.{"surveyq20"}` |  |  |
| cus_surveyq21 | `$M.{"surveyq21"}` |  |  |
| cus_surveyq22 | `$M.{"surveyq22"}` |  |  |
| cus_surveyq23 | `$M.{"surveyq23"}` |  |  |
| cus_surveyq24 | `$M.{"surveyq24"}` |  |  |
| cus_surveyq25 | `$M.{"surveyq25"}` |  |  |
| cus_surveyq26 | `$M.{"surveyq26"}` |  |  |
| cus_surveyq27 | `$M.{"surveyq27"}` |  |  |
| cus_surveyq28 | `$M.{"surveyq28"}` |  |  |
| cus_surveyq29 | `$M.{"surveyq29"}` |  |  |
| cus_surveyq30 | `$M.{"surveyq30"}` |  |  |
| cus_surveyq31 | `$M.{"surveyq31"}` |  |  |
| cus_surveyq32 | `$M.{"surveyq32"}` |  |  |
| cus_surveyq33 | `$M.{"surveyq33"}` |  |  |
| cus_surveyq34 | `$M.{"surveyq34"}` |  |  |
| doccontactsuccesscall | `$M.{"doccontactsuccesscall"}` |  |  |
| doctypecontact | `$M.{"doctypecontact"}` |  |  |
| doccontactdetail96 | `$M.{"doccontactdetail96"}` |  |  |
| docnextstep | `$M.{"docnextstep"}` |  |  |
| mcancel | `N` |  |  |
| mdateresearch | `$M.{"txDate"}` |  |  |
| docpreparationdate | `$M.{"docpreparationdate"}` |  |  |
| docpreparationtime | `$M.{"docpreparationtime"}` |  |  |
| doctimebegin | `$M.{"doctimebegin"}` |  |  |
| doctimefinish | `$M.{"doctimefinish"}` |  |  |
| docactualdatcall | `$M.{"docactualdatcall"}` |  |  |
| doccontactactualtimecall | `$M.{"doccontactactualtimecall"}` |  |  |
| internal_name_require | `$M.{"cus_name_saleName"}` |  |  |
| surveyrefdocno | `$M.{"txNo"}` |  |  |
| surveyrefdoctype | `$M.{"txType"}` |  |  |
| surveyrefdocdate | `$M.{"txDate"}` |  |  |
| cus_sourcesCode | `$M.{"cus_sourcesCode"}` |  |  |
| cus_sourcesName | `$M.{"cus_sourcesName"}` |  |  |
| cus_name_sale_surCode | `$M.{"cus_name_saleCode"}` |  |  |
| cus_name_sale_surName | `$M.{"cus_name_saleName"}` |  |  |
| cus_name_sale_conCode | `$M.{"cus_name_saleCode"}` |  |  |
| cus_name_sale_conName | `$M.{"cus_name_saleName"}` |  |  |
| cus_name_csCode | `$M.{"cus_name_csCode"}` |  |  |
| cus_name_csName | `$M.{"cus_name_csName"}` |  |  |
| dockeynextstepCode | `$M.{"dockeynextstepCode"}` |  |  |
| dockeynextstepName | `$M.{"dockeynextstepName"}` |  |  |
| doccontacttypecallCode | `$M.{"doccontacttypecallCode"}` |  |  |
| doccontacttypecallName | `$M.{"doccontacttypecallName"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `FormcontactinterFacade`: `surveyrefdocno`, `cus_code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_code | (ชื่อเดียวกัน) |  | Y |  |
| cus_name | (ชื่อเดียวกัน) |  | Y |  |
| cus_sourcesID | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesCode | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesName | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_name_sale_surID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_csID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_csCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_csName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| dockeynextstepID | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| dockeynextstepCode | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| dockeynextstepName | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doccontacttypecallID | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doccontacttypecallCode | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doccontacttypecallName | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
