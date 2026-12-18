# Helpdesknotify — helpdesknotify / เอกสารใบแจ้งปัญหา

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | HelpdesknotifyFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `helpdesknotifyhelpdesknotify` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | HDN,HDN_1,Helpdesknotify |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `helpdesknotifyhelpdesknotify` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| username | String | varchar(64) | NO |  |  | ชื่อ-สกุลผู้แจ้ง / Username | labelTextL |  |  |
| telno | String | varchar(64) | YES |  |  | เบอร์ติดต่อกลับ / Telephone No. | labelTextL | Y |  |
| email | String | varchar(64) | NO |  |  | e-mail / E-mail | text |  |  |
| address | String | text | NO |  |  | ที่อยู่ / Address | textareamid |  |  |
| severity | String | varchar(64) | YES |  |  | รายละเอียดปัญหา / Severity | radio | Y | opt: severity |
| detail | String | text | NO |  |  | รายละเอียด / Detail | textareamid |  |  |
| note | String | text | NO |  |  | หมายเหตุ / Note | textareamid |  |  |
| dateinform | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วัน-เวลา ที่แจ้ง / Date Inform | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| sectionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sectionCode | String | varchar(64) | NO |  |  | แผนก / Section | text |  |  |
| sectionName | String | varchar(64) | NO |  |  |  |  |  |  |
| helptypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| helptypeCode | String | varchar(64) | NO |  |  | รายการปัญหา / Helpdesk type | text |  |  |
| helptypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| companyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| companyCode | String | varchar(64) | NO |  |  | รหัสหน่วยงาน / CompanyCode | labelTextL |  |  |
| companyName | String | varchar(64) | NO |  |  | ชื่อหน่วยงาน / CompanyName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE helpdesknotifyhelpdesknotify_UIL(TXNO
)

### uploaddata — `helpdesknotifyhelpdesknotifyuploaddata` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| pic | String | varchar(64) | NO |  |  | แนบรูปภาพ / Picture | upload |  |  |
| detailpic | String | text | NO |  |  | รายละเอียดรูปภาพ / Picture Detail | textareamid |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `HELPDESKNOTIFYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE HELPDESKNOTIFY_UIL(HELPDESKNOTIFYID
,DETAILORDERNO
) · UNIQUE PRIMARY(HELPDESKNOTIFYID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Helpdesknotify
  standard
    states
    task-list
  business-document name=Helpdesknotify type=Helpdesknotify version=1
    states
    validation enable=true end-date=unbound start-date=26/06/2015 suspend=false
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
  business-document name=HDN type=HDN version=1
    states
    validation enable=true end-date=unbound start-date=26/06/2015 suspend=false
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
  business-document name=HDN_1 type=HDN_1 version=1
    states
    validation enable=true end-date=unbound start-date=26/06/2015 suspend=false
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

