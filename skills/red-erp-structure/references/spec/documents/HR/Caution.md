# Caution — caution / แบบฟอร์มตักเตือน/ลงโทษพนักงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CautionFacade |
| โมดูล | HR |
| ตารางหลัก | `cautioncaution` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `cautioncaution` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| delinquent_date | Date | date | NO |  |  | วันที่กระทำผิด / delinquent_date | textDate |  |  |
| warn_date | Date | date | NO |  |  | วันที่ออกใบเตือน / warn_date | textDate |  |  |
| delinquent_detail | String | varchar(64) | NO |  |  | รายละเอียดกระทำผิด / delinquent_detail | labelTextL |  |  |
| penalty_detail | String | varchar(64) | NO |  |  | รายละเอียดบทลงโทษ / penalty_detail | text |  |  |
| investigate | String | varchar(64) | NO |  |  | ผลการสอบสวน / investigate | radio |  | opt: investigate |
| score | Double | decimal(21,5) | NO | 0.00000 |  | คะแนน / score | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียดเพิ่มเติม / description | text |  |  |
| delinquentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| delinquentCode | String | varchar(64) | NO |  |  | กระทำผิดเรื่อง / delinquent | text |  |  |
| delinquentName | String | varchar(64) | NO |  |  |  |  |  |  |
| penaltyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| penaltyCode | String | varchar(64) | NO |  |  | บทลงโทษ / penalty | text |  |  |
| penaltyName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงาน / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| attestor1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attestor1Code | String | varchar(64) | NO |  |  | พยาน1 / attestor1 | text |  |  |
| attestor1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| attestor2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attestor2Code | String | varchar(64) | NO |  |  | พยาน2 / attestor2 | text |  |  |
| attestor2Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE cautioncaution_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Caution
  standard
    states
    task-list
  business-document name=Caution type=Caution version=1
    states
    validation enable=true end-date=unbound start-date=12/12/2013 suspend=false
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

