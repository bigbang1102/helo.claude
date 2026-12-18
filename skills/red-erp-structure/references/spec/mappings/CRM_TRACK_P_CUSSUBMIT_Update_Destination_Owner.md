# mapping CRM_TRACK_P_CUSSUBMIT_Update_Destination_Owner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_CUSSUBMIT_Update_Destination_Owner.xml`

- จาก `-` → `Formsubmit`
- description: CUSSUBMIT_Update_Destination_Owner

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formsubmit`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| role_destination | `($F.getModel("StepcontactFacade",$M.getString("nextstepCode"))!=null)?$F.getModel("StepcontactFacade",$M.getString("nextstepCode")).getString("rolename"):""` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| subject | (ชื่อเดียวกัน) |  | Y |  |
| customerinterID | (ชื่อเดียวกัน) |  |  | reference=customerintercustomerinter referenceName=customerinter |
| customerinterCode | (ชื่อเดียวกัน) |  |  | reference=customerintercustomerinter referenceName=customerinter |
| customerinterName | (ชื่อเดียวกัน) |  |  | reference=customerintercustomerinter referenceName=customerinter |
| issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| nextstepID | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| nextstepCode | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| nextstepName | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |

**AttachItem** — refMasterField=FORMSUBMITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| description | (ชื่อเดียวกัน) |  | Y |  |
