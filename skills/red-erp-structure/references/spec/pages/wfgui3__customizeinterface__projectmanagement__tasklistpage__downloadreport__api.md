# หน้า JSP: `wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api`

7 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api/api_monitoring_controller.jsp`

- 15 บรรทัด
- เรียกหน้าอื่น: `api_monitoring_import.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api/api_monitoring_import.jsp`

- 140 บรรทัด · ตอบ JSON
- พารามิเตอร์: `synchronizedKey`, `type`
- include: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`
- เรียกหน้าอื่น: `/acewebservice/apiprocess/_ace_api_inc.jsp`, `/acewebservice/apiprocess/api_process_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api/mainpage_api.jsp`

- ชื่อ/หัวข้อ: System Monitoring · 233 บรรทัด
- พารามิเตอร์: `todate`, `fromdate`, `isApi`
- อ่านตาราง: `wfmonitoringstandardchkconf_api`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/user_monitoring/monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/user_monitoring/monitorsystem_inc.jsp`, `view_check_standard_error_api.jsp`, `view_check_standard_error_excel_api.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api/view_check_standard_error_api.jsp`

- 1136 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`
- อ่านตาราง: `businesspartnerbusinesspartner`, `gdgd`, `wfapidatatype`, `wfdownloadexceldatatype`, `wfmonitoringstandardchkconf_api`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`, `upload.jsp`, `view_check_api.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api/view_check_standard_error_excel_api.jsp`

- 450 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfapidatatype`, `wfmonitoringstandardchkconf_api`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api/view_check_standard_error_exp.jsp`

- 617 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`
- อ่านตาราง: `businesspartnerbusinesspartner`, `gdgd`, `wfdownloadexceldatatype`, `wfmonitoringstandardchkconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/api/wf-processdata-link.jsp`

- 46 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `/jsp/wfgui3/customizeinterface/customize1/user_monitoring/api/mainpage_api.jsp`

