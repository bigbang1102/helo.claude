# หน้า JSP: `wfgui3/customizeinterface/customize1/downloadreport/userrole`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/userrole/download_user_role.jsp`

- 149 บรรทัด
- Facade: `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/jsp/wfgui3/customizeinterface/customize1/userrole/download_userrole_file.jsp`, `/jsp/util/display/lookupM.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/userrole/download_userrole2_file.jsp`

- 173 บรรทัด
- พารามิเตอร์: `storagelocationcode`
- อ่านตาราง: `users`
- BP ที่อ้าง: `GEN_MM_001_GR`, `GEN_AC_008_GltxCenter`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/userrole/download_userrole_file.jsp`

- 183 บรรทัด
- พารามิเตอร์: `storagelocationcode`
- อ่านตาราง: `users`
- ฟังก์ชันที่เรียก: `APIService.loadInventoryView`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `downloadfile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/downloadreport/userrole/userrole_filter.jsp`

- 82 บรรทัด
- พารามิเตอร์: `reportCode`, `pattern`
- Facade: `EmployeeFacade`
- include: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `download_userrole2_file.jsp`

