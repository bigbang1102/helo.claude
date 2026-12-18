# Personnelasset — แบบฟอร์มส่งมอบ/รับมอบทรัพย์สิน / แบบฟอร์มส่งมอบ/รับมอบทรัพย์สิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PersonnelassetFacade |
| โมดูล | AS |
| ตารางหลัก | `personnelassetpersonnelasset` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `personnelassetpersonnelasset` (UAT ~0 แถว)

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
| employee_name | String | varchar(64) | NO |  |  | ชื่อพนักงาน / employee_name | labelTextL |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงาน / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE personnelassetpersonnelasset_UIL(TXNO
)

### ReceiveItem — `personnelassetpersonnelassetreceiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| assets | String | varchar(64) | NO |  |  | ทะเบียนทรัพย์สิน / assets | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียดทรัพย์สิน / description | labelText |  |  |
| receive_type | String | varchar(64) | NO |  |  | ประเภทการรับ / receive_type | select |  | opt: receive_type |
| receive_date | Date | date | NO |  |  | วันที่รับมอบ / receive_date | labelDate |  |  |
| deliver_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliver_byCode | String | varchar(64) | NO |  |  | ผู้ส่งมอบ / deliver_by | labelText |  |  |
| deliver_byName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERSONNELASSETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PERSONNELASSET_UIL(PERSONNELASSETID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERSONNELASSETID
,DETAILORDERNO
)

### DeliverItem — `personnelassetpersonnelassetdeliveritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| assets | String | varchar(64) | NO |  |  | ทะเบียนทรัพย์สิน / assets | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียดทรัพย์สิน / description | labelText |  |  |
| deliver_type | String | varchar(64) | NO |  |  | ประเภทการส่งมอบ / deliver_type | select |  | opt: deliver_type |
| deliver_date | Date | date | NO |  |  | วันที่ส่งมอบ / deliver_date | labelDate |  |  |
| receive_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receive_byCode | String | varchar(64) | NO |  |  | ผู้รับมอบ / receive_by | labelText |  |  |
| receive_byName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERSONNELASSETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PERSONNELASSET_UIL(PERSONNELASSETID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERSONNELASSETID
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
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Personnelasset
  standard
    states
    task-list
  business-document name=Personnelasset type=Personnelasset version=1
    states
    validation enable=true end-date=unbound start-date=10/01/2014 suspend=false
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

