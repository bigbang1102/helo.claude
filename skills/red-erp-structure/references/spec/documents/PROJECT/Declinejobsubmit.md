# Declinejobsubmit — declinejobsubmit / declinejobsubmit

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DeclinejobsubmitFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `declinejobsubmitdeclinejobsubmit` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | DJS,Declinejobsubmit |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `declinejobsubmitdeclinejobsubmit` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  |  |  |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  |  |  |  |  |
| txType | String | varchar(50) | NO |  |  |  |  |  |  |
| txNo | String | varchar(50) | NO |  | UNI |  |  |  |  |
| txDate | Date | date | YES |  |  |  |  |  |  |
| refDocNo | String | varchar(50) | NO |  |  |  |  |  |  |
| refDocDate | Date | date | YES |  |  |  |  |  |  |
| remark | String | varchar(50) | NO |  |  |  |  |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| mail_to | String | varchar(64) | NO |  |  |  |  |  |  |
| subject | String | varchar(64) | NO |  |  |  |  |  |  |
| description | String | text | NO |  |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| user_owner | String | varchar(64) | NO |  |  |  |  |  |  |
| role_owner | String | varchar(64) | NO |  |  |  |  |  |  |
| user_sender | String | varchar(64) | NO |  |  |  |  |  |  |
| role_sender | String | varchar(64) | NO |  |  |  |  |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  |  |  |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  |  |  |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  |  |  |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  |  |  |  |  |
| issue_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| issue_byCode | String | varchar(64) | NO |  |  |  |  | Y |  |
| issue_byName | String | varchar(64) | NO |  |  |  |  | Y |  |
| send_toID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| send_toCode | String | varchar(64) | NO |  |  |  |  | Y |  |
| send_toName | String | varchar(64) | NO |  |  |  |  | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  |  |  | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| jobstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| jobstatusCode | String | varchar(64) | NO |  |  |  |  | Y |  |
| jobstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `ROLE_DESTINATION` varchar(64), `USER_DESTINATION` varchar(64), `TASKREQUESTCODE` varchar(64), `TASKREQUESTID` decimal(10,0), `TASKREQUESTNAME` varchar(64), `JOBSUBMITCODE` varchar(64), `JOBSUBMITNAME` varchar(64), `JOBSUBMITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE Declinejobsubmitdeclinejobsubmit_UIL(TXNO
) · UNIQUE PRIMARY(ID
)

### AttachItem — `declinejobsubmitdeclinejobsubmitattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| attachfile | String | varchar(64) | YES |  |  |  |  | Y |  |
| description | String | varchar(64) | NO |  |  |  |  |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  |  |  |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DECLINEJOBSUBMITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DECLINEJOBSUBMIT_UIL(DECLINEJOBSUBMITID
,DETAILORDERNO
) · UNIQUE PRIMARY(DECLINEJOBSUBMITID
,DETAILORDERNO
)

### ReminderItem — `declinejobsubmitdeclinejobsubmitreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| remind_date | Date | date | NO |  |  |  |  |  |  |
| remind_time | Time | time | NO |  |  |  |  |  |  |
| subject | String | varchar(64) | NO |  |  |  |  |  |  |
| description | String | varchar(64) | NO |  |  |  |  |  |  |
| status | String | varchar(64) | NO |  |  |  |  |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  |  |  |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DECLINEJOBSUBMITID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DECLINEJOBSUBMIT_UIL(DECLINEJOBSUBMITID
,DETAILORDERNO
) · UNIQUE PRIMARY(DECLINEJOBSUBMITID
,DETAILORDERNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Declinejobsubmit
  standard
    states
    task-list
  business-document name=Declinejobsubmit type=Declinejobsubmit version=1
    states
    validation enable=true end-date=unbound start-date=22/06/2015 suspend=false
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
  business-document name=DJS type=DJS version=1
    states
    validation enable=true end-date=unbound start-date=22/06/2015 suspend=false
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

`GEN_MW_P_Declinejobsubmit_Create_From_Jobsubmit`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

