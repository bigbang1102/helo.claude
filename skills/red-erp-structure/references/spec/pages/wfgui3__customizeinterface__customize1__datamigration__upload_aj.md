# หน้า JSP: `wfgui3/customizeinterface/customize1/datamigration/upload_aj`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration/upload_aj/upload_file.jsp`

- 816 บรรทัด
- พารามิเตอร์: `action`, `browse`, `paramName`, `filetype`, `pmonth`, `pyear`, `namefile`
- อ่านตาราง: `materialmaterial`, `standardcoststandardcost`, `unitofmeasureunitofmeasure`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`, `com.jsp`, `upload_stockupdate.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration/upload_aj/upload_file_material.jsp`

- 691 บรรทัด
- พารามิเตอร์: `action`, `browse`, `paramName`, `filetype`, `pmonth`, `pyear`, `namefile`
- อ่านตาราง: `materialmaterial`, `unitofmeasureunitofmeasure`
- Facade: `MaterialFacade`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload.jsp`, `com.jsp`, `upload_stockupdate.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customize1/datamigration/upload_aj/upload_stockupdate_filter.jsp`

- 327 บรรทัด
- พารามิเตอร์: `action`, `fileName`, `maxItemPerDoc`, `countItem`
- อ่านตาราง: `importdatastockupdate`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `upload_file.jsp`, `upload_stockupdate.jsp`

