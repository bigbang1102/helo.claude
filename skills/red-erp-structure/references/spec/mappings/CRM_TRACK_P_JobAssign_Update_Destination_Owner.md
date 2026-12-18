# mapping CRM_TRACK_P_JobAssign_Update_Destination_Owner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_JobAssign_Update_Destination_Owner.xml`

- จาก `-` → `Jobassign`
- description: JobAssign_Update_Destination_Owner

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobassign`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| role_destination | `($F.getModel("TasksubjectFacade",$M.getString("tasksubjectCode"))!=null)?$F.getModel("TasksubjectFacade",$M.getString("tasksubjectCode")).getString("rolename"):""` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| subject | (ชื่อเดียวกัน) |  | Y |  |
| customerinterID | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterCode | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterName | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| tasksubjectID | (ชื่อเดียวกัน) |  | Y | reference=tasksubjecttasksubject referenceName=tasksubject |
| tasksubjectCode | (ชื่อเดียวกัน) |  | Y | reference=tasksubjecttasksubject referenceName=tasksubject |
| tasksubjectName | (ชื่อเดียวกัน) |  | Y | reference=tasksubjecttasksubject referenceName=tasksubject |
| issue_byID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| assign_toID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| assign_toCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| assign_toName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**AttachItem** — refMasterField=JOBASSIGNID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |

**ReminderItem** — refMasterField=JOBASSIGNID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
