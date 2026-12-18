# Actualtaskupdate — Actual Task Update / Actual Task Update

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ActualtaskupdateFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `actualtaskupdateactualtaskupdate` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | ATU,Actualtaskupdate |
| ใช้ใน BP | GEN_PMS_002_Actual_Task_Update |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `actualtaskupdateactualtaskupdate` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| doc_date | Date | date | NO |  |  | วันที่เอกสาร / doc_date | labelDate |  |  |
| document_number | String | varchar(64) | NO |  |  | เลขที่เอกสาร / document_number | labelTextL |  |  |
| description | String | varchar(64) | YES |  |  | รายละเอียด / description | textarea | Y |  |
| future_description | String | varchar(64) | NO |  |  | รายละเอียดเพิ่มเติม / future_description | textarea |  |  |
| task_status_update | String | varchar(64) | NO |  |  | สถานะงาน / task_status_update | labelTextL | Y | opt: task_status_update |
| is_break | String | varchar(64) | NO |  |  | Is break / is_break | radio |  | opt: is_break |
| reference | String | varchar(64) | NO |  |  | อ้างอิงจาก / reference | text |  |  |
| start_date | Date | date | NO |  |  | วันที่เริ่มต้น / start_date | textDate |  |  |
| start_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่เริ่มต้น / start_time | textDateTimeHMS |  |  |
| stop_date | Date | date | NO |  |  | วันที่หยุดทำงาน / stop_date | textDate |  |  |
| stop_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่หยุดทำงาน / stop_time | textDateTimeHMS |  |  |
| end_date | Date | date | NO |  |  | วันที่สิ้นสุด / end_date | textDate |  |  |
| end_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สิ้นสุด / end_time | textDateTimeHMS |  |  |
| man_hour_used | Double | decimal(21,5) | NO | 0.00000 |  | เวลาที่ใช้ทำงาน / man_hour_used | textNumber2p |  |  |
| manual | String | varchar(64) | NO |  |  | manual / manual | select |  | opt: manual |
| percent_progress | Double | decimal(21,5) | NO | 0.00000 |  | % progress / percent_progress | textNumber2p |  |  |
| test_result | String | text | NO |  |  | Test result (if any) / test_result | radio |  | opt: test_result |
| test_status_update | String | varchar(64) | NO |  |  | สถานะการทดสอบ / test_status_update | labelTextL |  | opt: test_status_update |
| future_actionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| future_actionCode | String | varchar(64) | NO |  |  | งานที่ต้องทำ / future_action | text |  |  |
| future_actionName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| featureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| featureCode | String | varchar(64) | NO |  |  | feature / feature | text |  |  |
| featureName | String | varchar(64) | NO |  |  |  |  |  |  |
| actual_update_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| actual_update_personCode | String | varchar(64) | NO |  |  | รหัสผู้อัพเดตงาน / actual_update_personCode | labelTextL |  |  |
| actual_update_personName | String | varchar(64) | NO |  |  | ชื่อผู้อัพเดตงาน / actual_update_personName | labelTextL |  |  |
| taskID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taskCode | String | varchar(64) | NO |  |  | รหัสงาน / taskCode | labelTextL | Y |  |
| taskName | String | varchar(64) | NO |  |  | ชื่องาน / taskName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE actualtaskupdateactualtaskupdate_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Actualtaskupdate
  standard
    states
    task-list
  business-document name=Actualtaskupdate type=Actualtaskupdate version=1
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
  business-document name=ATU type=ATU version=1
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
    states
    hidden
      attribute-member data-type=red.inf.actualtaskupdate.actualtaskupdate.ActualtaskupdateModel
```

