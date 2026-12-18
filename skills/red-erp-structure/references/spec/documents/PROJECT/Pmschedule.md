# Pmschedule — pmschedule / pmschedule

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PmscheduleFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `pmschedulepmschedule` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `pmschedulepmschedule` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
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
| preventive_type | String | varchar(64) | NO |  |  | ประเภทการบำรุงรักษา | select |  | opt: preventive_type |
| name_plan | String | varchar(64) | NO |  |  | ชื่อแผนบำรุงรักษา | labelTextL |  |  |
| plan_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่ตามแผนงาน | labelTextL |  |  |
| actual_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่ปฏิบัติจริง | textDateTimeHMS |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารภายนอก | labelTextL |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก | textDate |  |  |
| plannerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| plannerCode | String | varchar(64) | NO |  |  | ผู้จัดทำรายการ | text |  |  |
| plannerName | String | varchar(64) | NO |  |  |  |  |  |  |
| technicianID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| technicianCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบ | text |  |  |
| technicianName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ให้บริการ | text |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE pmschedulepmschedule_UIL(TXNO
)

### RoomItem — `pmschedulepmscheduleroomitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| roomID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| roomCode | String | varchar(64) | NO |  |  | ยูนิต | labelText |  |  |
| roomName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PMSCHEDULEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PMSCHEDULE_UIL(PMSCHEDULEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PMSCHEDULEID
,DETAILORDERNO
)

### AssetItem — `pmschedulepmscheduleassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| assetID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetCode | String | varchar(64) | NO |  |  | รายการทรัพย์สิน | labelText |  |  |
| assetName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PMSCHEDULEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PMSCHEDULE_UIL(PMSCHEDULEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PMSCHEDULEID
,DETAILORDERNO
)

### PreventiveItem — `pmschedulepmschedulepreventiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| preventiveID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| preventiveCode | String | varchar(64) | NO |  |  | รายการตรวจบำรุงรักษา | labelText |  |  |
| preventiveName | String | varchar(64) | NO |  |  |  |  |  |  |
| technicianID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| technicianCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบ | text |  |  |
| technicianName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PMSCHEDULEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PMSCHEDULE_UIL(PMSCHEDULEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PMSCHEDULEID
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
business-documents type=Pmschedule
  standard
    states
    task-list
  business-document name=Pmschedule type=Pmschedule version=1
    states
    validation enable=true end-date=unbound start-date=19/09/2013 suspend=false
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

