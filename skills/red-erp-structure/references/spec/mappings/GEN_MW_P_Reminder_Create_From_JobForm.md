# mapping GEN_MW_P_Reminder_Create_From_JobForm

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Reminder_Create_From_JobForm.xml`

- จาก `-` → `Reminder`
- description: Reminder_Create_From_JobForm

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reminder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"REM"` |  |  |
| refDocNo | `$M.getString("TxNo")` |  |  |
| refDocDate | `$M.getString("TxDate")` |  |  |
| remind_date | `$M.getDate("project_plan_finish_timestamp")` |  |  |
| remind_time | `new java.sql.Time(9,0,0)` |  |  |
| subject | `$M.getString("customerName")+ " - " + $M.getString("project_name")` |  |  |
| description | `$M.getString("description")` |  |  |
| flow_refdoctype | `$M.getString("TXTYPE")` |  |  |
| flow_refdocno | `$M.getString("TXNO")` |  |  |
| recipientCode | `$M.getString("received_byCode")` |  |  |
| recipientName | `$M.getString("received_byName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
