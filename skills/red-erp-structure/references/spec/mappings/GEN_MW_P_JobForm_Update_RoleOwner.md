# mapping GEN_MW_P_JobForm_Update_RoleOwner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MW_P_JobForm_Update_RoleOwner.xml`

- จาก `-` → `Jobform`
- description: JobForm_Update_RoleOwner

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobform`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| project_plan_finish_timestamp | `MW_004_FINDFINISHPLAN("", $M.getProperty("project_start_timestamp"), $M.getDouble("project_calculate_leadtime"))` |  |  |
| job_start_timestamp | `$M.{"project_start_timestamp"}` |  |  |
| job_plan_finish_timestamp | `MW_004_FINDFINISHPLAN($M.getString("responsible_byCode"), $M.getProperty("project_start_timestamp"), $M.getDouble("job_calculate_leadtime"))` |  |  |
| role_owner | `($F.getModel("JobstatusFacade",$M.getString("jobstatusCode"))!=null)?$F.getModel("JobstatusFacade",$M.getString("jobstatusCode")).getString("rolename"):""` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| project_name | (ชื่อเดียวกัน) |  | Y |  |
| project_leadtime | (ชื่อเดียวกัน) |  | Y |  |
| received_byID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| received_byCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| received_byName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| responsible_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| responsible_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| responsible_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| jobstatusID | (ชื่อเดียวกัน) |  |  | reference=jobstatusjobstatus referenceName=jobstatus |
| jobstatusCode | (ชื่อเดียวกัน) |  |  | reference=jobstatusjobstatus referenceName=jobstatus |
| jobstatusName | (ชื่อเดียวกัน) |  |  | reference=jobstatusjobstatus referenceName=jobstatus |
| jobtypeID | (ชื่อเดียวกัน) |  | Y | reference=jobtypejobtype referenceName=jobtype |
| jobtypeCode | (ชื่อเดียวกัน) |  | Y | reference=jobtypejobtype referenceName=jobtype |
| jobtypeName | (ชื่อเดียวกัน) |  | Y | reference=jobtypejobtype referenceName=jobtype |

**AttachItem** — refMasterField=JOBFORMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfile | (ชื่อเดียวกัน) |  | Y |  |
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReminderItem** — refMasterField=JOBFORMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
