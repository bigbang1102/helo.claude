# mapping GEN_MW_P_JobRequest_Create_From_JobSubmit

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_JobRequest_Create_From_JobSubmit.xml`

- จาก `-` → `Jobrequest`
- description: JobRequest_Initial_From_JobForm

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobrequest`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"JQ"` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| leadtime | `$M.getInt("jq_leadtime")` |  |  |
| unit_leadtime | `$M.getString("jq_unit_leadtime")` |  |  |
| calculate_leadtime | `$M.getProperty("jq_calculate_leadtime")` |  |  |
| duedate | `$M.getDate("jq_duedate")` |  |  |
| mail_to | `$M.getString("jq_mail_to")` |  |  |
| subject | `"ส่งใบของาน \"" + $M.getString("jq_taskrequestName") + "\" ของ \"" + $M.getString("customerName") + " - " + $F.getModel("JobformFacade", $M.getString("flow_refdocno")).getString("project_name") + "\" ให้ \"" + $M.getString("jq_send_toName")` |  |  |
| description | `$M.getString("jq_description")` |  |  |
| start_timestamp | `$M.getProperty("jq_start_timestamp")` |  |  |
| plan_finish_timestamp | `$M.getProperty("jq_plan_finish_timestamp")` |  |  |
| actual_finish_timestamp | `$M.getProperty("createtime")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| user_owner | `$M.getString("user_owner")` |  |  |
| role_owner | `$M.getString("role_owner")` |  |  |
| role_destination | `((Model)QUERYDATA("select ifnull(group_concat(distinct rolename separator ','),'admin') as role_owner from employeeemployee a left join users b on a.username=b.user_name left join usersdetail c on b.id=c.users_id left join position d on c.position_id=d.id left join positiondetail e on d.id=e.position_id left join userrole f on e.userrole_id=f.id where f.rolename<>'user' and f.rolename<>'PD_Job_Track' and f.rolename not like '%_member' and a.code='" + $M.getString("jq_assign_toCode") + "'", "").get(0)).getString("role_owner")` |  |  |
| flow_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| flow_refdocno | `$M.getString("flow_refdocno")` |  |  |
| notify_JQ_count |  | `0` |  |
| taskrequestCode | `$M.getString("jq_taskrequestCode")` |  |  |
| taskrequestName | `$M.getString("jq_taskrequestName")` |  |  |
| issue_byCode | `$M.getString("issue_byCode")` |  |  |
| issue_byName | `$M.getString("issue_byName")` |  |  |
| send_toCode | `$M.getString("jq_send_toCode")` |  |  |
| customerCode | `$M.getString("customerCode")` |  |  |
| customerName | `$M.getString("customerName")` |  |  |

- **ตารางลูก `AttachItem`** ← จาก `AttachItem` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| attachfile | `$ITEM.getString("attachfile")` |  |  |
| description | `$ITEM.getString("description")` |  |  |
| attachfiletypeCode | `$ITEM.getString("attachfiletypeCode")` |  |  |
| attachfiletypeName | `$ITEM.getString("attachfiletypeCode")` |  |  |

- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taskrequestID | (ชื่อเดียวกัน) |  | Y | reference=taskrequesttaskrequest referenceName=taskrequest |
| taskrequestCode | (ชื่อเดียวกัน) |  | Y | reference=taskrequesttaskrequest referenceName=taskrequest |
| taskrequestName | (ชื่อเดียวกัน) |  | Y | reference=taskrequesttaskrequest referenceName=taskrequest |
| issue_byID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AttachItem** — refMasterField=JOBREQUESTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReminderItem** — refMasterField=JOBREQUESTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
