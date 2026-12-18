# mapping GEN_PMS_P_001_updateTask

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PMS_P_001_updateTask.xml`

- จาก `-` → `Projecttask`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Projecttask`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| name | `$M.{"name"}==null?$P.{"name"}:$M.{"name"}` |  |  |
| description | `$M.{"description"}==null?$P.{"description"}:$M.{"description"}` |  |  |
| solution_detail | `$M.{"solution"}==null?$P.{"solution"}:$M.{"solution"}` |  |  |
| task_category | `$M.{"task_category"}` |  |  |
| development_type | `$M.{"development_type"}==null?$P.{"development_type"}:$M.{"development_type"}` |  |  |
| test_personCode | `$M.{"test_personCode"}==null?$P.{"test_personCode"}:$M.{"test_personCode"}` |  |  |
| gantt_chart_row | `$M.{"gantt_chart_row"}` |  |  |
| task_status | `$M.{"task_status"}==null?$P.{"task_status"}:$M.{"task_status"}` |  |  |
| plan_start_date | `$M.{"plan_start_date"}` |  |  |
| plan_start_time | `$M.{"plan_start_time"}` |  |  |
| plan_man_hour | `$M.{"plan_man_hour"}` |  |  |
| plan_finish_date | `$M.{"plan_finish_date"}` |  |  |
| plan_finish_time | `$M.{"plan_finish_time"}` |  |  |
| test_start_date | `$M.{"test_start_date"}` |  |  |
| test_start_time | `$M.{"test_start_time"}` |  |  |
| test_man_hour | `$M.{"test_man_hour"}` |  |  |
| test_finish_date | `$M.{"test_finish_date"}` |  |  |
| test_finish_time | `$M.{"test_finish_time"}` |  |  |
| actual_start_date | `$M.{"actual_start_date"}` |  |  |
| actual_finish_date | `$M.{"actual_finish_date"}` |  |  |
| actual_man_hour | `$M.{"actual_man_hour"}` |  |  |
| storypoint | `$M.{"storypoint"}==null?0:($M.{"storypoint"})` |  |  |
| sprintCode | `$M.getString("sprintCode")==null?"":$M.getString("sprintCode")` |  |  |
| ref_projectCode | `$M.{"projectCode"}==null?$P.{"projectCode"}:$M.{"projectCode"}` |  |  |
| responsible_personCode | `$M.{"responsible_personCode"}==null?$P.{"responsible_personCode"}:$M.{"responsible_personCode"}` |  |  |
| prerequisite_taskCode | `$M.{"prerequisite_taskCode"}==null?$P.{"prerequisite_taskCode"}:$M.{"prerequisite_taskCode"}` |  |  |

- **ตารางลูก `Attachmentitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Planupdateitem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| doc_date | `$M.{"txDate"}` |  |  |
| document_number | `$M.{"txNo"}` |  |  |
| update_personCode | `$M.{"createbyCode"}` |  |  |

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

