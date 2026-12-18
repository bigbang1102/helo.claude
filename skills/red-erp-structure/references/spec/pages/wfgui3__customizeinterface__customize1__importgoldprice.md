# หน้า JSP: `wfgui3/customizeinterface/customize1/importgoldprice`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importgoldprice/upload.jsp`

- 977 บรรทัด
- พารามิเตอร์: `action`, `browse`, `movementtypecode`, `method`, `importprocesswhen`, `paramName`, `filetype`, `namefile`
- อ่านตาราง: `upload_kpigoldpriceassociation`
- เขียนตาราง: `delete upload_kpigoldpriceassociation`, `insert kpigoldpriceassociation`, `insert upload_kpigoldpriceassociation`
- ฟังก์ชันที่เรียก: `DateUtil.isCellDateFormatted`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`, `upload_goldprice.jsp`, `upload_importgoldprice_process.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/importgoldprice/upload_goldprice.jsp`

- 420 บรรทัด
- พารามิเตอร์: `action`, `fileName`
- ฟังก์ชันที่เรียก: `APIService.myExecuteQuery`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/acewebservice/api/_ace_api_inc.jsp`, `com.jsp`, `upload.jsp`

