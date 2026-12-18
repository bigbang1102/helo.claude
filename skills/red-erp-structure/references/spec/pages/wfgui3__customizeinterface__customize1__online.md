# หน้า JSP: `wfgui3/customizeinterface/customize1/online`

12 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/createdata.jsp`

- 636 บรรทัด · ใช้ transaction (autocommit=false)
- พารามิเตอร์: `reportCode`, `createtemp`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`
- อ่านตาราง: `conf_report_ms`, `wfapidatatype`, `wfmonitoringstandardchkconf_api`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `view_standard_napreport.jsp`, `upload.jsp`, `view_check_api.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/createdata1.jsp`

- 605 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`
- อ่านตาราง: `conf_report_ms`, `wfapidatatype`, `wfmonitoringstandardchkconf_api`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `upload.jsp`, `view_check_api.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/createdata_excel.jsp`

- 636 บรรทัด · ใช้ transaction (autocommit=false)
- พารามิเตอร์: `reportCode`, `createtemp`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`
- อ่านตาราง: `conf_report_ms`, `wfapidatatype`, `wfmonitoringstandardchkconf_api`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `view_standard_napreport_excel.jsp`, `upload.jsp`, `view_check_api.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/displayFunction.jsp`

- 1723 บรรทัด
- พารามิเตอร์: `sum_findNum`, `st_fieldList`, `find_field_`, `find_value_`
- อ่านตาราง: `wfdisplayfieldattribute`, `wfdisplayitemcategory`, `wfdisplayitemmode`, `wfdisplayitemsubtab`, `wfdisplaymap`, `wfreferencesvcfilter`, `wfreferencesvcfilterexpression`
- Facade: `StorageFacade`, `WarehouseFacade`, `DocumentTypeFacade`, `WFUtilityFacade`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/download_excel_file.jsp`

- 476 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `p_saleDateFrom`, `p_saleDateTo`, `property`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/mainpage_api.jsp`

- ชื่อ/หัวข้อ: REPORT N-APP · 277 บรรทัด
- พารามิเตอร์: `isApi`
- อ่านตาราง: `lwfdownloadreport`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `createdata.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/mainpage_excel.jsp`

- ชื่อ/หัวข้อ: Export Excel N-APP · 273 บรรทัด
- พารามิเตอร์: `isApi`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/testdata.jsp`

- 278 บรรทัด · ใช้ transaction (autocommit=false)
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/view_check_standard_error_api.jsp`

- 772 บรรทัด
- พารามิเตอร์: `namevalue`, `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `search_`
- อ่านตาราง: `lwfdownloaddatatype`, `lwfdownloadreport`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/mydb.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/mydb.jsp`, `view_check_standard_error_api_moo.jsp`, `view_check_api.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/view_standard_napreport.jsp`

- 1088 บรรทัด
- พารามิเตอร์: `ascDescFlag`, `propertyFlag`, `sortTypeValue`, `createtemp`, `reportCode`, `externalSQLWhere`, `externalhaving`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `firstLoad`, `action`, `itemName`, `next`, `di_limit_perpage`, `pageNumber`, `_pageNo`, `selectPageNo`, `totalRow`, `search_`, `property`
- อ่านตาราง: `lwfdownloaddatatype`, `lwfdownloadreport`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `displayFunction.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/view_standard_napreport_excel.jsp`

- 996 บรรทัด
- พารามิเตอร์: `ascDescFlag`, `propertyFlag`, `sortTypeValue`, `createtemp`, `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`, `firstLoad`, `action`, `itemName`, `next`, `di_limit_perpage`, `pageNumber`, `_pageNo`, `selectPageNo`, `totalRow`, `search_`, `property`
- อ่านตาราง: `lwfdownloaddatatype`, `lwfdownloadreport`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/wfgui3/wf-moreinfofunction-mgui3.jsp`, `displayFunction.jsp`, `view_standard_napreport.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/online/wf-processdata-link.jsp`

- 36 บรรทัด
- เรียกหน้าอื่น: `/jsp/wfgui3/customizeinterface/customize1/online/view_check_standard_error_api_Copy.jsp`

