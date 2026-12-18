# mapping GEN_PMS_010_Update_PercentProgress

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_PMS_010_Update_PercentProgress.xml`

- จาก `-` → `Projecttask`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Projecttask`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| description | `red.plugin.core.PMSFunction.updatePercentProgress($F, $M.{"taskCode"}).equals("")?$P.getString("description"):($P.getString("description"))` |  |  |

- **ตารางลูก `Attachmentitem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `Planupdateitem`** (คัดลอกทั้งตาราง)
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

