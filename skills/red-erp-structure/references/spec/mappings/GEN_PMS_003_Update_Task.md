# mapping GEN_PMS_003_Update_Task

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PMS_003_Update_Task.xml`

- จาก `-` → `Projecttask`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Projecttask`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| name | `$M.getString("description")==null?"":$M.getString("description")` |  |  |
| description | `$M.getString("description")==null?"":$M.getString("description")` |  |  |
| solution_detail | `$M.getString("solution")==null?$P.getString("solution"):$M.getString("solution")` |  |  |
| task_category | `$M.getString("task_category")==null?"":$M.getString("task_category")` |  |  |
| development_type | `$M.getString("development_type")==null?"":$M.getString("development_type")` |  |  |
| test_personCode | `$M.getString("test_personCode")==null?$P.getString("test_personCode"):$M.getString("test_personCode")` |  |  |
| task_status | `$M.getString("task_status")==null \|\| $M.getString("task_status").equals("-") ?($P.getString("task_status")):$M.getString("task_status")` |  |  |
| test_status | `$M.getString("task_status")==null \|\| $M.getString("task_status").equals("") ?($P.getString("test_status")):$M.getString("task_status")` |  |  |
| plan_start_date | `$M.getDate("plan_start_date")` |  |  |
| plan_start_time | `$M.{"plan_start_time"}` |  |  |
| plan_man_hour | `$M.getDouble("plan_man_hour")` |  |  |
| plan_finish_date | `$M.getDate("plan_finish_date")` |  |  |
| plan_finish_time | `$M.{"plan_finish_time"}` |  |  |
| test_start_date | `$P.{"task_typeCode"}.equals("test")?($M.getDate("plan_start_date")):($P.getDate("test_start_date"))` |  |  |
| test_start_time | `$P.{"task_typeCode"}.equals("test")?($M.{"plan_start_time"}):($P.{"plan_start_time"})` |  |  |
| test_man_hour | `$P.{"task_typeCode"}.equals("test")?($M.getDouble("plan_man_hour")):($P.getDouble("test_man_hour"))` |  |  |
| test_finish_date | `$P.{"task_typeCode"}.equals("test")?($M.getDate("plan_finish_date")):($P.getDate("plan_finish_date"))` |  |  |
| test_finish_time | `$P.{"task_typeCode"}.equals("test")?($M.{"plan_finish_time"}):($P.{"plan_finish_time"})` |  |  |
| priority | `$M.getString("priority")==null?"":$M.getString("priority")` |  |  |
| storypoint | `$M.{"storypoint"}==null?0:($M.{"storypoint"})` |  |  |
| sprintCode | `$M.getString("sprintCode")==null?"":($M.getString("sprintCode").equals("")?($P.getString("sprintCode")):$M.getString("sprintCode"))` |  |  |
| task_typeCode | `$M.getString("task_typeCode")==null?"":($M.getString("task_typeCode").equals("")?($P.getString("task_typeCode")):$M.getString("task_typeCode"))` |  |  |
| featureCode | `$M.getString("featureCode")==null?"":($M.getString("featureCode").equals("")?($P.getString("featureCode")):$M.getString("featureCode"))` |  |  |
| responsible_personCode | `$M.getString("responsible_personCode")==null?"":($M.getString("responsible_personCode").equals("")?($P.getString("responsible_personCode")):$M.getString("responsible_personCode"))` |  |  |
| under_milestoneCode | `$M.getString("under_milestoneCode")==null?"":($M.getString("under_milestoneCode").equals("")?($P.getString("under_milestoneCode")):$M.getString("under_milestoneCode"))` |  |  |
| under_taskgroupCode | `$M.getString("under_taskgroupCode")==null?"":($M.getString("under_taskgroupCode").equals("")?($P.getString("under_taskgroupCode")):$M.getString("under_taskgroupCode"))` |  |  |

- **ตารางลูก `Attachmentitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Planupdateitem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| doc_date | `$M.getDate("txDate")` |  |  |
| document_number | `$M.getString("txNo")` |  |  |
| plan_no | `$M.getString("project_taskCode")` |  |  |
| update_personCode | `$M.getString("update_personCode")==null?"":$M.getString("update_personCode")` |  |  |

- **ตารางลูก `Actualupdateitem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| solution_detail | (ชื่อเดียวกัน) |  | Y |  |
| development_type | (ชื่อเดียวกัน) |  | Y |  |
| sprintID | (ชื่อเดียวกัน) |  |  | reference=sprintsprint referenceName=sprint |
| sprintCode | (ชื่อเดียวกัน) |  |  | reference=sprintsprint referenceName=sprint |
| sprintName | (ชื่อเดียวกัน) |  |  | reference=sprintsprint referenceName=sprint |
| task_typeID | (ชื่อเดียวกัน) |  | Y | reference=tasktypetasktype referenceName=tasktype |
| task_typeCode | (ชื่อเดียวกัน) |  | Y | reference=tasktypetasktype referenceName=tasktype |
| task_typeName | (ชื่อเดียวกัน) |  | Y | reference=tasktypetasktype referenceName=tasktype |
| ref_projectID | (ชื่อเดียวกัน) |  | Y | reference=projectproject referenceName=project |
| ref_projectCode | (ชื่อเดียวกัน) |  | Y | reference=projectproject referenceName=project |
| ref_projectName | (ชื่อเดียวกัน) |  | Y | reference=projectproject referenceName=project |
| featureID | (ชื่อเดียวกัน) |  |  | reference=featurefeature referenceName=feature |
| featureCode | (ชื่อเดียวกัน) |  |  | reference=featurefeature referenceName=feature |
| featureName | (ชื่อเดียวกัน) |  |  | reference=featurefeature referenceName=feature |
| responsible_personID | (ชื่อเดียวกัน) |  | Y | reference=teammemberteammember referenceName=teammember |
| responsible_personCode | (ชื่อเดียวกัน) |  | Y | reference=teammemberteammember referenceName=teammember |
| responsible_personName | (ชื่อเดียวกัน) |  | Y | reference=teammemberteammember referenceName=teammember |
| under_milestoneID | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_milestoneCode | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_milestoneName | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_taskgroupID | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_taskgroupCode | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| under_taskgroupName | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| prerequisite_taskID | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| prerequisite_taskCode | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |
| prerequisite_taskName | (ชื่อเดียวกัน) |  |  | reference=projecttaskprojecttask referenceName=projecttask |

**Planupdateitem** — refMasterField=PROJECTTASKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| update_personID | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| update_personCode | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| update_personName | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |

**Actualupdateitem** — refMasterField=PROJECTTASKID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| update_personID | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| update_personCode | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
| update_personName | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |

**Attachmentitem** — refMasterField=PROJECTTASKID

