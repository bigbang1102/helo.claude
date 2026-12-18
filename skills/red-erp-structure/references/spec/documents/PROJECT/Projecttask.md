# Projecttask — งาน / งาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ProjecttaskFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `projecttaskprojecttask` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `projecttaskprojecttask` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสงาน / code | labelTextLH | Y | opt: code |
| name | String | text | NO |  |  | ชื่องาน / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | text | NO |  |  | รายละเอียด / description | textarea | Y |  |
| solution_detail | String | text | YES |  |  | การแก้ปัญหา / solution_detail | text | Y |  |
| task_category | Integer | decimal(10,0) | NO | 0 |  | หมวดหมู่งาน / task_category | radio |  | opt: task_category |
| development_type | String | varchar(64) | YES |  |  | ประเภทการ Develop / development_type | labelTextL | Y | opt: development_type |
| responsible_personID | Integer | decimal(10,0) | NO | 0 |  | ผู้รับผิดชอบ / responsible_person | textNumber |  |  |
| responsible_personCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบ / responsible_person | text |  |  |
| responsible_personName | String | varchar(64) | NO |  |  | ผู้รับผิดชอบ / responsible_person | text |  |  |
| test_personID | Integer | decimal(10,0) | NO | 0 |  | ผู้ทดสอบ (ถ้ามี) / test_person | textNumber |  |  |
| test_personCode | String | varchar(64) | NO |  |  | ผู้ทดสอบ (ถ้ามี) / test_person | text |  |  |
| test_personName | String | varchar(64) | NO |  |  | ผู้ทดสอบ (ถ้ามี) / test_person | text |  |  |
| gantt_chart_row | Integer | decimal(10,0) | NO | 0 |  | ลำดับงานในโปรเจค / gantt_chart_row | textNumber |  |  |
| task_status | String | varchar(64) | NO |  |  | สถานะงาน / task_status | labelTextL |  | opt: task_status |
| test_status | String | varchar(64) | NO |  |  | สถานะการทดสอบ / test_status | labelTextL |  | opt: test_status |
| test_result | String | varchar(64) | NO |  |  | ผลการทดสอบ / test_result | select |  | opt: test_result |
| plan_start_date | Date | date | NO |  |  | วันที่เริ่มต้น / plan_start_date | textDate |  |  |
| plan_start_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่เริ่มต้น / plan_start_time | textDateTimeHMS |  |  |
| plan_man_hour | Double | decimal(21,5) | NO | 0.00000 |  | Plan man hour / plan_man_hour | textNumber2p |  |  |
| plan_finish_date | Date | date | NO |  |  | วันที่สิ้นสุด / plan_finish_date | textDate |  |  |
| plan_finish_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สิ้นสุด / plan_finish_time | textDateTimeHMS |  |  |
| test_start_date | Date | date | NO |  |  | วันที่เริ่มต้น / test_start_date | textDate |  |  |
| test_start_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่เริ่มต้น / test_start_time | textDateTimeHMS |  |  |
| test_man_hour | Double | decimal(21,5) | NO | 0.00000 |  | Plan man hour / test_man_hour | textNumber2p |  |  |
| test_finish_date | Date | date | NO |  |  | วันที่สิ้นสุด / test_finish_date | textDate |  |  |
| test_finish_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สิ้นสุด / test_finish_time | textDateTimeHMS |  |  |
| actual_start_date | Date | date | NO |  |  | วันที่เริ่มต้น / actual_start_date | labelDate |  |  |
| actual_start_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่เริ่มต้น / actual_start_time | labelTextL |  |  |
| actual_finish_date | Date | date | NO |  |  | วันที่สิ้นสุด / actual_finish_date | textDate |  |  |
| actual_finish_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สิ้นสุด / actual_finish_time | textDateTimeHMS |  |  |
| actual_man_hour | Double | decimal(21,5) | NO | 0.00000 |  | Actual man hour / actual_man_hour | textNumber2p |  |  |
| percent_progress | Double | varchar(64) | NO |  |  | Percent progress / percent_progress | textNumber2p |  |  |
| reference | String | varchar(64) | NO |  |  | อ้างอิงจาก / reference | text |  |  |
| priority | String | varchar(64) | NO |  |  | ระดับความสำคัญ / priority | select |  | opt: priority |
| storypoint | Double | decimal(21,5) | NO | 0.00000 |  | Story Point / storypoint | textNumber2p |  |  |
| approve_storypoint | String | varchar(64) | NO |  |  | Approve Story Point / approve_storypoint | select |  | opt: approve_storypoint |
| sprintID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sprintCode | String | varchar(64) | NO |  |  | Sprint / sprint | text |  |  |
| sprintName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text | Y |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  | Y |  |
| task_typeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| task_typeCode | String | varchar(64) | NO |  |  | รหัสประเภทงาน / task_typeCode | labelTextL | Y |  |
| task_typeName | String | varchar(64) | NO |  |  | ชื่อประเภทงาน / task_typeName | labelTextL | Y |  |
| ref_projectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_projectCode | String | varchar(64) | NO |  |  | รหัสชื่อโปรเจค / ref_projectCode | labelTextL | Y |  |
| ref_projectName | String | varchar(64) | NO |  |  | ชื่อชื่อโปรเจค / ref_projectName | labelTextL |  |  |
| featureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| featureCode | String | varchar(64) | NO |  |  | feature / feature | text |  |  |
| featureName | String | varchar(64) | NO |  |  |  |  |  |  |
| under_milestoneID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| under_milestoneCode | String | varchar(64) | NO |  |  | รหัสMilestone ที่อ้างอิง / under_milestoneCode | labelTextL |  |  |
| under_milestoneName | String | varchar(64) | NO |  |  | ชื่อMilestone ที่อ้างอิง / under_milestoneName | labelTextL |  |  |
| under_taskgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| under_taskgroupCode | String | varchar(64) | NO |  |  | รหัสTaskGroup ที่อ้างอิง / under_taskgroupCode | labelTextL |  |  |
| under_taskgroupName | String | varchar(64) | NO |  |  | ชื่อTaskGroup ที่อ้างอิง / under_taskgroupName | labelTextL |  |  |
| prerequisite_taskID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| prerequisite_taskCode | String | varchar(64) | NO |  |  | รหัสงานที่อ้างอิงก่อนหน้า / prerequisite_taskCode | labelTextL | Y |  |
| prerequisite_taskName | String | varchar(64) | NO |  |  | ชื่องานที่อ้างอิงก่อนหน้า / prerequisite_taskName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `TASK_TYPE` varchar(64), `IS_PM` char(1), `APPROVE_POINT` char(1)

index: UNIQUE PRIMARY(id
) · UNIQUE projecttaskprojecttask_UIL(CODE
)

### Planupdateitem — `projecttaskprojecttaskplanupdateitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| doc_date | Date | date | NO |  |  | วันที่เอกสาร / doc_date | labelDate |  |  |
| document_number | String | varchar(64) | NO |  |  | เลขที่เอกสาร / document_number | labelText |  |  |
| plan_no | String | varchar(64) | NO |  |  | no. / plan_no | labelText |  |  |
| adjust_start_time | Timestamp | timestamp | YES | CURRENT_TIMESTAMP |  | วันเวลาที่เริ่มต้น / adjust_start_time | eba_textDateTimeHMS |  |  |
| adjust_finish_time | Timestamp | timestamp | YES | CURRENT_TIMESTAMP |  | วันเวลาที่สิ้นสุด / adjust_finish_time | eba_textDateTimeHMS |  |  |
| update_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| update_personCode | String | varchar(64) | NO |  |  | อัพเดตโดย / update_person | labelText |  |  |
| update_personName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROJECTTASKID` decimal(10,0)

index: UNIQUE PRIMARY(PROJECTTASKID
,DETAILORDERNO
) · UNIQUE PROJECTTASK_UIL(PROJECTTASKID
,DETAILORDERNO
)

### Actualupdateitem — `projecttaskprojecttaskactualupdateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| doc_date | Date | date | NO |  |  | วันที่เอกสาร / doc_date | labelDate |  |  |
| document_number | String | varchar(64) | NO |  |  | เลขที่เอกสาร / document_number | labelText |  |  |
| start_date | Date | date | NO |  |  | วันที่เริ่มต้น / start_date | labelDate |  |  |
| start_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่เริ่มต้น / start_time | eba_textDateTimeHMS |  |  |
| end_date | Date | date | NO |  |  | วันที่สิ้นสุด / end_date | labelDate |  |  |
| end_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สิ้นสุด / end_time | eba_textDateTimeHMS |  |  |
| man_hour_used | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชั่วโมงที่ทำงาน / man_hour_used | eba_labelNumber2pR |  |  |
| task_status_update | String | varchar(64) | NO |  |  | สถานะงาน / task_status_update | select |  | opt: task_status_update |
| percent_progress | Double | varchar(64) | NO |  |  | Percent progress / percent_progress | textNumber2p |  |  |
| actual_no | String | varchar(64) | NO |  |  | no. / actual_no | labelText |  |  |
| update_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| update_personCode | String | varchar(64) | NO |  |  | อัพเดตโดย / update_person | labelText |  |  |
| update_personName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROJECTTASKID` decimal(10,0)

index: UNIQUE PRIMARY(PROJECTTASKID
,DETAILORDERNO
) · UNIQUE PROJECTTASK_UIL(PROJECTTASKID
,DETAILORDERNO
)

### Attachmentitem — `projecttaskprojecttaskattachmentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_file | String | varchar(64) | NO |  |  | รายการเอกสารประกอบ / fileattach | upload |  |  |
| attach_date | Date | date | NO |  |  | วันที่เอกสารประกอบ / attach_date | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROJECTTASKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROJECTTASKID
,DETAILORDERNO
) · UNIQUE PROJECTTASK_UIL(PROJECTTASKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Projecttask
  standard
    states
    task-list
  business-document name=Projecttask type=Projecttask version=1
    states
    validation enable=true end-date=unbound start-date=24/04/2019 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member data-type=red.inf.projecttask.projecttask.ProjecttaskModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PM_INITIAL_PROJECTTASK
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_PMS_001_Create_New_Task`, `GEN_PMS_002_Update_New_Task`, `GEN_PMS_003_Update_Task`, `GEN_PMS_004_Create_Test_Task`, `GEN_PMS_005_Create_Actual_Task`, `GEN_PMS_006_Update_Actual_Task`, `GEN_PMS_007_chaneTaskTest_forTest`, `GEN_PMS_009_Update_adjustTask`, `GEN_PMS_010_Update_PercentProgress`, `GEN_PMS_P_001_updateTask`, `GEN_PM_INITIAL_PROJECTTASK`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

