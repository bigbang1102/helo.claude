# หน้า JSP: `myreport`

6 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `myreport/add_myreport.jsp`

- 88 บรรทัด
- พารามิเตอร์: `reportCode`, `reportName`, `reportDescription`, `addshortcut`, `ExternalWhereClause`, `reportPath`, `reportorderBy`, `includefile`, `exportTo`, `paramCount`, `paramName`, `paramCaption`, `paramDataType`, `paramValue`, `orderno`
- เขียนตาราง: `insert redmyreport`, `insert redmyreportdetail`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `insert_myreport.jsp`

## `myreport/config_myreport.jsp`

- 875 บรรทัด
- พารามิเตอร์: `reportCode`

## `myreport/filter_myreport.jsp`

- ชื่อ/หัวข้อ: My Report · 549 บรรทัด
- พารามิเตอร์: `reportCode`, `reportName`, `reportDescription`, `fromShortcut`
- อ่านตาราง: `redmyreport`, `redmyreportdetail`
- include: `/reporttemplate/report-tools.jsp`
- เรียกหน้าอื่น: `/reporttemplate/report-tools.jsp`, `/report_parameter.jsp`, `/myreport/update_shortcut_myreport.jsp`

## `myreport/function_myreport.jsp`

- 144 บรรทัด
- เรียกหน้าอื่น: `/myreport/add_myreport.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`

## `myreport/save_config_myreport.jsp`

- 100 บรรทัด

## `myreport/update_shortcut_myreport.jsp`

- 80 บรรทัด
- พารามิเตอร์: `reportCode`, `reportName`, `reportDescription`, `addShortcut`, `action`
- อ่านตาราง: `redmyreport`, `redmyreportdetail`
- เขียนตาราง: `delete redmyreport`, `delete redmyreportdetail`, `update redmyreport`

