# mapping CRM_TRACK_P_CUSUPDATE_Initial_From_CUSFORM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_CUSUPDATE_Initial_From_CUSFORM.xml`

- จาก `-` → `Formupdate`
- description: CUSUPDATE_Initial_From_CUSFORM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formupdate`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| doc_contact_actual_call_date | `CURRENTDATE()` |  |  |
| doc_contact_actual_call_time | `CURRENTTIME()` |  |  |

- **ตารางลูก `PreliminaryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ContactFormItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ContractItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SubmitLoanItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProjectSubmitItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SubmitAnalystItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_code | (ชื่อเดียวกัน) |  | Y |  |
| cus_name | (ชื่อเดียวกัน) |  | Y |  |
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
| doc_contact_stepcontactID | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_stepcontactCode | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_stepcontactName | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_type_callID | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_type_callCode | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_type_callName | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_stepprocessID | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |
| doc_contact_stepprocessCode | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |
| doc_contact_stepprocessName | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |

**ProjectSubmitItem** — refMasterField=FORMUPDATEID


**PreliminaryItem** — refMasterField=FORMUPDATEID


**ContactFormItem** — refMasterField=FORMUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| contact_form_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_form_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_form_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**SubmitAnalystItem** — refMasterField=FORMUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| submit_analyst_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_analyst_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_analyst_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**SubmitLoanItem** — refMasterField=FORMUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| submit_loan_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_loan_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_loan_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**ContractItem** — refMasterField=FORMUPDATEID


**ReminderItem** — refMasterField=FORMUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
