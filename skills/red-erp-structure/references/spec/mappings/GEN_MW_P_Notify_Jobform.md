# mapping GEN_MW_P_Notify_Jobform

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Notify_Jobform.xml`

- จาก `-` → `Notification`
- description: Notify_Jobform_Late

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Notification`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"sending"` |  |  |
| txType | `"NTF"` |  |  |
| sentfrom_name | `$VG.getProperty("NOTIFICATION_EMAIL")` |  |  |
| sentfrom_email | `$VG.getProperty("NOTIFICATION_EMAIL")` |  |  |
| sentto_name | `$F.getModel("EmployeeFacade", (((Model)$F.getModel("JobtypeFacade", $M.getString("jobtypeCode") ).getProperty("JobstatusItem[jobstatusCode ="+$M.getString("jobstatusCode")+"]"))).getString("moniter_reporttoCode")).getString("name")` |  |  |
| sentto_email | `$F.getModel("EmployeeFacade", (((Model)$F.getModel("JobtypeFacade", $M.getString("jobtypeCode") ).getProperty("JobstatusItem[jobstatusCode ="+$M.getString("jobstatusCode")+"]"))).getString("moniter_reporttoCode")).getString("email")` |  |  |
| subject | `"แจ้งงานล่าช้ากว่ากำหนด"` |  |  |
| content | `"<b>งาน</b> " + $M.getString("project_name") + "</u> <b>ล่าช้ากว่ากำหนด</b><u>" + "</u> <br><b>เริ่มงาน</b> : <u>" + $M.getString("project_start_timestamp") + "</u> <b>กำหนดเสร็จ</b> : <u>" + $M.getString("job_plan_finish_timestamp") + "</u> <br> <b>ผู้รับผิดชอบงาน</b> : <u>" + $M.getString("responsible_byName")` |  |  |
| sent_status | `"sending"` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |

- **ตารางลูก `AttachfileItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `LogItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**AttachfileItem** — refMasterField=NOTIFICATIONID


**LogItem** — refMasterField=NOTIFICATIONID

