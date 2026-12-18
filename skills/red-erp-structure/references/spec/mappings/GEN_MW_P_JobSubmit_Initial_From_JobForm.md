# mapping GEN_MW_P_JobSubmit_Initial_From_JobForm

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_JobSubmit_Initial_From_JobForm.xml`

- จาก `-` → `Jobsubmit`
- description: JobSubmit_Initial_From_JobForm

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobsubmit`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| actual_finish_timestamp | `CURRENTTIMES()` |  |  |
| jq_plan_finish_timestamp | `CURRENTTIMES()` |  |  |
| jq_actual_finish_timestamp | `CURRENTTIMES()` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| role_owner | `((Model)QUERYDATA("select ifnull(group_concat(distinct rolename separator ','),'admin') as role_owner from employeeemployee a left join users b on a.username=b.user_name left join usersdetail c on b.id=c.users_id left join position d on c.position_id=d.id left join positiondetail e on d.id=e.position_id left join userrole f on e.userrole_id=f.id where f.rolename<>'user' and f.rolename<>'PD_Job_Track' and f.rolename not like '%_member' and a.code='" + $M.getString("issue_byCode") + "'", "").get(0)).getString("role_owner")` |  |  |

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
