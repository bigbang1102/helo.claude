# mapping CRM_TRACK_P_Formsubmit_Update_Reminder_Status

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_Formsubmit_Update_Reminder_Status.xml`

- จาก `-` → `Formsubmit`
- description: Formsubmit_Update_Reminder_Status

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formsubmit`

- **ตารางลูก `reminderItem`** ← แถวต้นทาง = `$M.getProperty("ReminderItem[status=new]")` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailOrderNo=$ITEM.detailOrderNo")` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"success"` |  |  |

- **ตารางลูก `attachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| subject | (ชื่อเดียวกัน) |  | Y |  |
| customerinterID | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterCode | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterName | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| cus_csCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| cus_csName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| nextstepID | (ชื่อเดียวกัน) |  | Y | reference=stepcontactstepcontact referenceName=stepcontact |
| nextstepCode | (ชื่อเดียวกัน) |  | Y | reference=stepcontactstepcontact referenceName=stepcontact |
| nextstepName | (ชื่อเดียวกัน) |  | Y | reference=stepcontactstepcontact referenceName=stepcontact |

**attachItem** — refMasterField=FORMSUBMITID


**reminderItem** — refMasterField=FORMSUBMITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
