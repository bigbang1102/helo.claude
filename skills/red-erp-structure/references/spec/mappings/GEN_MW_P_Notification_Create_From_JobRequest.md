# mapping GEN_MW_P_Notification_Create_From_JobRequest

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Notification_Create_From_JobRequest.xml`

- จาก `-` → `Notification`
- data-from-expression: `QUERYDATA("select b.customername, b.project_name, b.jobtypename, b.responsible_byname, b.jobstatusname, b.project_start_timestamp, b.project_plan_finish_timestamp from jobrequestjobrequest a left join jobformjobform b on a.flow_refdocno=b.txno where a.txno='" + $M.getString("txNo") + "'", "")`
- description: JobSubmit_AutoCreate_Notification

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Notification`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"sending"` |  |  |
| txType | `"NTF"` |  |  |
| sentfrom_name | `$M.getString("issue_byName")` |  |  |
| sentfrom_email | `$VG.getProperty("NOTIFICATION_EMAIL")` |  |  |
| sentto_name | `$M.getString("send_toName")` |  |  |
| sentto_email | `$M.getString("mail_to")` |  |  |
| subject | `$M.getString("subject")` |  |  |
| content | `"<b>ชื่อลูกค้า</b> : <u>" + $MITEM.getString("CUSTOMERNAME") + "</u> <b>โปรเจค</b> : <u>" + $MITEM.getString("PROJECT_NAME") + "</u> <b>ประเภท</b> : <u>" + $MITEM.getString("JOBTYPENAME") + "</u> <br><b>เริ่มงาน</b> : <u>" + $MITEM.getString("project_start_timestamp") + "</u> <b>กำหนดโปรเจค</b> : <u>" + $MITEM.getDate("project_plan_finish_timestamp") + "</u> <br><b>ผู้รับผิดชอบปัจจุบัน</b> : <u>" + $MITEM.getString("RESPONSIBLE_BYNAME") + "</u> <b>สถานะงาน</b> : <u>" + $MITEM.getString("JOBSTATUSNAME") + " </u> <br> <b>ผู้ของาน</b> : <u>" + $M.getString("issue_byName") + "</u> <b>หัวข้อ</b> : <u>" + $M.getString("taskrequestName") + "</u> <br> <b>ผู้รับงาน</b> : <u>" + $M.getString("send_toName")+ "</u> <b>กำหนดเสร็จ</b> : <u>" + $M.getString("plan_finish_timestamp") + "</u> <br><b>รายละเอียด</b> : <u>"+ $M.getString("description") + "</u>"` |  |  |
| sent_status | `"sending"` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |

- **ตารางลูก `AttachfileItem`** ← แถวต้นทาง = `$M.getProperty("AttachItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| content_attach | `$ITEM.getString("attachfile")` |  |  |
| description | `$ITEM.getString("description")` |  |  |

- **ตารางลูก `LogItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**AttachfileItem** — refMasterField=NOTIFICATIONID


**LogItem** — refMasterField=NOTIFICATIONID

