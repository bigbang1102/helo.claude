# mapping GEN_CREATE_Reminder_From_ReminderItem

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CREATE_Reminder_From_ReminderItem.xml`

- จาก `-` → `Reminder`
- data-from-expression: `$M.{"ReminderItem"}.getModelsByCondition("status!=success")`
- description: Create Reminder From ReminderItem

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reminder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"REM"` |  |  |
| refDocNo | `$M.getString("TXNO")` |  |  |
| refDocDate | `$M.getDate("TXDATE")` |  |  |
| remind_date | `$MITEM.getDate("REMIND_DATE")` |  |  |
| remind_time | `$MITEM.getProperty("REMIND_TIME")` |  |  |
| subject | `$MITEM.getString("SUBJECT")` |  |  |
| description | `$MITEM.getString("DESCRIPTION")` |  |  |
| flow_refdoctype | `$M.getString("TXTYPE")` |  |  |
| flow_refdocno | `$M.getString("TXNO")` |  |  |
| recipientCode | `$MITEM.getString("RECIPIENTCODE")` |  |  |
| recipientName | `$MITEM.getString("RECIPIENTNAME")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
