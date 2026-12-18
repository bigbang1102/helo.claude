# หน้า JSP: `wfgui3/customizeinterface/customize1/importmaterial`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importmaterial/upload.jsp`

- 1570 บรรทัด
- พารามิเตอร์: `action`, `browse`, `movementtypecode`, `method`, `importprocesswhen`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `importdataimportmaterial`, `materialmaterial_property`
- เขียนตาราง: `delete importdataimportmaterial`, `insert importdataimportmaterial`
- Facade: `MaterialFacade`, `MaterialgroupFacade`, `UnitofmeasureFacade`, `DivisionFacade`, `CharacteristicclassFacade`, `MaterialtypeFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_importmaterial.jsp`, `upload_importmaterial_process.jsp`, `saveitemdetail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importmaterial/upload_importmaterial.jsp`

- 1475 บรรทัด
- พารามิเตอร์: `action`, `fileName`, `disp_supplierCode`, `contact_addressbook`, `maxItemPerDoc`, `countItem`, `movementtypecode`, `method`
- อ่านตาราง: `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `characteristicclasscharacteristicclass`, `characteristicclasscharacteristicclasspropertyitem`, `conditiondataconditiondata`, `importdataimportmaterial`, `materialmaterial`, `materialmaterialassembleitem`, `materialmaterialcharacteristicitem`
- เขียนตาราง: `delete materialmaterialassembleitem`, `insert materialmaterialassembleitem`, `update materialmaterial`
- Facade: `WFControllerFacade`, `MaterialFacade`, `CharacteristicFacade`, `PropertyFacade`
- ฟังก์ชันที่เรียก: `APIService.myExecuteQuery`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `com.jsp`, `upload.jsp`, `_ace_itemcode_receive.jsp`, `gen_materialkey.jsp`, `dealer_gen_materialkey.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importmaterial/upload_importmaterial_process.jsp`

- 1089 บรรทัด
- พารามิเตอร์: `synchronizedKey`, `isImmediate`, `type`, `fileName`, `disp_supplierCode`, `contact_addressbook`, `maxItemPerDoc`, `countItem`, `movementtypecode`, `method`
- อ่านตาราง: `characteristiccharacteristic`, `characteristiccharacteristicpropertyitem`, `characteristicclasscharacteristicclass`, `characteristicclasscharacteristicclasspropertyitem`, `conditiondataconditiondata`, `importdataimportmaterial`, `materialmaterial`, `materialmaterialassembleitem`, `materialmaterialcharacteristicitem`
- เขียนตาราง: `delete importdataimportmaterial`, `delete materialmaterialassembleitem`, `insert materialmaterialassembleitem`, `update importdataimportmaterial`, `update materialmaterial`
- Facade: `WFControllerFacade`, `MaterialFacade`, `CharacteristicFacade`, `PropertyFacade`
- ฟังก์ชันที่เรียก: `APIService.myExecuteQuery`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `com.jsp`, `gen_materialkey.jsp`, `dealer_gen_materialkey.jsp`

