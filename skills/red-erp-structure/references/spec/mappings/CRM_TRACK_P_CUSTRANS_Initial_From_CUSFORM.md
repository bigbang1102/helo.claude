# mapping CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM.xml`

- จาก `-` → `Formtransfer`
- description: CUSTRANS_Initial_From_CUSFORM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formtransfer`

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| customerinterID | (ชื่อเดียวกัน) |  |  | reference=customerintercustomerinter referenceName=customerinter |
| customerinterCode | (ชื่อเดียวกัน) |  |  | reference=customerintercustomerinter referenceName=customerinter |
| customerinterName | (ชื่อเดียวกัน) |  |  | reference=customerintercustomerinter referenceName=customerinter |
| old_cus_csID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| old_cus_csCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| old_cus_csName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| transfer_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| transfer_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| transfer_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**AttachItem** — refMasterField=FORMTRANSFERID

