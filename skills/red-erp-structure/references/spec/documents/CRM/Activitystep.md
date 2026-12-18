# Activitystep — Activity Step / ขั้นตอน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ActivitystepFacade |
| โมดูล | CRM |
| ตารางหลัก | `activitystepactivitystep` (UAT ~21 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `activitystepactivitystep` (UAT ~21 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสขั้นตอน / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อขั้นตอน / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| stepchange_date | Date | date | NO |  |  | วันที่เปลี่ยนขั้นตอน / stepchange_date | textDate |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| activityinappID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activityinappCode | String | varchar(250) | NO |  |  | สถานะในแอพ / activityinapp | text |  |  |
| activityinappName | String | varchar(250) | NO |  |  |  |  |  |  |
| activitygroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activitygroupCode | String | varchar(64) | NO |  |  | กลุ่มขั้นตอน / activitygroup | text |  |  |
| activitygroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(64), `DEPARTMENTNAME` varchar(64), `SPECIAL_CONDITION` varchar(64), `CONDITIONVALUEID` decimal(10,0), `CONDITIONVALUECODE` varchar(64), `CONDITIONVALUENAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE activitystepactivitystep_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Activitystep
  standard
    states
    task-list
  business-document name=Activitystep type=Activitystep version=1
    states
    validation enable=true end-date=unbound start-date=10/10/2022 suspend=false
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
      init-attribute-member data-type=red.inf.activitystep.activitystep.ActivitystepModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_ACTIVITYSTEP
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_ACTIVITYSTEP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

