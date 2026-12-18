# หน้า JSP: `wfgui3/customizeinterface/customize1/importmaterial/hpt`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importmaterial/hpt/upload.jsp`

- 1401 บรรทัด
- พารามิเตอร์: `action`, `browse`, `movementtypecode`, `method`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `importdataimportmaterial`, `materialmaterial_property`
- เขียนตาราง: `delete importdataimportmaterial`, `insert importdataimportmaterial`
- Facade: `MaterialFacade`, `MaterialgroupFacade`, `CharacteristicclassFacade`, `UnitofmeasureFacade`, `DivisionFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_importmaterial.jsp`, `saveitemdetail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importmaterial/hpt/upload_importmaterial.jsp`

- 1369 บรรทัด
- พารามิเตอร์: `action`, `fileName`, `disp_supplierCode`, `contact_addressbook`, `maxItemPerDoc`, `countItem`, `movementtypecode`, `method`
- อ่านตาราง: `conditiondataconditiondata`, `importdataimportmaterial`, `materialmaterial`, `materialmaterialassembleitem`
- เขียนตาราง: `delete materialmaterialassembleitem`, `insert materialmaterialassembleitem`, `update materialmaterial`
- Facade: `WFControllerFacade`, `SopFacade`, `MaterialFacade`, `CharacteristicFacade`, `PropertyFacade`
- ฟังก์ชันที่เรียก: `APIService.myExecuteQuery`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `com.jsp`, `upload.jsp`, `_ace_itemcode_receive.jsp`

