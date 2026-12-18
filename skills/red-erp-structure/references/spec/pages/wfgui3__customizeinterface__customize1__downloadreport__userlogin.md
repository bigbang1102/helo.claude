# หน้า JSP: `wfgui3/customizeinterface/customize1/downloadreport/userlogin`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/userlogin/download_userlogin_file.jsp`

- 175 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wflogintracking`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/userlogin/userlogin_filter.jsp`

- 98 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to.jsp`, `download_userlogin_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/userlogin/userlogin_filter2.jsp`

- 97 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to.jsp`, `download_userlogin_file.jsp`

