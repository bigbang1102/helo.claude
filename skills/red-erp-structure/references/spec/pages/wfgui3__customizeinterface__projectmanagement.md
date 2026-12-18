# หน้า JSP: `wfgui3/customizeinterface/projectmanagement`

17 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/_gold_api.jsp`

- 713 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actionname`, `actionpasskey`, `jsonData`, `actiontype`
- อ่านตาราง: `goldassociationpricegoldassociationprice`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`
- URL ภายนอก: `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=new_customer&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=add_customer&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=receive&actionpasskey=@gold12345ace@&actionname=load_market_price&jsonData=`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=receive&actionpasskey=@gold12345ace@&actionname=load_outstanding&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=post_saleorder&jsonData=[{`, `http://192.168.24.225:8080/red/acewebservice/api/_gold_api.jsp?actiontype=send&actionpasskey=@gold12345ace@&actionname=post_outbound&jsonData=[{`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/_gold_call_api.jsp`

- 117 บรรทัด · ตอบ JSON
- พารามิเตอร์: `submitType`, `actiontype`, `actionpasskey`, `actionname`, `jsonData`
- include: `_ace_api_inc.jsp`
- เรียกหน้าอื่น: `_ace_api_inc.jsp`, `/red/acewebservice/api/_gold_api.jsp`
- URL ภายนอก: `http://118.172.229.221:4225/red/acewebservice/api/_gold_call_api.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/activepmpage.jsp`

- 49 บรรทัด · ตอบ JSON
- include: `/WEB-INF/jsp/util/display/controlpath.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/controlpath.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`

- 224 บรรทัด · ตอบ JSON

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_load.jsp`

- 746 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `data_send`, `fieldlist`, `modulename`, `key`, `reportname`, `txtype`
- อ่านตาราง: `actualtaskupdateactualtaskupdate`, `featurefeature`, `futureactionfutureaction`, `holidaycalendarholidaycalendar`, `leaveformleaveform`, `leaveformleaveformdetail`, `leavetypeleavetype`, `plantaskupdateplantaskupdate`, `projectmanagement_taskstatus`, `projectproject`, `projecttaskprojecttask`, `projecttaskprojecttaskattachmentitem`, `projecttypeprojecttype`, `sprintsprint`, `tasktypetasktype`, `teammemberteammember`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`, `yyxxapi_load.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_load2.jsp`

- 669 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `data_send`, `fieldlist`, `modulename`, `key`, `reportname`
- อ่านตาราง: `drafttaskupdatedrafttaskupdate`, `leaveformleaveform`, `leaveformleaveformdetail`, `projectproject`, `projecttaskprojecttask`, `teammemberteammember`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `api_load.jsp`, `----------------------------------------------api_load2.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_load2_.jsp`

- 627 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `data_send`, `fieldlist`, `modulename`, `key`, `reportname`
- อ่านตาราง: `drafttaskupdatedrafttaskupdate`, `leaveformleaveform`, `leaveformleaveformdetail`, `projectproject`, `projecttaskprojecttask`, `teammemberteammember`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `api_load.jsp`, `api_load2.jsp`, `----------------------------------------------api_load2.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_load3.jsp`

- 724 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `fieldlist`, `data_send`
- อ่านตาราง: `drafttaskupdatedrafttaskupdate`, `projectproject`, `projecttaskprojecttask`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `api_load.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_load4.jsp`

- 278 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `data_send`, `fieldlist`, `modulename`, `key`, `reportname`
- อ่านตาราง: `plantaskupdateplantaskupdate`, `projecttaskprojecttask`, `projecttaskprojecttaskattachmentitem`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`, `api_load.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_update.jsp`

- 2665 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `token`, `data_send`, `fieldlist`, `modulename`, `key`
- อ่านตาราง: `actualtaskupdateactualtaskupdate`, `drafttaskupdatedrafttaskupdate`, `plantaskupdateplantaskupdate`, `projecttaskprojecttask`, `projecttaskprojecttaskattachmentitem`, `wfdi`, `wfpiwfdilink`
- เขียนตาราง: `insert projecttaskprojecttaskattachmentitem`, `update drafttaskupdatedrafttaskupdate`, `update projecttaskprojecttask`
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `ProjecttaskFacade`, `EmployeeFacade`, `TeammemberFacade`, `PlantaskupdateFacade`, `ActualtaskupdateFacade`, `DrafttaskupdateFacade`, `LeaveformFacade`
- ฟังก์ชันที่เรียก: `PMSFunction.findEnddate`, `APIService.resultSetToModels`
- BP ที่อ้าง: `GEN_PMS_001_Plan_Task_Update`, `GEN_PMS_002_Actual_Task_Update`, `GEN_PMS_003_Draft_Task_Update`, `GEN_PMS_003_Leaveform`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_update2.jsp`

- 569 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `token`, `data_send`, `fieldlist`, `modulename`, `key`
- อ่านตาราง: `wfdi`, `wfpiwfdilink`
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `ProjecttaskFacade`, `PlantaskupdateFacade`, `ActualtaskupdateFacade`
- BP ที่อ้าง: `GEN_PMS_001_Plan_Task_Update`, `GEN_PMS_002_Actual_Task_Update`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/validate_paramenter_function.jsp`, `api_update.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_update_new.jsp`

- 765 บรรทัด · ตอบ JSON
- พารามิเตอร์: `api_name`, `token`, `nameSpace`
- อ่านตาราง: `projecttaskprojecttask`
- เขียนตาราง: `update projecttaskprojecttask`
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `EmployeeFacade`, `TeammemberFacade`, `PlantaskupdateFacade`
- BP ที่อ้าง: `GEN_PMS_001_Plan_Task_Update`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/api_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`, `api_update.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/logoutpm.jsp`

- ชื่อ/หัวข้อ: LogOut · 20 บรรทัด
- เรียกหน้าอื่น: `/login/pm.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/mainpage.jsp`

- 5 บรรทัด
- URL ภายนอก: `http://128.199.197.49:1901/overview`, `http://118.172.229.221:4209/red/login/pm.jsp//http://118.172.229.221:4800/overview`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/test_api_json.jsp`

- 72 บรรทัด · ตอบ JSON
- เรียกหน้าอื่น: `/projectmanagement/api_load.jsp`
- URL ภายนอก: `https://github.com/axios/axios/issues/709`, `https://APISITE.COM//api/Stock/GetStockLevel`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/upload.jsp`

- 145 บรรทัด
- พารามิเตอร์: `browse`, `filetype`, `namefile`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/projectmanagement/upload_base64.jsp`

- 37 บรรทัด
- พารามิเตอร์: `image`
- include: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

