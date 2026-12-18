# หน้า JSP: `wfgui3/customizeinterface/customize1/importbrand`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importbrand/upload.jsp`

- 498 บรรทัด
- พารามิเตอร์: `action`, `browse`, `disp_supplierCode`, `contact_addressbook`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `importdataimportbrand`
- เขียนตาราง: `delete importdataimportbrand`, `insert importdataimportbrand`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_importbrand.jsp`, `saveitemdetail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importbrand/upload_importbrand.jsp`

- 841 บรรทัด
- พารามิเตอร์: `action`, `fileName`, `disp_supplierCode`, `contact_addressbook`, `maxItemPerDoc`, `countItem`
- อ่านตาราง: `importdataimportbrand`
- Facade: `WFControllerFacade`, `SopFacade`, `MaterialFacade`, `ConditiondataFacade`, `BusinesspartnerFacade`
- BP ที่อ้าง: `GEN_PC_003`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `upload.jsp`, `_ace_itemcode_receive.jsp`

