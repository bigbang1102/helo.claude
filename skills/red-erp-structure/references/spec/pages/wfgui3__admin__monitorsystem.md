# หน้า JSP: `wfgui3/admin/monitorsystem`

34 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/mainpage.jsp`

- ชื่อ/หัวข้อ: System Monitoring · 479 บรรทัด
- พารามิเตอร์: `todate`, `fromdate`, `isApi`
- อ่านตาราง: `wfmonitoringstandardchkconf`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_check_validate_frontend.jsp`, `view_check_wfactionlisterrorlog.jsp`, `/acewebservice/api/monitoring/_monitor_main.jsp`, `runcheckdata.jsp`, `view_check_systemdata.jsp`, `view_check_status_exceptional.jsp`, `view_check_header_item.jsp`, `view_check_standard_error.jsp`, `view_check_standard_error_excel.jsp`, `view_check_cost_ob.jsp`, `view_check_cost_ob_ar.jsp`, `view_check_wfworklisterror.jsp`, `view_data0.jsp`, `view_data1.jsp`, `view_data2.jsp`, `view_data3.jsp`, `view_data3_1.jsp`, `view_data_mass_create.jsp`, `view_data_mass.jsp` … (+5)

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/mainpagemin.jsp`

- ชื่อ/หัวข้อ: System Monitoring · 84 บรรทัด
- อ่านตาราง: `wfmonitoringstandardusageconf`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_check_standard_usage_excel.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/monitorsystem_inc.jsp`

- 174 บรรทัด
- อ่านตาราง: `popo`, `pripri`, `prpr`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/runcheckdata.jsp`

- 444 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `wfcheckdataerrorlog`
- เขียนตาราง: `delete wfcheckdataerrorlog`, `insert wfcheckdataerrorlog`
- include: `/WEB-INF/jsp/wfgui3/admin/monitorsystem/runcheckdata1.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/admin/monitorsystem/runcheckdata1.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/runcheckdata1.jsp`

- 59 บรรทัด

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/validate_data.jsp`

- 98 บรรทัด
- เขียนตาราง: `insert wfcheckdataerrorlog`
- Facade: `PrFacade`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_cost_ob.jsp`

- 94 บรรทัด · ตอบ JSON
- พารามิเตอร์: `docstatus`
- อ่านตาราง: `gigimaterialitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `wfdi`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_cost_ob_ar.jsp`

- 94 บรรทัด · ตอบ JSON
- พารามิเตอร์: `docstatus`
- อ่านตาราง: `gigimaterialitem`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `wfdi`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_header_item.jsp`

- 102 บรรทัด · ตอบ JSON
- พารามิเตอร์: `itemname`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_standard_error.jsp`

- 502 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wfmonitoringstandardchkconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_standard_error_excel.jsp`

- 450 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wfmonitoringstandardchkconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_standard_usage_excel.jsp`

- 449 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wfmonitoringstandardusageconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_status_exceptional.jsp`

- 81 บรรทัด · ตอบ JSON
- พารามิเตอร์: `docstatus`, `list_txtype`, `toDate`, `fromDate`
- อ่านตาราง: `wfdi`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_systemdata.jsp`

- 58 บรรทัด · ตอบ JSON
- อ่านตาราง: `wfcheckdataerrorlog`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_validate_frontend.jsp`

- 60 บรรทัด · ตอบ JSON
- อ่านตาราง: `wfvalidateutil_error_log`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_wfactionlisterrorlog.jsp`

- 70 บรรทัด · ตอบ JSON
- อ่านตาราง: `wfactionlisterrorlog`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_check_wfworklisterror.jsp`

- 70 บรรทัด · ตอบ JSON
- อ่านตาราง: `wfworklisterror`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data0.jsp`

- 72 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data1.jsp`

- 80 บรรทัด · ตอบ JSON
- พารามิเตอร์: `empType`, `reportName`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data1_1.jsp`

- 81 บรรทัด · ตอบ JSON
- พารามิเตอร์: `empType`, `reportName`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data1.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data2.jsp`

- 126 บรรทัด · ตอบ JSON
- อ่านตาราง: `wfdi`
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data3.jsp`

- 108 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data2.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data3_1.jsp`

- 110 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data2.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data4.jsp`

- 176 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data4_2.jsp`

- 171 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data4.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data4_3.jsp`

- 148 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data4.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data5.jsp`

- 130 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data5_1.jsp`

- 80 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data6_1.jsp`

- 162 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data4.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data6_2.jsp`

- 155 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data4.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data7.jsp`

- 103 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data2_1.jsp`, `view_data2_2.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data8.jsp`

- 112 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data2_1.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data_mass.jsp`

- 93 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data2_2.jsp`

## `WEB-INF/jsp/wfgui3/admin/monitorsystem/view_data_mass_create.jsp`

- 87 บรรทัด · ตอบ JSON
- include: `monitorsystem_inc.jsp`
- เรียกหน้าอื่น: `monitorsystem_inc.jsp`, `view_data2_2.jsp`

