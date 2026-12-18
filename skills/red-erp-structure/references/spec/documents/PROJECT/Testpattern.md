# Testpattern — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | TestpatternFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `testpatterntestpattern` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `testpatterntestpattern` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  |  |
| description | String | varchar(64) | YES |  |  | คำอธิบาย / description | labelTextL | Y |  |
| _timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | _timestamp / _timestamp | labelTextL | Y |  |
| selectstring | String | varchar(64) | YES |  |  | selectstring / selectstring | select | Y | opt: selectstring |
| _time | Time | time | YES |  |  | _time / _time | textTimeHMS | Y |  |
| _boolean | Boolean | char(1) | NO | N |  | _boolean / _boolean | boolean |  |  |
| _date | Date | date | NO |  |  | _date / _date | textDate |  |  |
| _upload | String | varchar(64) | YES |  |  | _upload / _upload | upload | Y |  |
| download_upload | String | varchar(64) | YES |  |  | download_upload / download_upload | downloadfromupload | Y | opt: download_upload |
| radio | String | varchar(64) | YES |  |  | radio / radio | radio | Y | opt: radio |
| _double | Double | decimal(21,5) | NO | 0.00000 |  | _double / _double | textNumber2p |  |  |
| referenceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| referenceCode | String | varchar(64) | NO |  |  | reference / reference | text |  |  |
| referenceName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(ID
) · UNIQUE testpatterntestpattern_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Testpattern
  standard
    states
    task-list
  business-document name=Testpattern type=Testpattern version=1
    states
    validation enable=true end-date=unbound start-date=24/09/2020 suspend=false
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

