# หน้า JSP: `wfgui3/customizeinterface/customize1/stockupdate`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/stockupdate/download_stock_file.jsp`

- 306 บรรทัด
- พารามิเตอร์: `storagelocationcode`, `materialgroupcode`, `materialsubgroupcode`
- อ่านตาราง: `batchnumberbatchnumber`, `materialsubgroupmaterialsubgroup`, `serialnumberserialnumber`, `stockstatusstockstatus`, `storagelocationstoragelocation`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `APIService.loadInventoryView`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `downloadfile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/stockupdate/download_stock_filter.jsp`

- 222 บรรทัด
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/jsp/wfgui3/customizeinterface/customize1/stockupdate/download_stock_file.jsp`, `/jsp/util/display/lookupM.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/stockupdate/upload.jsp`

- 1041 บรรทัด
- พารามิเตอร์: `action`, `browse`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `importdatastockupdate`, `materialmaterial`
- เขียนตาราง: `delete importdatastockupdate`, `insert importdatastockupdate`
- Facade: `MaterialFacade`, `StoragelocationFacade`, `StockstatusFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_stockupdate.jsp`, `saveitemdetail.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/stockupdate/upload_stockupdate.jsp`

- 685 บรรทัด
- พารามิเตอร์: `action`, `fileName`, `maxItemPerDoc`, `countItem`, `adjustType`, `movementtypecode`, `txdate_tx`
- อ่านตาราง: `importdatastockupdate`, `materialmaterial`
- Facade: `AdjuststockFacade`, `MaterialFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- BP ที่อ้าง: `GEN_MM_003_AdjustStock`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`

