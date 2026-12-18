# mapping GEN_PMS_006_Update_Actual_Task

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PMS_006_Update_Actual_Task.xml`

- จาก `-` → `Projecttask`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Projecttask`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| task_status | `$M.getString("task_status_update")` |  |  |
| test_status | `$M.getString("test_status_update")` |  |  |
| test_result | `$M.getString("test_result")==null?"":$M.getString("test_result")` |  |  |
| actual_start_date | `(((Model)QUERYDATA("select COUNT(b.ACTUAL_NO) as count_row from projecttaskprojecttask a left join projecttaskprojecttaskactualupdateitem b on a.id=b.projecttaskid where a.code ='"+$P.getProperty("code")+"'","").get(0)).getInt("count_row")!=null?(((Model)QUERYDATA("select COUNT(b.ACTUAL_NO) as count_row from projecttaskprojecttask a left join projecttaskprojecttaskactualupdateitem b on a.id=b.projecttaskid where a.code ='"+$P.getProperty("code")+"'","").get(0)).getInt("count_row")):0)==0?($M.getDate("start_date")):($P.getDate("actual_start_date"))` |  |  |
| actual_start_time | `(((Model)QUERYDATA("select COUNT(b.ACTUAL_NO) as count_row from projecttaskprojecttask a left join projecttaskprojecttaskactualupdateitem b on a.id=b.projecttaskid where a.code ='"+$P.getProperty("code")+"'","").get(0)).getInt("count_row")!=null?(((Model)QUERYDATA("select COUNT(b.ACTUAL_NO) as count_row from projecttaskprojecttask a left join projecttaskprojecttaskactualupdateitem b on a.id=b.projecttaskid where a.code ='"+$P.getProperty("code")+"'","").get(0)).getInt("count_row")):0)==0?($M.{"start_time"}):($P.{"actual_start_time"})` |  |  |
| actual_finish_date | `$M.getDate("end_date")` |  |  |
| actual_finish_time | `$M.{"end_time"}` |  |  |
| actual_man_hour | `(((Model)QUERYDATA("select S"+"UM(man_hour_used) as man_hour_used from actualtaskupdateactualtaskupdate where STATUS<>'cancel' and taskcode='"+$P.getProperty("code")+"'","").get(0)).getDouble("man_hour_used"))!=null?(((Model)QUERYDATA("select S"+"UM(man_hour_used) as man_hour_used from actualtaskupdateactualtaskupdate where STATUS<>'cancel' and taskcode='"+$P.getProperty("code")+"'","").get(0)).getDouble("man_hour_used")):$M.getDouble("man_hour_used")` |  |  |
| percent_progress | `$M.getDouble("percent_progress")` |  |  |
| reference | `$M.getString("reference")==null?"":$M.getString("reference")` |  |  |

- **ตารางลูก `Attachmentitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Planupdateitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Actualupdateitem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| doc_date | `$M.getDate("txDate")` |  |  |
| document_number | `$M.getString("txNo")` |  |  |
| start_date | `$M.getDate("start_date")` |  |  |
| start_time | `$M.{"start_time"}` |  |  |
| end_date | `$M.getDate("end_date")` |  |  |
| end_time | `$M.{"end_time"}` |  |  |
| man_hour_used | `$M.getDouble("man_hour_used")` |  |  |
| task_status_update | `$M.getString("task_status_update")` |  |  |
| percent_progress | `$M.getDouble("percent_progress")` |  |  |
| actual_no | `$M.getString("document_number")==null?"":$M.getString("document_number")` |  |  |
| update_personCode | `$M.getString("actual_update_personCode")==null?"":$M.getString("actual_update_personCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| solution_detail | (ชื่อเดียวกัน) |  | Y |  |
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
| responsible_personCode | (ชื่อเดียวกัน) |  |  | reference=teammemberteammember referenceName=teammember |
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

