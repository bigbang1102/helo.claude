# หน้า JSP: `wfgui3/customizeinterface/customize1/downloadreport/usertracking`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/usertracking/download_usertracking_file.jsp`

- 186 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `employeeemployee`, `users`, `wfworklisthistory`
- BP ที่อ้าง: `GEN_MM_001_GR`, `GEN_AC_008_GltxCenter`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/usertracking/usertracking_filter.jsp`

- 101 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to.jsp`, `download_usertracking_file.jsp`

