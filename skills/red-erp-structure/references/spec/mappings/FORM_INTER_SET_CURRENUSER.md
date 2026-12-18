# mapping FORM_INTER_SET_CURRENUSER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FORM_INTER_SET_CURRENUSER.xml`

- จาก `-` → `Formcontactinter`
- data-from-expression: `QUERYDATA("select code , name , username from employeeemployee where code = '"+$M.getProperty("cus_name_sale_conCode")+"'" ,"")`
- description: FORM_INTER_SET_CURRENUSER

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formcontactinter`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| remark |  |  |  |
| internal_name_require | `$MITEM.getProperty("NAME")` |  |  |
| cus_name_sale_conCode | `$MITEM.getProperty("CODE")` |  |  |
| cus_name_sale_conName | `$MITEM.getProperty("NAME")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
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
| dockeynextstepID | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| dockeynextstepCode | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| dockeynextstepName | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doccontacttypecallID | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doccontacttypecallCode | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doccontacttypecallName | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
