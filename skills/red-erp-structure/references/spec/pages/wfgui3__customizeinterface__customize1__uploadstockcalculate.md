# หน้า JSP: `wfgui3/customizeinterface/customize1/uploadstockcalculate`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/excel_process.jsp`

- 529 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `filename`, `doctype`, `pattern_data`, `uploadCode`, `type`
- Facade: `WFControllerFacade`, `DocumentTypeFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_process_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_before_save_inc.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `upload_success_page.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/upload.jsp`

- 1262 บรรทัด · ตอบ JSON
- พารามิเตอร์: `action`, `browse`, `paramName`, `confUploadCode`, `uploadType`, `disp_storagelocationCode`, `txdate`, `filetype`, `namefile`
- อ่านตาราง: `materialmaterial`, `redtablereference`
- Facade: `DocumentTypeFacade`, `WFUtilityFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadtransaction2/upload_inc.jsp`, `com.jsp`, `/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/excel_process.jsp`, `upload_success_page.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/uploadstockcalculate/upload_excel.jsp`

- 376 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `wfuploadtransactionconf`
- Facade: `StoragelocationFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/reporttemplate/template2/report-function.jsp`, `/reporttemplate/template2/report-inc.jsp`, `upload.jsp`

