# mapping GEN_MW_P_JobDelivery_Initial_From_JobRequest

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_JobDelivery_Initial_From_JobRequest.xml`

- จาก `-` → `Jobdelivery`
- description: JobDelivery_Initial_From_JobRequest

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobdelivery`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| mail_to | `""` |  |  |
| start_timestamp | `$M.getProperty("start_timestamp")` |  |  |
| plan_finish_timestamp | `$M.getProperty("plan_finish_timestamp")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| role_sender | `((Model)QUERYDATA("select ifnull(group_concat(distinct rolename separator ','),'admin') as role_owner from employeeemployee a left join users b on a.username=b.user_name left join usersdetail c on b.id=c.users_id left join position d on c.position_id=d.id left join positiondetail e on d.id=e.position_id left join userrole f on e.userrole_id=f.id where f.rolename<>'user' and f.rolename<>'PD_Job_Track' and f.rolename not like '%_member' and a.code='" + $M.getString("send_byCode") + "'", "").get(0)).getString("role_owner")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taskrequestID | (ชื่อเดียวกัน) |  | Y | reference=taskrequesttaskrequest referenceName=taskrequest |
| taskrequestCode | (ชื่อเดียวกัน) |  | Y | reference=taskrequesttaskrequest referenceName=taskrequest |
| taskrequestName | (ชื่อเดียวกัน) |  | Y | reference=taskrequesttaskrequest referenceName=taskrequest |
| issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| send_toID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_byID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_byCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_byName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AttachItem** — refMasterField=JOBDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReminderItem** — refMasterField=JOBDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
