# mapping GEN_MW_P_Declinejobsubmit_Create_From_Jobsubmit

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Declinejobsubmit_Create_From_Jobsubmit.xml`

- จาก `-` → `Declinejobsubmit`
- description: GEN_MW_P_Declinejobsubmit_Create_From_Jobsubmit

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Declinejobsubmit`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"DJS"` |  |  |
| mail_to | `($F.getModel("EmployeeFacade",$M.getString("issue_byCode"))!=null)?$F.getModel("EmployeeFacade",$M.getString("issue_byCode")).getString("email"):""` |  |  |
| subject | `"ปฏิเสธการเปลี่ยนสถานะงาน " + $M.getString("current_jobstatusName")+" ("+$M.getString("issue_byName")+":"+$M.getString("txNo")+")"` |  |  |
| description | `((Model)QUERYDATA("select remark from approve where txno='" + $M.getString("txNo") + "' order by id desc limit 1", "").get(0)).getString("remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| issue_byCode | `$M.{"send_toCode"}` |  |  |
| issue_byName | `$M.{"send_toName"}` |  |  |
| send_toCode | `$M.{"issue_byCode"}` |  |  |
| send_toName | `$M.{"issue_byName"}` |  |  |
| customerCode | `$M.{"customerCode"}` |  |  |
| jobstatusCode | `$M.{"current_jobstatusCode"}` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| issue_byID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| send_toName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| jobstatusID | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |
| jobstatusCode | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |
| jobstatusName | (ชื่อเดียวกัน) |  | Y | reference=jobstatusjobstatus referenceName=jobstatus |

**AttachItem** — refMasterField=DECLINEJOBSUBMITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReminderItem** — refMasterField=DECLINEJOBSUBMITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
