# mapping CRM_TRACK_P_CUSUPLOAD_Update_Verify

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_CUSUPLOAD_Update_Verify.xml`

- จาก `-` → `Formupload`
- description: CUSUPLOAD_Update_Verify

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formupload`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| verify_date | `CURRENTDATE()` |  |  |
| verify_byCode | `$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")` |  |  |
| verify_byName | `$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")` |  |  |

- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)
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
| verify_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| verify_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| verify_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| servicefeeID | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| servicefeeCode | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| servicefeeName | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |

**attachItem** — refMasterField=FORMUPLOADID


**ReminderItem** — refMasterField=FORMUPLOADID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
