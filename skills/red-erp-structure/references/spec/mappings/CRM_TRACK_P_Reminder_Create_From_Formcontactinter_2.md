# mapping CRM_TRACK_P_Reminder_Create_From_Formcontactinter_2

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_Reminder_Create_From_Formcontactinter_2.xml`

- จาก `-` → `Reminder`
- description: Reminder_Create

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reminder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"REM"` |  |  |
| refDocNo | `$M.getString("TXNO")` |  |  |
| refDocDate | `$M.getDate("TXDATE")` |  |  |
| remind_date | `$M.getDate("DOC_CONTACT_PREPARATION_DATE")` |  |  |
| remind_time | `$M.getProperty("DOC_CONTACT_PREPARATION_TIME")` |  |  |
| subject | `$M.getString("CUS_NAME")+" - "+$M.getString("DOC_CONTACT_NEXTSTEP")` |  |  |
| description | `$M.getString("DOC_CONTACT_DETAIL")` |  |  |
| flow_refdoctype | `$M.getString("TXTYPE")` |  |  |
| flow_refdocno | `$M.getString("TXNO")` |  |  |
| recipientCode | `$M.getString("CUS_SALE_CONCODE")` |  |  |
| recipientName | `$M.getString("CUS_SALE_CONNAME")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
