# หน้า JSP: `wfgui3/customizeinterface/customize1/assetsupdate`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/assetsupdate/download_assets_file.jsp`

- 315 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `assets_status`
- อ่านตาราง: `storagelocationstoragelocation`
- Facade: `WFControllerFacade`, `CountingassetsFacade`
- ฟังก์ชันที่เรียก: `APIService.loadInventoryView`
- BP ที่อ้าง: `GEN_AS_008_countingassets`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/tools.jsp`, `downloadfile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/assetsupdate/download_assets_filter.jsp`

- 165 บรรทัด
- Facade: `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/jsp/wfgui3/customizeinterface/customize1/assetsupdate/download_assets_file.jsp`, `/jsp/util/display/lookupM.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/assetsupdate/upload.jsp`

- 765 บรรทัด
- พารามิเตอร์: `action`, `browse`, `paramName`, `filetype`, `namefile`
- Facade: `StoragelocationFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_assetsupdate.jsp`, `saveitemdetail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/assetsupdate/upload_assetsupdate.jsp`

- 385 บรรทัด
- พารามิเตอร์: `action`, `fileName`, `maxItemPerDoc`, `countItem`, `adjustType`, `movementtypecode`, `txdate_tx`
- อ่านตาราง: `countingassetscountingassets`, `countingassetscountingassetsassetitem`
- เขียนตาราง: `update countingassetscountingassetsassetitem`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/tools.jsp`, `upload.jsp`

