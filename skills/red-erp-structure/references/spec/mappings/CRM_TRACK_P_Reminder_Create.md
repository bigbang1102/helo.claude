# mapping CRM_TRACK_P_Reminder_Create

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_Reminder_Create.xml`

- จาก `-` → `Reminder`
- data-from-expression: `$M.getProperty("ReminderItem")`
- description: Reminder_Create

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reminder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"REM"` |  |  |
| refDocNo | `$M.getString("txNo")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remind_date | `$MITEM.getDate("remind_date")` |  |  |
| remind_time | `$MITEM.getProperty("remind_time")` |  |  |
| subject | `$MITEM.getString("subject")` |  |  |
| description | `$MITEM.getString("description")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| recipientCode | `$M.getString("recipientCode")` |  |  |
| recipientName | `$M.getString("recipientName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
