# mapping GEN_PMS_001_Create_New_Task

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PMS_001_Create_New_Task.xml`

- จาก `-` → `Projecttask`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Projecttask`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.getString("task_code")==null?"":$M.getString("task_code")` |  |  |
| name | `$M.getString("description")==null?"":$M.getString("description")` |  |  |
| usagestatus | `"release"` |  |  |
| description | `$M.getString("description")==null?"":$M.getString("description")` |  |  |
| solution_detail | `$M.getString("solution")==null?"":$M.getString("solution")` |  |  |
| task_category | `$M.getInt("task_category")` |  |  |
| development_type | `$M.getString("development_type")==null?"":$M.getString("development_type")` |  |  |
| test_personCode | `$M.getString("test_personCode")==null?"":$M.getString("test_personCode")` |  |  |
| gantt_chart_row | `$M.getInt("gantt_chart_row")` |  |  |
| task_status | `"new"` |  |  |
| test_status | `$M.getString("test_personCode")==null?"":"wait for testing"` |  |  |
| plan_start_date | `$M.getDate("plan_start_date")` |  |  |
| plan_start_time | `$M.{"plan_start_time"}` |  |  |
| plan_man_hour | `$M.getDouble("plan_man_hour")` |  |  |
| plan_finish_date | `$M.getDate("plan_finish_date")` |  |  |
| plan_finish_time | `$M.{"plan_finish_time"}` |  |  |
| test_start_date | `$M.getDate("test_start_date")` |  |  |
| test_start_time | `$M.{"test_start_time"}` |  |  |
| test_man_hour | `$M.getDouble("test_man_hour")` |  |  |
| test_finish_date | `$M.getDate("test_finish_date")` |  |  |
| test_finish_time | `$M.{"test_finish_time"}` |  |  |
| actual_start_date | `"01-01-1999"` |  |  |
| actual_start_time | `"01-01-1999 00:00:00"` |  |  |
| actual_finish_date | `"01-01-1999"` |  |  |
| actual_finish_time | `"01-01-1999 00:00:00"` |  |  |
| percent_progress | `0` |  |  |
| priority | `$M.getString("priority")==null?"":$M.getString("priority")` |  |  |
| storypoint | `$M.getDouble("storypoint")` |  |  |
| sprintCode | `$M.getString("sprintCode")==null?"":$M.getString("sprintCode")` |  |  |
| task_typeCode | `$M.getString("task_typeCode")==null?"":$M.getString("task_typeCode")` |  |  |
| ref_projectCode | `$M.getString("projectCode")==null?"":$M.getString("projectCode")` |  |  |
| featureCode | `$M.getString("featureCode")==null?"":$M.getString("featureCode")` |  |  |
| responsible_personCode | `$M.getString("responsible_personCode")==null?"":$M.getString("responsible_personCode")` |  |  |
| under_milestoneCode | `$M.getString("under_milestoneCode")==null?"":$M.getString("under_milestoneCode")` |  |  |
| under_taskgroupCode | `$M.getString("under_taskgroupCode")==null?"":$M.getString("under_taskgroupCode")` |  |  |
| prerequisite_taskCode | `$M.getString("prerequisite_taskCode")==null?"":$M.getString("prerequisite_taskCode")` |  |  |

- **ตารางลูก `Attachmentitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Planupdateitem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| doc_date | `$M.getDate("txDate")` |  |  |
| document_number | `$M.getString("txNo")` |  |  |
| plan_no | `$M.getString("task_code")==null?"":$M.getString("task_code")` |  |  |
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

