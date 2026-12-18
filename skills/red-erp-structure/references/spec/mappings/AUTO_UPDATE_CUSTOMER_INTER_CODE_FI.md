# mapping AUTO_UPDATE_CUSTOMER_INTER_CODE_FI

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AUTO_UPDATE_CUSTOMER_INTER_CODE_FI.xml`

- จาก `-` → `Customerinter`
- description: AUTO_UPDATE_CUSTOMER_INTER_CODE_FI

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Customerinter`


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| cus_sourcesID | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesCode | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesName | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sale_surID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_surCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_surName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_conID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_conCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_conName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_loan_infom_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_loan_infom_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_loan_infom_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| doc_contact_stepcontactID | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_stepcontactCode | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_stepcontactName | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_type_callID | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_type_callCode | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_type_callName | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_stepprocessID | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |
| doc_contact_stepprocessCode | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |
| doc_contact_stepprocessName | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |
