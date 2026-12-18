# mapping GEN_MW_P_InternalJobAppend_Create_From_InternalJobDelivery

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_InternalJobAppend_Create_From_InternalJobDelivery.xml`

- จาก `-` → `Internaljobappend`
- description: InternalJobAppend_Create_From_InternalJobDelivery

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Internaljobappend`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"IJA"` |  |  |
| subject | `"ของานเพิ่มเติมให้ " + $M.getString("send_toName")` |  |  |
| description | `((Model)QUERYDATA("select remark from approve where txno='" + $M.getString("txNo") + "' order by id desc limit 1", "").get(0)).getString("remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| user_owner | `$M.getString("user_owner")` |  |  |
| role_owner | `$M.getString("role_owner")` |  |  |
| role_destination | `$M.getString("role_sender")` |  |  |
| user_destination | `$M.getString("user_sender")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| taskrequestCode | `$M.getString("taskrequestCode")` |  |  |
| taskrequestName | `$M.getString("taskrequestName")` |  |  |
| issue_byCode | `$M.getString("issue_byCode")` |  |  |
| issue_byName | `$M.getString("issue_byName")` |  |  |
| send_toCode | `$M.getString("send_toCode")` |  |  |
| send_toName | `$M.getString("send_toName")` |  |  |
| customerCode | `$M.getString("customerCode")` |  |  |
| customerName | `$M.getString("customerName")` |  |  |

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
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AttachItem** — refMasterField=INTERNALJOBAPPENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |

**ReminderItem** — refMasterField=INTERNALJOBAPPENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
