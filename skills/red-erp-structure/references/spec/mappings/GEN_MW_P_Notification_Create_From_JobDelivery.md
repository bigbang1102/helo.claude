# mapping GEN_MW_P_Notification_Create_From_JobDelivery

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_Notification_Create_From_JobDelivery.xml`

- จาก `-` → `Notification`
- data-from-expression: `QUERYDATA("select b.customername, b.project_name, b.jobtypename, b.received_date, b.project_duedate, b.responsible_byname, b.jobstatusname, c.assign_toName, c.require_date from jobdeliveryjobdelivery a left join jobformjobform b on a.parent_refdocno=b.txno left join jobrequestjobrequest c on a.flow_refdocno=c.txno where a.txno='" + $M.getString("txNo") + "' limit 1 ", "")`
- description: JobDelivery_AutoCreate_Notification

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Notification`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status | `"sending"` |  |  |
| txType | `"NTF"` |  |  |
| sentfrom_name | `$M.getString("send_byName")` |  |  |
| sentfrom_email | `$VG.getProperty("NOTIFICATION_EMAIL")` |  |  |
| sentto_name | `$M.getString("issue_byName")` |  |  |
| sentto_email | `$M.getString("mail_to")` |  |  |
| subject | `$M.getString("subject")` |  |  |
| content | `"ชื่อลูกค้า \"" + $MITEM.getString("CUSTOMERNAME") + "\" โปรเจค \"" + $MITEM.getString("PROJECT_NAME") + "\" ประเภท \"" + $MITEM.getString("JOBTYPENAME") + "\" เริ่มงาน \"" + $MITEM.getString("RECEIVED_DATE") + "\" กำหนดโปรเจค \"" + $MITEM.getDate("PROJECT_DUEDATE") + "\" <br>" + "ผู้รับผิดชอบปัจจุบัน \"" + $MITEM.getString("RESPONSIBLE_BYNAME") + " \" สถานะงาน \"" + $MITEM.getString("JOBSTATUSNAME") + " \" <br> ผู้ของาน \"" + $M.getString("issue_byName") + " \" หัวข้อ \"" + $M.getString("taskrequestName") + " \" <br> ผู้รับงาน \"" + $MITEM.getString("assign_toName")+ " \" กำหนดเสร็จ \"" + $MITEM.getString("require_date") + "\" <br>" + "รายละเอียด : " + $M.getString("description")` |  |  |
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

