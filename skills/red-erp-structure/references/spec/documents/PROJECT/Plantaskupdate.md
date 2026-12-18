# Plantaskupdate — Plan Task Update / Plan Task Update

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PlantaskupdateFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `plantaskupdateplantaskupdate` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | PTU,Plantaskupdate |
| ใช้ใน BP | GEN_PMS_001_Plan_Task_Update |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `plantaskupdateplantaskupdate` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| is_task | Integer | decimal(10,0) | NO | 0 |  | งานเดิมหรือไม่ / is_task | radio |  | opt: is_task |
| task_code | String | varchar(64) | NO |  |  | รหัสงานใหม่ / task_code | labelTextL |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| solution | String | varchar(64) | YES |  |  | การแก้ปัญหา / solution | text | Y |  |
| task_category | Integer | decimal(10,0) | NO | 0 |  | หมวดหมู่งาน / task_category | radio |  | opt: task_category |
| development_type | String | varchar(64) | NO |  |  | ประเภทการ Develop / development_type | select | Y | opt: development_type |
| gantt_chart_row | Integer | decimal(10,0) | NO | 0 |  | ลำดับงานในโปรเจค / gantt_chart_row | textNumber |  |  |
| reference | String | varchar(64) | NO |  |  | อ้างอิงจาก / reference | text |  |  |
| priority | String | varchar(64) | NO |  |  | ระดับความสำคัญ / priority | select |  | opt: priority |
| plan_start_date | Date | date | NO |  |  | วันที่เริ่มต้น / plan_start_date | textDate |  |  |
| plan_start_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่เริ่มต้น / plan_start_time | textDateTimeHMS |  |  |
| plan_man_hour | Double | decimal(21,5) | NO | 0.00000 |  | Plan man hour / plan_man_hour | textNumber2p |  |  |
| plan_finish_date | Date | date | NO |  |  | วันที่สิ้นสุด / plan_finish_date | textDate |  |  |
| plan_finish_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สิ้นสุด / plan_finish_time | textDateTimeHMS |  |  |
| test_start_date | Date | date | NO |  |  | วันที่เริ่มต้น / test_start_date | labelDate |  |  |
| test_start_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่เริ่มต้น / test_start_time | textDateTimeHMS |  |  |
| test_man_hour | Double | decimal(21,5) | NO | 0.00000 |  | Test man hour / test_man_hour | textNumber2p |  |  |
| test_finish_date | Date | date | NO |  |  | วันที่สิ้นสุด / test_finish_date | textDate |  |  |
| test_finish_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สิ้นสุด / test_finish_time | textDateTimeHMS |  |  |
| actual_start_date | Date | date | NO |  |  | วันที่เริ่มต้น / actual_start_date | textDate |  |  |
| actual_finish_date | Date | date | NO |  |  | วันที่สิ้นสุด / actual_finish_date | textDate |  |  |
| actual_man_hour | Double | decimal(21,5) | NO | 0.00000 |  | Actual man hour / actual_man_hour | textNumber2p |  |  |
| task_status | String | varchar(64) | NO |  |  | สถานะงาน / task_status | select |  | opt: task_status |
| storypoint | Double | decimal(21,5) | NO | 0.00000 |  | Story Point / storypoint | textNumber2p |  |  |
| sprintID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sprintCode | String | varchar(64) | NO |  |  | Sprint / sprint | text |  |  |
| sprintName | String | varchar(64) | NO |  |  |  |  |  |  |
| task_typeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| task_typeCode | String | varchar(64) | NO |  |  | รหัสประเภทงาน / task_typeCode | labelTextL | Y |  |
| task_typeName | String | varchar(64) | NO |  |  | ชื่อประเภทงาน / task_typeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| projectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| projectCode | String | varchar(64) | NO |  |  | รหัสชื่อโปรเจค / projectCode | labelTextL |  |  |
| projectName | String | varchar(64) | NO |  |  | ชื่อชื่อโปรเจค / projectName | labelTextL |  |  |
| featureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| featureCode | String | varchar(64) | NO |  |  | feature / feature | text |  |  |
| featureName | String | varchar(64) | NO |  |  |  |  |  |  |
| update_personID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| update_personCode | String | varchar(64) | NO |  |  | รหัสอัพเดตโดย / update_personCode | labelTextL | Y |  |
| update_personName | String | varchar(64) | NO |  |  | ชื่ออัพเดตโดย / update_personName | labelTextL | Y |  |
| responsible_personID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| responsible_personCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบ / responsible_person | text | Y |  |
| responsible_personName | String | varchar(64) | NO |  |  |  |  | Y |  |
| test_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| test_personCode | String | varchar(64) | NO |  |  | ผู้ทดสอบ(ถ้ามี) / test_person | text |  |  |
| test_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| project_taskID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| project_taskCode | String | varchar(64) | NO |  |  | รหัสงาน / project_taskCode | labelTextL |  |  |
| project_taskName | String | varchar(64) | NO |  |  | ชื่องาน / project_taskName | labelTextL |  |  |
| under_milestoneID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| under_milestoneCode | String | varchar(64) | NO |  |  | Milestone ที่อ้างอิง / under_milestone | text |  |  |
| under_milestoneName | String | varchar(64) | NO |  |  |  |  |  |  |
| under_taskgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| under_taskgroupCode | String | varchar(64) | NO |  |  | TaskGroup ที่อ้างอิง / under_taskgroup | text |  |  |
| under_taskgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| prerequisite_taskID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prerequisite_taskCode | String | varchar(64) | NO |  |  | งานที่จำเป็นต้องทำก่อน / prerequisite_task | text |  |  |
| prerequisite_taskName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `TASK_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `STRING` text

index: UNIQUE PRIMARY(id
) · UNIQUE plantaskupdateplantaskupdate_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Plantaskupdate
  standard
    states
    task-list
  business-document name=Plantaskupdate type=Plantaskupdate version=1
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
  business-document name=PTU type=PTU version=1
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
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_PMS_008_adjustTestTask_afterFinish`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

