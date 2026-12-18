# หน้า JSP: `wfgui3/customizeinterface/customize1/downloadreport/material`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/material/download_material_file.jsp`

- 264 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `materialmaterial`, `wfdidatalog`, `wfdidatalogdetail`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/material/material_filter.jsp`

- 77 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `download_material_file.jsp`

