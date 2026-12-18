# mapping GEN_MW_P_Reminder_Create_From_InternalJobDelivery_ReminderItem

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Reminder_Create_From_InternalJobDelivery_ReminderItem.xml`

- จาก `-` → `Reminder`
- data-from-expression: `QUERYDATA("select b.status,a.status,a.txtype, a.txno, a.txdate, b.remind_date, b.remind_time, b.subject, b.description, a.issue_bycode as recipientCode, a.issue_byname as recipientName from internaljobdeliveryinternaljobdelivery a , internaljobdeliveryinternaljobdeliveryreminderitem b where a.id=b.internaljobdeliveryid and a.txno='" + $M.getString("txNo") + "' and b.status<>'success' ", "")`
- description: Reminder_Create_From_InternalJobDelivery_ReminderItem

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reminder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"REM"` |  |  |
| refDocNo | `$MITEM.getString("TXNO")` |  |  |
| refDocDate | `$MITEM.getString("TXDATE")` |  |  |
| remind_date | `$MITEM.getDate("REMIND_DATE")` |  |  |
| remind_time | `$MITEM.getProperty("REMIND_TIME")` |  |  |
| subject | `$MITEM.getString("SUBJECT")` |  |  |
| description | `$MITEM.getString("DESCRIPTION")` |  |  |
| flow_refdoctype | `$MITEM.getString("TXTYPE")` |  |  |
| flow_refdocno | `$MITEM.getString("TXNO")` |  |  |
| recipientCode | `$MITEM.getString("RECIPIENTCODE")` |  |  |
| recipientName | `$MITEM.getString("RECIPIENTNAME")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
