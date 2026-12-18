# mapping GEN_MW_P_JobRequest_Update_From_JobDelivery

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_JobRequest_Update_From_JobDelivery.xml`

- จาก `-` → `Jobrequest`
- description: JobRequest_Initial_From_JobForm

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobrequest`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| actual_finish_timestamp | `$M.getTimestamp("createtime")` |  |  |
| actual_leadtime | `MW_005_FINDWORKDURATION($M.getString("send_byCode"),$M.getTimestamp("start_timestamp"),$M.getTimestamp("plan_finish_timestamp"),$M.getTimestamp("createtime"))` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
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
