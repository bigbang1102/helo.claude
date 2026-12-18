# Welfarerequest — welfarerequest / welfarerequest

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | WelfarerequestFacade |
| โมดูล | HR |
| ตารางหลัก | `welfarerequestwelfarerequest` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `welfarerequestwelfarerequest` (UAT ~0 แถว)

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
| isConfirm | Boolean | char(1) | YES |  |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| reson | String | varchar(64) | NO |  |  | เหตุผลที่เบิก / reson | labelTextL |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียดที่ขอเบิก / description | labelTextL |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่ต้องการเบิก / amount | textNumber2p |  |  |
| evidence | String | varchar(64) | NO |  |  | หลักฐานที่ใช้การเบิก / evidence | upload |  |  |
| downloadevidence | String | varchar(64) | YES |  |  | downloadหลักฐานที่ใช้การเบิก / downloadevidence | downloadfromupload |  | opt: downloadevidence |
| hr_comments | String | varchar(64) | NO |  |  | ความเห็น / hr_comments | text |  |  |
| oa_comment | String | varchar(64) | NO |  |  | ความเห็น / oa_comment | text |  |  |
| welfareID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| welfareCode | String | varchar(64) | NO |  |  | รหัสประเภทสวัสดิการ / welfareCode | labelTextL |  |  |
| welfareName | String | varchar(64) | NO |  |  | ชื่อประเภทสวัสดิการ / welfareName | labelTextL |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงาน / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| hr_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_employeeCode | String | varchar(64) | NO |  |  | ฝ่ายบุคคล / hr_employee | text |  |  |
| hr_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| oa_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| oa_employeeCode | String | varchar(64) | NO |  |  | หน่วยงานต้นสังกัด / oa_employee | text |  |  |
| oa_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE welfarerequestwelfarerequest_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Welfarerequest
  standard
    states
    task-list
  business-document name=Welfarerequest type=Welfarerequest version=1
    states
    validation enable=true end-date=unbound start-date=03/02/2014 suspend=false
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

