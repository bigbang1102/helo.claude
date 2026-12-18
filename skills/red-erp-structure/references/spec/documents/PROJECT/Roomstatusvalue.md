# Roomstatusvalue — roomstatusvalue / roomstatusvalue

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | RoomstatusvalueFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `roomstatusvalueroomstatusvalue` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `roomstatusvalueroomstatusvalue` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสสถานะพื้นที่ให้เช่า | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อสถานะพื้นที่ให้เช่า / Roomstatusvalue | labelTextL | Y |  |
| color | String | varchar(64) | NO |  |  | สีสถานะพื้นที่ให้เช่า | text |  |  |
| priority | Integer | decimal(10,0) | NO | 0 |  | ลำดับความสำคัญ | textNumber |  |  |
| roomstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| roomstatusCode | String | varchar(64) | NO |  |  | กลุ่มสถานะพื้นที่ให้เช่า | text |  |  |
| roomstatusName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SECURITYACCESSKEY` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE roomstatusvalueroomstatusvalue_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Roomstatusvalue
  standard
    states
    task-list
  business-document name=Roomstatusvalue type=Roomstatusvalue version=1
    states
    validation enable=true end-date=unbound start-date=10/04/2014 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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

