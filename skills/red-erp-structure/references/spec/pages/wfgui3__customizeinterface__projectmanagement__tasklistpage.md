# หน้า JSP: `wfgui3/customizeinterface/projectmanagement/tasklistpage`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/detailtasklist.jsp`

- 748 บรรทัด
- พารามิเตอร์: `indexsearchpage`, `searchtxdate`, `searchrequestby`, `lastpage`, `searchaction`, `searchtask`, `searchdescription`, `searchsolution`, `searchfeature`, `searchremark`, `searchby`, `searchtestby`, `searchteststartdate`, `searchtestenddate`, `searchmanhour`, `searchstartdate`, `searchenddate`, `searchstatus`, `searchfinishdate`, `searchproject`, `searchmilestone`, `searchtaskgroup`, `searchtype`, `searchref`, `searchsprint`, `searchstorypoint`
- อ่านตาราง: `plantaskupdateplantaskupdate`, `projecttaskprojecttask`, `projecttaskprojecttaskattachmentitem`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/inputpage.jsp`

- 468 บรรทัด · ตอบ JSON
- อ่านตาราง: `featurefeature`, `projectproject`, `projecttaskprojecttask`, `sprintsprint`, `tasktypetasktype`, `teammemberteammember`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `TeammemberFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/projectmanagement.html`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/mainpage.jsp`

- 1041 บรรทัด · ตอบ JSON
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/inputpage.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/util/tools_customize.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/util/customize_inc.jsp`, `red.kernel.web.util.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/inputpage.jsp`, `detailtasklist.jsp`, `/projectmanagement/api_load.jsp`, `/projectmanagement/api_update.jsp`, `/projectmanagement/api_load4.jsp`
- URL ภายนอก: `https://unpkg.com/axios/dist/axios.min.js`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/tasklistpage/upload.jsp`

- 148 บรรทัด
- พารามิเตอร์: `browse`, `taskcodegenfolder`, `filetype`, `namefile`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`

