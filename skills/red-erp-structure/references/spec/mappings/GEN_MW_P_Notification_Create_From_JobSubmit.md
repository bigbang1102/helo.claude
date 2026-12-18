# mapping GEN_MW_P_Notification_Create_From_JobSubmit

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Notification_Create_From_JobSubmit.xml`

- จาก `-` → `Notification`
- data-from-expression: `QUERYDATA("select b.customername, b.project_name, b.jobtypename, b.received_date, b.project_duedate, b.responsible_byname, b.jobstatusname, a.send_toname, a.new_jobstatusname from jobsubmitjobsubmit a left join jobformjobform b on a.flow_refdocno=b.txno where a.txno='" + $M.getString("txNo") + "'", "")`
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
| subject | `$M.getString("SUBJECT")` |  |  |
| content | `"<b>ชื่อลูกค้า</b> : <u>" + $MITEM.getString("CUSTOMERNAME") + "</u> <b>โปรเจค</b> : <u>" + $MITEM.getString("PROJECT_NAME") + "</u> <b>ประเภท</b> : <u>"` |  |  |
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

