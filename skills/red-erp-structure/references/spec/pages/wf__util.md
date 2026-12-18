# หน้า JSP: `wf/util`

5 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wf/util/wf-docflow-showdetail.jsp`

- 218 บรรทัด
- พารามิเตอร์: `txNo`

## `WEB-INF/jsp/wf/util/wf-docflow-status.jsp`

- 235 บรรทัด
- พารามิเตอร์: `externalSQLWhere`, `fiReportCode`, `period`, `fiscalyears`
- เรียกหน้าอื่น: `/jsp/pr/pr/pr/pr-controller.jsp`

## `WEB-INF/jsp/wf/util/wf-sendmail-doclist.jsp`

- 294 บรรทัด
- พารามิเตอร์: `externalSQLWhere`, `fiReportCode`, `period`, `fiscalyears`
- อ่านตาราง: `wfdiemailstatus`
- เรียกหน้าอื่น: `/jsp/wf/util/wf-sendmail-pdf.jsp`, `/jsp/wf/util/wf-update-sendmail-doclist.jsp`
- URL ภายนอก: `http://10.4.4.197/sendmail.php`

## `WEB-INF/jsp/wf/util/wf-sendmail-pdf.jsp`

- 65 บรรทัด
- พารามิเตอร์: `txType`, `stNameWork`, `txNo`

## `WEB-INF/jsp/wf/util/wf-update-sendmail-doclist.jsp`

- 168 บรรทัด
- พารามิเตอร์: `uTxType`, `uTxNo`, `uStatus`

