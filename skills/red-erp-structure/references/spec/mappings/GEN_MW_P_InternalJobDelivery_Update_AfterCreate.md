# mapping GEN_MW_P_InternalJobDelivery_Update_AfterCreate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_InternalJobDelivery_Update_AfterCreate.xml`

- จาก `-` → `Internaljobdelivery`
- description: InternalJobDelivery_Update_AfterCreate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Internaljobdelivery`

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
| send_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| send_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| send_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AttachItem** — refMasterField=INTERNALJOBDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReminderItem** — refMasterField=INTERNALJOBDELIVERYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
