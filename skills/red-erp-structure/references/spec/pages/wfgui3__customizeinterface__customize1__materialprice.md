# หน้า JSP: `wfgui3/customizeinterface/customize1/materialprice`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/materialprice/upload.jsp`

- 790 บรรทัด
- พารามิเตอร์: `action`, `browse`, `movementtypecode`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `importdatapricematerial`
- เขียนตาราง: `delete importdatapricematerial`, `insert importdatapricematerial`
- Facade: `MaterialFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_importmaterial.jsp`, `saveitemdetail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/materialprice/upload_importmaterial.jsp`

- 1014 บรรทัด
- พารามิเตอร์: `action`, `fileName`, `disp_supplierCode`, `contact_addressbook`, `maxItemPerDoc`, `countItem`, `movementtypecode`
- อ่านตาราง: `conditiondataconditiondata`, `importdataimportmaterial`, `importdatapricematerial`, `materialmaterial`, `materialmaterialassembleitem`
- เขียนตาราง: `delete materialmaterialassembleitem`, `insert materialmaterialassembleitem`, `update materialmaterial`
- Facade: `WFControllerFacade`, `MaterialFacade`, `CharacteristicFacade`, `PropertyFacade`, `ConditiondataFacade`
- ฟังก์ชันที่เรียก: `APIService.myExecuteQuery`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `com.jsp`, `upload.jsp`, `_ace_itemcode_receive.jsp`

