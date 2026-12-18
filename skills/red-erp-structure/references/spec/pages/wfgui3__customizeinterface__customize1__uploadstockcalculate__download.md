# หน้า JSP: `wfgui3/customizeinterface/customize1/uploadstockcalculate/download`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/download/download_inventorycalculate.jsp`

- 419 บรรทัด
- พารามิเตอร์: `reportCode`, `externalSQLWhere`, `externalSQLOrderBy`, `sort_order2`, `sort_order1`, `filter_fromdate`, `filter_todate`, `reportsqlCode`
- อ่านตาราง: `wfdownloadexceldatatype`, `wfmonitoringstandardchkconf`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `download_excel_file.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/download/download_stock_file.jsp`

- 260 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `materialgroupcode`, `materialsubgroupcode`
- อ่านตาราง: `materialsubgroupmaterialsubgroup`, `serialnumberserialnumber`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `APIService.loadInventoryView`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `downloadfile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/download/download_stock_filter.jsp`

- 224 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/download/download_stock_file.jsp`, `/jsp/util/display/lookupM.jsp`

