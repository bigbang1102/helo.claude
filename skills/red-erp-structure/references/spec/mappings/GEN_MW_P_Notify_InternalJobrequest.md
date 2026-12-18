# mapping GEN_MW_P_Notify_InternalJobrequest

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Notify_InternalJobrequest.xml`

- จาก `-` → `Notification`
- description: Notify_InternalJobrequest

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Notification`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"sending"` |  |  |
| txType | `"NTF"` |  |  |
| sentfrom_name | `$M.getString("issue_byName")` |  |  |
| sentfrom_email | `$VG.getProperty("NOTIFICATION_EMAIL")` |  |  |
| sentto_name | `$M.getString("send_toName")` |  |  |
| sentto_email | `$F.getModel("EmployeeFacade",((Model)$F.getModel("TaskrequestFacade", $M.getString("taskrequestCode"))).getString("moniter_reporttoCode")).getString("email")` |  |  |
| subject | `"แจ้งการของานภายในล่าช้ากว่ากำหนด"` |  |  |
| content | `"<b>การของาน</b> " + $M.getString("taskrequestName") + "</u> <b>ภายในล่าช้ากว่ากำหนด</b><u>" + "</u> <br><b>เริ่มงาน</b> : <u>" + $M.getString("start_timestamp") + "</u> <b>กำหนดเสร็จ</b> : <u>" + $M.getString("plan_finish_timestamp") + "</u> <br><b>ผู้รับผิดชอบ</b> : <u>" + $M.getString("send_toName") + "</u> <br><b>รายละเอียด</b> : <u>" + $M.getString("description")` |  |  |
| sent_status | `"sending"` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |

- **ตารางลูก `AttachfileItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `LogItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**AttachfileItem** — refMasterField=NOTIFICATIONID


**LogItem** — refMasterField=NOTIFICATIONID

