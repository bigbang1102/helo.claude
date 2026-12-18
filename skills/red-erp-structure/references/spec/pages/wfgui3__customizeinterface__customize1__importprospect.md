# หน้า JSP: `wfgui3/customizeinterface/customize1/importprospect`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importprospect/upload.jsp`

- 800 บรรทัด
- พารามิเตอร์: `action`, `browse`, `movementtypecode`, `method`, `importprocesswhen`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `importprospectimportlead`, `prospectprospect`
- เขียนตาราง: `delete importprospectimportlead`, `insert importprospectimportlead`
- Facade: `ProspectFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_importprospect.jsp`, `upload_importprospect_process.jsp`, `saveitemdetail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importprospect/upload_importprospect.jsp`

- 244 บรรทัด
- พารามิเตอร์: `action`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `com.jsp`, `upload.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importprospect/upload_importprospect_process.jsp`

- 207 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `isImmediate`, `type`, `fileName`
- อ่านตาราง: `importprospectimportlead`
- Facade: `WFControllerFacade`, `ProspectFacade`, `LeadFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `com.jsp`

