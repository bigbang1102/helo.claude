# หน้า JSP: `acewebservice/report_barcode/ngg_gold`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/report_barcode/ngg_gold/create_temp_barcode_report_gold.jsp`

- 172 บรรทัด
- อ่านตาราง: `materialmaterial`, `materialmaterial_property`, `materialmaterialassembleitem`, `serialnumberserialnumber`, `serialnumberserialnumbertrackingitem`, `temp_report_upload_printbarcode`
- เขียนตาราง: `insert temp_report_printbarcode_gold`, `update temp_report_upload_printbarcode`
- ฟังก์ชันที่เรียก: `CoreFunction.F02_02_getPriceConditionData`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `acewebservice/report_barcode/ngg_gold/filter_barcode.jsp`

- 243 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `../../report_upload/upload.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_barcode/ngg_gold/create_temp_barcode_report_gold.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

