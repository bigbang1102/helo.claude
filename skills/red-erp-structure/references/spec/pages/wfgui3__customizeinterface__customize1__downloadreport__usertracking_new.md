# หน้า JSP: `wfgui3/customizeinterface/customize1/downloadreport/usertracking_new`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/usertracking_new/download_usertracking_file.jsp`

- 267 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdidatalog`, `wfdidatalogdetail`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/usertracking_new/usertracking_filter.jsp`

- 98 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/date-from-to.jsp`, `download_usertracking_file.jsp`

