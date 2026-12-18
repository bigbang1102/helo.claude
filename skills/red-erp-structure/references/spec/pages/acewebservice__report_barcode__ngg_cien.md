# หน้า JSP: `acewebservice/report_barcode/ngg_cien`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/report_barcode/ngg_cien/create_temp_barcode_report.jsp`

- 70 บรรทัด
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `serialnumberserialnumber`, `serialnumberserialnumbertrackingitem`, `temp_report_upload_printbarcode`
- เขียนตาราง: `insert temp_report_printbarcode`

## `acewebservice/report_barcode/ngg_cien/filter_barcode.jsp`

- 239 บรรทัด
- พารามิเตอร์: `reportType`, `txtype`, `sort1`, `sort2`, `sort3`, `reportCode`, `reportName`
- include: `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`
- เรียกหน้าอื่น: `../../report_upload/upload.jsp`, `/reporttemplate/template2/report-function-new.jsp`, `/reporttemplate/template2/report-inc.jsp`, `/reporttemplate/filterreport-header.jsp`, `/orderby-constant-no-adv.jsp`, `/reportdefault/downloadexcel/download_excel_file.jsp`, `/reportdefault/report_barcode/create_temp_barcode_report.jsp`, `/myreport/function_myreport.jsp`, `/reporttemplate/template2/report-filter-function.jsp`, `/myreport/config_myreport.jsp`

