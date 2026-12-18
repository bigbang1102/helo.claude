# หน้า JSP: `wfgui3/customizeinterface/customize3/report`

27 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/create_temp_obpay.jsp`

- 130 บรรทัด
- พารามิเตอร์: `processmonth`, `processyear`, `externalSQLWhere`, `fromTxdate`, `toTxdate`, `movement`, `status`, `saleperson`, `storagelocation`, `deliveryplace`, `branch`, `outlet`
- อ่านตาราง: `branchbranch`, `businesspartnerbusinesspartner`, `deliveryplacedeliveryplace`, `documentcategorydocumentcategory`, `movementtypemovementtype`, `outletoutlet`, `pos_obpay_report`, `posoutbounddeliveryposoutbounddelivery`, `posoutbounddeliveryposoutbounddeliverymaterialitem`, `posoutbounddeliveryposoutbounddeliverypaymentitem`, `receivemethodreceivemethod`, `salepersonsaleperson`, `storagelocationstoragelocation`
- เขียนตาราง: `delete pos_obpay_report`, `insert pos_obpay_report`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/create_temp_pos_addDayEnd.jsp`

- 69 บรรทัด
- อ่านตาราง: `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `temp_pos_addmonthend_sumob_report`
- เขียนตาราง: `delete temp_pos_addmonthend_sumob_report`, `insert temp_pos_addmonthend_sumob_report`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/create_temp_pos_addMonthEnd.jsp`

- 134 บรรทัด
- พารามิเตอร์: `tmp`
- อ่านตาราง: `branchbranch`, `businesspartnerbusinesspartner`, `dayendtransactiondayendtransaction`, `deliveryplacedeliveryplace`, `documentcategorydocumentcategory`, `movementtypemovementtype`, `outbounddeliveryoutbounddelivery`, `outbounddeliveryoutbounddeliverymaterialitem`, `outbounddeliveryoutbounddeliverypaymentitem`, `outletoutlet`, `receivemethodreceivemethod`, `salepersonsaleperson`, `storagelocationstoragelocation`, `temp_pos_addmonthend_sumob_report`
- เขียนตาราง: `delete temp_pos_addmonthend_sumob_report`, `insert temp_pos_addmonthend_sumob_report`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/create_temp_pospay.jsp`

- 82 บรรทัด
- พารามิเตอร์: `fromTxdate`, `toTxdate`
- อ่านตาราง: `pos_dayendpay_report`, `posdayendposdayend`
- เขียนตาราง: `delete pos_dayendpay_report`, `insert pos_dayendpay_report`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_check_barcode.jsp`

- 170 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize3/posinterface/posinterfacereportxml.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_dayend.jsp`

- ชื่อ/หัวข้อ: Report · 454 บรรทัด
- พารามิเตอร์: `sort1`, `sort2`, `sort3`, `reportName`, `reportCode`, `reportType`, `txtype`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/report_parameter.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-from-to.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_dayend_1.jsp`

- ชื่อ/หัวข้อ: Report · 468 บรรทัด
- พารามิเตอร์: `sort1`, `sort2`, `sort3`, `reportName`, `reportCode`, `txtype`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/report_parameter.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-from-to.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_movement_date_V3.jsp`

- 637 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_movement.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-from-to-special.jsp`, `/reference-data-one-select.jsp`, `/reference-data-adv.jsp`, `/reference-data-no-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reference-data-property.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/reportdefault/report_erp_mm/create_tempreport_inventory/create_temp_inventorytransection.jsp`, `/reportdefault/report_erp_mm/create_tempreport_inventory/create_temp_inventorystatus_download_excel.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status.jsp`

- 368 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/orderby-constant-no-adv.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_2.jsp`

- 588 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reference-data-one-select.jsp`, `/reference-data-no-adv.jsp`, `/reference-data-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_erp_mm/inventory_status_weight/create_temp_inventory_serial.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_V2.jsp`

- 666 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reference-data-one-select.jsp`, `/reference-data-no-adv.jsp`, `/reference-data-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reference-data-property.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_V3.jsp`

- 623 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reference-data-one-select.jsp`, `/reference-data-no-adv.jsp`, `/reference-data-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reference-data-property.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_V3_2.jsp`

- 595 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status_warehouse.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reference-data-one-select.jsp`, `/reference-data-no-adv.jsp`, `/reference-data-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reference-data-property.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_consign.jsp`

- 366 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/orderby-constant-no-adv.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_location.jsp`

- 620 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `outletoutlet`, `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status_warehouse.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reference-data-adv.jsp`, `/reference-data-no-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_erp_mm/inventory_new_serial/create_temp_inventory_serial_location.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_location_consign.jsp`

- 654 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `outletoutlet`, `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status_warehouse_consign.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reference-data-adv.jsp`, `/reference-data-no-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_erp_mm/inventory_new_serial/create_temp_inventory_serial_location.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_serial.jsp`

- 595 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `outletoutlet`, `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_erp_mm/inventory_new_serial/create_temp_inventory_serial.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_serial_consign.jsp`

- 588 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `outletoutlet`, `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status_consign.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_erp_mm/inventory_new_serial/create_temp_inventory_serial.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_inventory_status_serial_location_consign.jsp`

- 629 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/inventory_status_warehouse_consign.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reference-data-one-select.jsp`, `/reference-data-adv.jsp`, `/reference-data-no-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_erp_mm/inventory_new_serial/create_temp_inventory_serial_location.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_pos_listing_1.jsp`

- ชื่อ/หัวข้อ: Report · 272 บรรทัด
- พารามิเตอร์: `sort1`, `sort2`, `sort3`, `reportName`, `reportCode`, `reportType`, `txtype`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/myreport/function_myreport.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reportdefault/report_gold_trade/create_temp_pos_addDayEnd.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_gold_trade/create_temp_obpay.jsp`, `/jsp/wfgui3/customizeinterface/customize2/report/create_temp_obpay.jsp`, `/myreport/function_myreport.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_pos_listing_B.jsp`

- 480 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/pos_listing_B.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-from-to.jsp`, `/reportdefault/report_gold_trade/create_temp_obpay.jsp`, `/jsp/wfgui3/customizeinterface/customize2/report/create_temp_obpay.jsp`, `/reportdefault/report_erp_sd/create_tempreport/create_temp_posobpay.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_pos_listing_B_2.jsp`

- 688 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `propertyproperty`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/myreport/includefile/pos_listing_B.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-from-to.jsp`, `/reference-data-no-adv.jsp`, `/reference-data-adv.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/report_erp_sd/create_tempreport/create_temp_posgold.jsp`, `/jsp/util/displayxml/displayreportxml.jsp`, `/reporttemplate/template2/filterdisplayreportxml.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_pos_listing_addDayEnd.jsp`

- ชื่อ/หัวข้อ: Report · 250 บรรทัด
- พารามิเตอร์: `sort1`, `sort2`, `sort3`, `reportName`, `reportCode`, `reportType`, `txtype`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/myreport/function_myreport.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-as-of.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_gold_trade/pos_listing/create_temp_pos_addDayEnd.jsp`, `/reportdefault/report_gold_trade/create_temp_obpay.jsp`, `/jsp/wfgui3/customizeinterface/customize3/report/create_temp_pospay.jsp`, `/myreport/function_myreport.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_pos_listing_addMonthEnd.jsp`

- ชื่อ/หัวข้อ: Report · 269 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/date-from-to.jsp`, `/reportdefault/report_gold_trade/pos_listing/create_temp_pos_addMonthEnd.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_gold_trade/create_temp_obpay.jsp`, `/jsp/wfgui3/customizeinterface/customize3/report/create_temp_obpay.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/filter_serialnumber_movement.jsp`

- 244 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- อ่านตาราง: `outletoutlet`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/reference-data-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/getreportgroup.jsp`

- 185 บรรทัด
- พารามิเตอร์: `datatab`
- อ่านตาราง: `pos_report`, `pos_report_detail`, `usermenu`
- ฟังก์ชันที่เรียก: `ReportFunction.getReportPOS`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize3/report/pos_report.jsp`

- ชื่อ/หัวข้อ: Back to previous · 227 บรรทัด
- พารามิเตอร์: `variablegroup`, `titlename`, `subtaskname`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/jsp/wfgui3/customizeinterface/customize3/report/getreportgroup.jsp`, `/jsp/wfgui3/customizeinterface/customizemainmenu/maincustomizemenu.jsp`

