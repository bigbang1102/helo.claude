# หน้า JSP: `acewebservice/api/monitoring`

51 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/api/monitoring/_monitor_ace.jsp`

- ชื่อ/หัวข้อ: Import/Export Monitoring Summary By Date · 259 บรรทัด
- พารามิเตอร์: `log_type`, `page`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`, `_monitor_error_importmaterial_filter.jsp`, `_monitor_importmaterial_report.jsp`, `_monitor_error_saletran_filter.jsp`, `_monitor_ace_call_redo_bydate_filter.jsp`, `_monitor_saletran_excel_filter.jsp`, `_monitor_saletran_excel_all_filter.jsp`, `_monitor_import_saletran_report.jsp`, `_monitor_error_saleorder_filter.jsp`, `_monitor_saleorder_excel_all_filter.jsp`, `_monitor_import_saleorder_report.jsp`, `_monitor_transaction_report.jsp`, `_monitor_view_filter.jsp`, `_monitor_view_transactiondate_filter.jsp`, `_monitor_ace_call_detail.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_detail.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 126 บรรทัด
- พารามิเตอร์: `log_condition`, `date`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`, `_monitor_ace_call_subtask_all.jsp`, `_monitor_ace_call_subtask_all_excel.jsp`, `_monitor_ace_call_subdetail.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_redo.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 136 บรรทัด
- พารามิเตอร์: `log_id`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_redo_bydate.jsp`

- 91 บรรทัด · ตอบ JSON
- พารามิเตอร์: `bill_date`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_redo_bydate_filter.jsp`

- ชื่อ/หัวข้อ: Redo By Date · 37 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_ace_call_redo_bydate.jsp`, `_monitor_ace_cancel_saletran.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_subdetail.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 125 บรรทัด
- พารามิเตอร์: `log_id`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`, `_monitor_ace_call_redo.jsp`, `_monitor_ace_call_subtask_all.jsp`, `_monitor_ace_call_subtaskdetail.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_subtask_all.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 114 บรรทัด
- พารามิเตอร์: `log_id`, `view_type`, `selectDate`, `logWhere`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_subtask_all_excel.jsp`

- 224 บรรทัด
- พารามิเตอร์: `log_id`, `view_type`, `selectDate`, `logWhere`
- Facade: `WFControllerFacade`, `SalepersonFacade`, `OutletFacade`, `MaterialFacade`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_call_subtaskdetail.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 70 บรรทัด
- พารามิเตอร์: `keychk1`, `keychk2`, `keychk3`, `keychk4`, `keychk5`, `keyValue`, `log_id`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_cancel_saletran.jsp`

- ชื่อ/หัวข้อ: Cancel SaleTran · 46 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_ace_cancel_saletran_view.jsp`

## `acewebservice/api/monitoring/_monitor_ace_cancel_saletran_process.jsp`

- 111 บรรทัด · ตอบ JSON
- พารามิเตอร์: `bill_book`, `bill_no`, `item_no`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_cancel_saletran_view.jsp`

- 83 บรรทัด · ตอบ JSON
- พารามิเตอร์: `bill_book`, `bill_no`, `item_no`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_ace_cancel_saletran_process.jsp`

## `acewebservice/api/monitoring/_monitor_ace_config.jsp`

- 44 บรรทัด · ตอบ JSON
- อ่านตาราง: `btncvariable`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_config_schedule.jsp`

- 64 บรรทัด · ตอบ JSON
- อ่านตาราง: `btncsynchronizedprocess`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_ace_detail.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 114 บรรทัด
- พารามิเตอร์: `date`

## `acewebservice/api/monitoring/_monitor_ace_detail_export.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 114 บรรทัด
- พารามิเตอร์: `date`

## `acewebservice/api/monitoring/_monitor_ace_detail_import.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 108 บรรทัด
- พารามิเตอร์: `date`

## `acewebservice/api/monitoring/_monitor_customer.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Summary By Date · 171 บรรทัด
- พารามิเตอร์: `page`
- เรียกหน้าอื่น: `_monitor_customer_detail.jsp`

## `acewebservice/api/monitoring/_monitor_customer_detail.jsp`

- ชื่อ/หัวข้อ: Webservice Controller Monitoring Detail · 114 บรรทัด
- พารามิเตอร์: `date`

## `acewebservice/api/monitoring/_monitor_download_excel_file.jsp`

- 433 บรรทัด
- พารามิเตอร์: `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wsdownloadexcel`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `download_excel_file.jsp`

## `acewebservice/api/monitoring/_monitor_error_importmaterial_filter.jsp`

- ชื่อ/หัวข้อ: Import/Export Monitoring · 60 บรรทัด
- พารามิเตอร์: `uploadfileName`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_error_importmaterial_report.jsp`

## `acewebservice/api/monitoring/_monitor_error_importmaterial_report.jsp`

- 105 บรรทัด · ตอบ JSON
- พารามิเตอร์: `uploadfileName`, `checkstatus`
- อ่านตาราง: `importdataimportmaterial`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_error_importprospect_filter.jsp`

- ชื่อ/หัวข้อ: Import/Export Monitoring · 60 บรรทัด
- พารามิเตอร์: `uploadfileName`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_error_importprospect_report.jsp`

## `acewebservice/api/monitoring/_monitor_error_importprospect_report.jsp`

- 110 บรรทัด · ตอบ JSON
- พารามิเตอร์: `uploadfileName`, `checkstatus`
- อ่านตาราง: `importprospectimportlead`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_error_saleorder_filter.jsp`

- ชื่อ/หัวข้อ: Import/Export Monitoring Summary By Date · 34 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_error_saleorder_report.jsp`

## `acewebservice/api/monitoring/_monitor_error_saleorder_report.jsp`

- 236 บรรทัด · ตอบ JSON
- พารามิเตอร์: `checkstatus`, `bill_date_from`, `bill_date_to`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_error_saletran_filter.jsp`

- ชื่อ/หัวข้อ: Import/Export Monitoring Summary By Date · 34 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_error_saletran_report.jsp`

## `acewebservice/api/monitoring/_monitor_error_saletran_report.jsp`

- 613 บรรทัด · ตอบ JSON
- พารามิเตอร์: `checkstatus`, `bill_date_from`, `bill_date_to`
- Facade: `MaterialFacade`, `OutletFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStaus`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_ace_t_outbound.jsp`, `redo_ob_api_mainpage.jsp`

## `acewebservice/api/monitoring/_monitor_import_saleorder_report.jsp`

- 139 บรรทัด · ตอบ JSON
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_import_saletran_report.jsp`

- 182 บรรทัด · ตอบ JSON
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_importmaterial_report.jsp`

- 112 บรรทัด · ตอบ JSON
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_import_saleorder_report.jsp`

## `acewebservice/api/monitoring/_monitor_inc.jsp`

- 139 บรรทัด

## `acewebservice/api/monitoring/_monitor_log_report_customer.jsp`

- ชื่อ/หัวข้อ: Monitor Customer · 107 บรรทัด

## `acewebservice/api/monitoring/_monitor_main.jsp`

- ชื่อ/หัวข้อ: Import/Export Monitoring Summary By Date · 37 บรรทัด
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`, `_monitor_ace.jsp`, `_monitor_ace_config.jsp`, `_monitor_ace_config_schedule.jsp`

## `acewebservice/api/monitoring/_monitor_saleorder_excel.jsp`

- 186 บรรทัด
- พารามิเตอร์: `tx_date_from`, `tx_date_to`, `securitykey`, `selectDate`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_saleorder_excel_all.jsp`

- 181 บรรทัด
- พารามิเตอร์: `tx_date_from`, `tx_date_to`, `securitykey`, `selectDate`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_saleorder_excel_all_filter.jsp`

- ชื่อ/หัวข้อ: Saleorder By txdate All · 35 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_saleorder_excel_all.jsp`

## `acewebservice/api/monitoring/_monitor_saleorder_excel_filter.jsp`

- ชื่อ/หัวข้อ: Saleorder By txdate · 35 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_Saleorder_excel.jsp`

## `acewebservice/api/monitoring/_monitor_saletran_excel.jsp`

- 201 บรรทัด
- พารามิเตอร์: `bill_date_from`, `bill_date_to`, `securitykey`, `selectDate`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_saletran_excel_all.jsp`

- 196 บรรทัด
- พารามิเตอร์: `bill_date_from`, `bill_date_to`, `securitykey`, `selectDate`
- include: `_monitor_inc.jsp`
- เรียกหน้าอื่น: `_monitor_inc.jsp`

## `acewebservice/api/monitoring/_monitor_saletran_excel_all_filter.jsp`

- ชื่อ/หัวข้อ: Saletran By bill_date All · 35 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_saletran_excel_all.jsp`

## `acewebservice/api/monitoring/_monitor_saletran_excel_filter.jsp`

- ชื่อ/หัวข้อ: Saletran By bill_date · 35 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_saletran_excel.jsp`

## `acewebservice/api/monitoring/_monitor_transaction_report.jsp`

- 107 บรรทัด · ตอบ JSON
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/_monitor_view_filter.jsp`

- ชื่อ/หัวข้อ: Check Daily Record · 35 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_view_report.jsp`

## `acewebservice/api/monitoring/_monitor_view_report.jsp`

- 120 บรรทัด · ตอบ JSON
- พารามิเตอร์: `bill_date_from`, `bill_date_to`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_download_excel_file.jsp`

## `acewebservice/api/monitoring/_monitor_view_report_transactiondate.jsp`

- 129 บรรทัด · ตอบ JSON
- พารามิเตอร์: `bill_date_from`, `bill_date_to`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_download_excel_file.jsp`

## `acewebservice/api/monitoring/_monitor_view_transactiondate_filter.jsp`

- ชื่อ/หัวข้อ: Check View By Transaction Date · 35 บรรทัด
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_monitor_view_report_transactiondate.jsp`

## `acewebservice/api/monitoring/check_saletran.jsp`

- 419 บรรทัด · ตอบ JSON
- พารามิเตอร์: `bill_book`, `bill_no`
- Facade: `MaterialFacade`, `OutletFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.F16_01_CheckStockStaus`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `_ace_t_outbound.jsp`

## `acewebservice/api/monitoring/download_excel_file.jsp`

- 433 บรรทัด
- พารามิเตอร์: `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `p_saleDateFrom`, `p_saleDateTo`
- อ่านตาราง: `wfdownloadexceldatatype`, `wsdownloadexcel`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

## `acewebservice/api/monitoring/redo_ob_api_mainpage.jsp`

- 87 บรรทัด · ตอบ JSON
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`, `redo_ob_api_process.jsp`

## `acewebservice/api/monitoring/redo_ob_api_process.jsp`

- 82 บรรทัด · ตอบ JSON
- พารามิเตอร์: `obTxNo`
- Facade: `WFControllerFacade`
- include: `../_ace_api_inc.jsp`
- เรียกหน้าอื่น: `../_ace_api_inc.jsp`

