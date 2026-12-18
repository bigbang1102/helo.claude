# หน้า JSP: `wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport`

10 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/_monitor_ace_call_redo_bydate.jsp`

- 337 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `bill_start_date`, `bill_end_date`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `/jsp/wfgui3/customizeinterface/customize1/user_monitoring/update_redo_refdocno.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/mainpage.jsp`

- ชื่อ/หัวข้อ: System Monitoring · 236 บรรทัด
- พารามิเตอร์: `todate`, `fromdate`, `isApi`
- อ่านตาราง: `wfmonitoringstandardchkconf`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_check_standard_error.jsp`, `view_check_standard_error_excel.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/monitorsystem_inc.jsp`

- 237 บรรทัด
- อ่านตาราง: `popo`, `pripri`, `prpr`, `systemparametersystemparameterparamitem`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/redo_page.jsp`

- ชื่อ/หัวข้อ: Redo By Date · 148 บรรทัด
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `_monitor_ace_call_redo_bydate.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/update_redo_refdocno.jsp`

- 32 บรรทัด
- พารามิเตอร์: `index`, `table`, `refdocno_`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/validate_data.jsp`

- 98 บรรทัด
- เขียนตาราง: `insert wfcheckdataerrorlog`
- Facade: `PrFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/view_check_standard_error.jsp`

- 519 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wfmonitoringstandardchkconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/view_check_standard_error_excel.jsp`

- 450 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wfmonitoringstandardchkconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/view_check_standard_usage_excel.jsp`

- 449 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wfmonitoringstandardusageconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/downloadreport/wf-processdata-link.jsp`

- 51 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `/jsp/wfgui3/customizeinterface/customize1/user_monitoring/mainpage.jsp`, `/jsp/wfgui3/customizeinterface/customize1/user_monitoring/redo_page.jsp`

