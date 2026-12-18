# Manpowerrequest — manpowerrequest / แบบฟอร์มขอเพิ่มอัตรากำลังคน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ManpowerrequestFacade |
| โมดูล | HR |
| ตารางหลัก | `manpowerrequestmanpowerrequest` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `manpowerrequestmanpowerrequest` (UAT ~0 แถว)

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
| manpower | Integer | decimal(10,0) | NO | 0 |  | อัตรากำลังคน / manpower | labelNumberR |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มต้นทำงาน / startdate | labelDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุดการทำงาน / enddate | labelDate |  |  |
| reason | String | varchar(64) | NO |  |  | เหตุผลการขอเพิ่มอัตรากำลังคน / reason | text |  |  |
| age | String | varchar(64) | NO |  |  | อายุ / age | text |  |  |
| gender | String | varchar(64) | NO |  |  | เพศ / gender | select |  | opt: gender |
| lowest_education | String | varchar(64) | NO |  |  | ระดับการศึกษาต่ำสุด / lowest_education | select |  | opt: lowest_education |
| highest_education | String | varchar(64) | NO |  |  | ระดับการศึกษาสูงสุด / highest_education | select |  | opt: highest_education |
| certificate | String | varchar(64) | NO |  |  | วุฒิการศึกษา / certificate | text |  |  |
| grade | String | varchar(64) | NO |  |  | เกรดเฉลี่ย / grade | text |  |  |
| work_experience | String | varchar(64) | NO |  |  | ประสบการทำงาน / work_experience | text |  |  |
| qualification | String | varchar(64) | NO |  |  | คุณสมบัติอื่น / qualification | text |  |  |
| hr_result | String | varchar(64) | NO |  |  | ผลการอนุมัติ / hr_result | text |  |  |
| hr_remark | String | varchar(64) | NO |  |  | ความคิดเห็น / hr_remark | text |  |  |
| ceo_result | String | varchar(64) | NO |  |  | ผลการอนุมัติ / ceo_result | text |  |  |
| ceo_remark | String | varchar(64) | NO |  |  | ความคิดเห็น / ceo_remark | text |  |  |
| payrollareaID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payrollareaCode | String | varchar(64) | NO |  |  | รหัสPayroll Area / payrollareaCode | labelTextL |  |  |
| payrollareaName | String | varchar(64) | NO |  |  | ชื่อPayroll Area / payrollareaName | labelTextL |  |  |
| employeetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeetypeCode | String | varchar(64) | NO |  |  | รหัสประเภทการจ้างงาน / employeetypeCode | labelTextL |  |  |
| employeetypeName | String | varchar(64) | NO |  |  | ชื่อประเภทการจ้างงาน / employeetypeName | labelTextL |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| requestbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| requestbyCode | String | varchar(64) | NO |  |  | ผู้ขอเพิ่มกำลังคน / requestby | text |  |  |
| requestbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| hr_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_employeeCode | String | varchar(64) | NO |  |  | ผู้อนุมัติ / hr_employee | text |  |  |
| hr_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| ceo_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ceo_employeeCode | String | varchar(64) | NO |  |  | ผู้อนุมัติ / ceo_employee | text |  |  |
| ceo_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | รหัสตำแหน่งงาน / positionCode | labelTextL |  |  |
| positionName | String | varchar(64) | NO |  |  | ชื่อตำแหน่งงาน / positionName | labelTextL |  |  |
| supervisorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| supervisorCode | String | varchar(64) | NO |  |  | ตำแหน่งผู้บังคับบัญชา / supervisor | text |  |  |
| supervisorName | String | varchar(64) | NO |  |  |  |  |  |  |
| hr_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_positionCode | String | varchar(64) | NO |  |  | ตำแหน่งผู้อนุมัติ / hr_position | text |  |  |
| hr_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| ceo_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ceo_positionCode | String | varchar(64) | NO |  |  | ตำแหน่งผู้อนุมัติ / ceo_position | text |  |  |
| ceo_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `HR_NAME` varchar(64), `CEO_NAME` varchar(64), `COMPANYID` decimal(10,0), `COMPANYCODE` varchar(64), `COMPANYNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE manpowerrequestmanpowerrequest_UIL(TXNO
)

### DocumentItem — `manpowerrequestmanpowerrequestdocumentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| document | String | varchar(64) | NO |  |  | เอกสาร / document | upload |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MANPOWERREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MANPOWERREQUEST_UIL(MANPOWERREQUESTID
,DETAILORDERNO
) · UNIQUE PRIMARY(MANPOWERREQUESTID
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
business-documents type=Manpowerrequest
  standard
    states
    task-list
  business-document name=Manpowerrequest type=Manpowerrequest version=1
    states
    validation enable=true end-date=unbound start-date=29/01/2014 suspend=false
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

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`updateManpowerrequest1`, `updateManpowerrequest2`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

