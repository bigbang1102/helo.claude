# หน้า JSP: `acewebservice/projectmanagementservice`

2 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/projectmanagementservice/api_function.jsp`

- 224 บรรทัด · ตอบ JSON

## `acewebservice/projectmanagementservice/api_update.jsp`

- 1714 บรรทัด · ตอบ JSON
- อ่านตาราง: `drafttaskupdatedrafttaskupdate`, `holidaygroupholidaygroup`, `plantaskupdateplantaskupdate`, `projecttaskprojecttask`, `tasktypetasktype`
- เขียนตาราง: `update drafttaskupdatedrafttaskupdate`, `update projecttaskprojecttask`
- Facade: `WFControllerFacade`, `EmployeeFacade`, `TeammemberFacade`, `PlantaskupdateFacade`, `ProjecttaskFacade`, `DrafttaskupdateFacade`, `ActualtaskupdateFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `APIService.resultSetToModels`
- BP ที่อ้าง: `GEN_PMS_001_Plan_Task_Update`, `GEN_PMS_003_Draft_Task_Update`, `GEN_PMS_002_Actual_Task_Update`
- include: `../posapiprocess/pos_apifunction.jsp`, `api_function.jsp`
- เรียกหน้าอื่น: `../posapiprocess/pos_apifunction.jsp`, `api_function.jsp`, `api_update_new.jsp`

