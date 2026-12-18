# mapping GEN_PMS_008_adjustTestTask_afterFinish

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PMS_008_adjustTestTask_afterFinish.xml`

- จาก `-` → `Plantaskupdate`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Plantaskupdate`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `PTU` |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| is_task |  | `3` |  |
| task_code | `QUERYDATA("select code from projecttaskprojecttask where PREREQUISITE_TASKCODE='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select code from projecttaskprojecttask where PREREQUISITE_TASKCODE='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getString("code"):$M.{"taskCode"}` |  |  |
| description | `$M.{"description"}` |  |  |
| plan_start_date | `red.plugin.core.PMSFunction.findEnddate($F, $M.getDate("end_date"), (QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getDouble("mh"):0), "2019", "").getDate("startDate")` |  |  |
| plan_man_hour | `(QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getDouble("mh"):0)` |  |  |
| plan_finish_date | `red.plugin.core.PMSFunction.findEnddate($F, $M.getDate("end_date"), (QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getDouble("mh"):0), "2019", "").getDate("endDate")` |  |  |
| test_start_date | `red.plugin.core.PMSFunction.findEnddate($F, $M.getDate("end_date"), (QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getDouble("mh"):0), "2019", "").getDate("startDate")` |  |  |
| test_man_hour | `(QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getDouble("mh"):0)` |  |  |
| test_finish_date | `red.plugin.core.PMSFunction.findEnddate($F, $M.getDate("end_date"), (QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select PLAN_MAN_HOUR as mh from projecttaskprojecttask where code='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getDouble("mh"):0), "2019", "").getDate("endDate")` |  |  |
| update_personCode | `$M.{"actual_update_personCode"}==null?"":$M.{"actual_update_personCode"}` |  |  |
| project_taskCode | `QUERYDATA("select code from projecttaskprojecttask where PREREQUISITE_TASKCODE='"+$M.getProperty("taskCode")+"' " ,"").size()!=0?((Model)QUERYDATA("select code from projecttaskprojecttask where PREREQUISITE_TASKCODE='"+$M.getProperty("taskCode")+"' " ,"").get(0)).getString("code"):$M.{"taskCode"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| solution | (ชื่อเดียวกัน) |  | Y |  |
| development_type | (ชื่อเดียวกัน) |  | Y |  |
| task_typeID | (ชื่อเดียวกัน) |  |  | reference=tasktypetasktype referenceName=tasktype |
| task_typeCode | (ชื่อเดียวกัน) |  |  | reference=tasktypetasktype referenceName=tasktype |
| task_typeName | (ชื่อเดียวกัน) |  |  | reference=tasktypetasktype referenceName=tasktype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| projectID | (ชื่อเดียวกัน) |  |  | reference=projectproject referenceName=project |
| projectCode | (ชื่อเดียวกัน) |  |  | reference=projectproject referenceName=project |
| projectName | (ชื่อเดียวกัน) |  |  | reference=projectproject referenceName=project |
| update_personID | (ชื่อเดียวกัน) |  | Y | reference=teammemberteammember referenceName=teammember |
| update_personCode | (ชื่อเดียวกัน) |  | Y | reference=teammemberteammember referenceName=teammember |
| update_personName | (ชื่อเดียวกัน) |  | Y | reference=teammemberteammember referenceName=teammember |
| responsible_personID | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| responsible_personCode | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| responsible_personName | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| test_personID | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| test_personCode | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| test_personName | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| project_taskID | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| project_taskCode | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| project_taskName | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_milestoneID | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_milestoneCode | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_milestoneName | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| prerequisite_taskID | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| prerequisite_taskCode | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| prerequisite_taskName | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
