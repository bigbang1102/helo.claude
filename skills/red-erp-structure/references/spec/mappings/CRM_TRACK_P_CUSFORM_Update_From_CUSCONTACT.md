# mapping CRM_TRACK_P_CUSFORM_Update_From_CUSCONTACT

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_CUSFORM_Update_From_CUSCONTACT.xml`

- จาก `-` → `Formcustomer`
- description: CUSFORM_Update_From_CUSSUBMIT

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formcustomer`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| doc_contact_success_call | `$M.getProperty("doc_contact_success_call")` |  |  |
| doc_contact_type | `$M.getProperty("doc_contact_type")` |  |  |
| doc_contact_interest_status | `$M.getString("doc_contact_interest_status")` |  |  |
| doc_contact_detail | `$M.getProperty("doc_contact_detail")` |  |  |
| doc_contact_nextstep | `$M.getProperty("doc_contact_nextstep")` |  |  |
| doc_contact_last_status | `$M.getProperty("doc_contact_last_status")` |  |  |
| doc_contact_cancel_to_contact | `$M.getProperty("doc_contact_cancel_to_contact")` |  |  |
| doc_contact_preparation_date | `$M.getDate("doc_contact_preparation_date")` |  |  |
| doc_contact_preparation_time | `$M.getProperty("doc_contact_preparation_time")` |  |  |
| doc_contact_last_contact_date | `$M.getDate("doc_contact_actual_call_date")` |  |  |
| doc_contact_actual_call_date | `$M.getDate("doc_contact_actual_call_date")` |  |  |
| doc_contact_actual_call_time | `$M.getProperty("doc_contact_actual_call_time")` |  |  |

- **ตารางลูก `PreliminaryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ContactFormItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ContractItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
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

**ProjectSubmitItem** — refMasterField=FORMCUSTOMERID


**PaymentItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| servicefeeID | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| servicefeeCode | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| servicefeeName | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PreliminaryItem** — refMasterField=FORMCUSTOMERID


**ContactFormItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| contact_form_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_form_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_form_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**SubmitAnalystItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| submit_analyst_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_analyst_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_analyst_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**SubmitLoanItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| submit_loan_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_loan_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_loan_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**ContractItem** — refMasterField=FORMCUSTOMERID


**ReminderItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
