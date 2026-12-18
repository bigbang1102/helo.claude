# mapping GEN_MW_P_JobSubmit_Update_AfterCreate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_JobSubmit_Update_AfterCreate.xml`

- จาก `-` → `Jobsubmit`
- description: JobSubmit_Update_Destination_Owner

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobsubmit`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| role_destination | `($F.getModel("JobstatusFacade",$M.getString("new_jobstatusCode"))!=null)?$F.getModel("JobstatusFacade",$M.getString("new_jobstatusCode")).getString("rolename"):""` |  |  |
| user_destination | `($F.getModel("EmployeeFacade",$M.getString("send_toCode"))!=null)?$F.getModel("EmployeeFacade",$M.getString("send_toCode")).getString("username"):""` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| jq_taskrequestID | (ชื่อเดียวกัน) |  |  | reference=taskrequesttaskrequest referenceName=taskrequest |
| jq_taskrequestCode | (ชื่อเดียวกัน) |  |  | reference=taskrequesttaskrequest referenceName=taskrequest |
| jq_taskrequestName | (ชื่อเดียวกัน) |  |  | reference=taskrequesttaskrequest referenceName=taskrequest |
| issue_byID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| jq_send_toID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| jq_send_toCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| jq_send_toName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| current_jobstatusID | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |
| current_jobstatusCode | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |
| current_jobstatusName | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |
| new_jobstatusID | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |
| new_jobstatusCode | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |
| new_jobstatusName | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |

**AttachItem** — refMasterField=JOBSUBMITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReminderItem** — refMasterField=JOBSUBMITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
