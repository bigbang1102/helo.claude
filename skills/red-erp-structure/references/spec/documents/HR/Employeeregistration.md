# Employeeregistration — employeeregistration / แบบฟอร์มลงทะเบียนพนักงานใหม่

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | EmployeeregistrationFacade |
| โมดูล | HR |
| ตารางหลัก | `employeeregistrationemployeeregistration` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `employeeregistrationemployeeregistration` (UAT ~0 แถว)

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
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| scanid | String | varchar(64) | NO |  |  | รหัสเข้างาน / scanid | text |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มงาน / startdate | textDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุด / enddate | textDate |  |  |
| name | String | varchar(64) | NO |  |  | employeeregistration / Employeeregistration | labelTextL |  |  |
| name_e | String | varchar(64) | NO |  |  | ชื่อ-นามสกุล(อังกฤษ) / Name (En) | text |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / Weight | textNumber2p |  |  |
| height | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนสูง / High | textNumber2p |  |  |
| telno | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / Telephone No. | text |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์มือถือ / Mobile No. | text |  |  |
| email | String | varchar(64) | NO |  |  | อีเมล / E-mail | text |  |  |
| birthdate | Date | date | NO |  |  | วัน เดือน ปีเกิด / Birthdate | textDate |  |  |
| placebirth | String | varchar(64) | NO |  |  | เกิดที่จังหวัด / Place Of Birth | text |  |  |
| idcard | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน/หนังสือเดินทางเลขที่ / ID Card / Passportbook No. | text |  |  |
| issuedplace | String | varchar(64) | NO |  |  | สถานที่ออก / Issued Place | text |  |  |
| issueddate | Date | date | NO |  |  | วันที่ออก / Issued Date | textDate |  |  |
| expireddate | Date | date | NO |  |  | วันที่หมดอายุ / Expired Date | textDate |  |  |
| bloodgroup | String | varchar(64) | NO |  |  | กลุ่มเลือด / bloodgroup | radio |  | opt: bloodgroup |
| nationality | String | varchar(64) | NO |  |  | สัญชาติ / Nationality | text |  |  |
| race | String | varchar(64) | NO |  |  | เชื้อชาติ / Race | text |  |  |
| religion | String | varchar(64) | NO |  |  | ศาสนา / Religion | text |  |  |
| presentaddress | String | varchar(64) | NO |  |  | ที่อยู่ปัจจุบัน / presentaddress | text |  |  |
| homeregis | String | varchar(64) | NO |  |  | ที่อยู่ตามทะเบียนบ้าน / homeregis | text |  |  |
| drive_auto | String | varchar(64) | NO |  |  | ขับรถยนต์ / drive_auto | radio |  | opt: drive_auto |
| auto_licence_no | String | varchar(64) | NO |  |  | ใบขับขี่รถยนต์เลขที่ / auto_licence_no | text |  |  |
| drive_motorcycle | String | varchar(64) | NO |  |  | ขี่จักรยานยนต์ / drive_motorcycle | radio |  | opt: drive_motorcycle |
| motorcycle_licence_no | String | varchar(64) | NO |  |  | ใบขับขี่รถจักรยานยนต์เลขที่ / motorcycle_licence_no | text |  |  |
| private_owned_auto | String | varchar(64) | NO |  |  | รถยนต์ส่วนตัว / private_owned_auto | radio |  | opt: private_owned_auto |
| private_owned_motorcycle | String | varchar(64) | NO |  |  | รถจักรยานยนต์ส่วนตัว / private_owned_motorcycle | radio |  | opt: private_owned_motorcycle |
| username | String | varchar(64) | NO |  |  | ชื่อผู้ใช้ / username | text |  |  |
| payrollareaID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payrollareaCode | String | varchar(64) | NO |  |  | รหัสPayRoll Area / payrollareaCode | labelTextL |  |  |
| payrollareaName | String | varchar(64) | NO |  |  | ชื่อPayRoll Area / payrollareaName | labelTextL |  |  |
| holidaygroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| holidaygroupCode | String | varchar(64) | NO |  |  | กลุ่มวันหยุด / holidaygroup | text |  |  |
| holidaygroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| shiftID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| shiftCode | String | varchar(64) | NO |  |  | ช่วงเวลาการทำงาน / shift | text |  |  |
| shiftName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeetypeCode | String | varchar(64) | NO |  |  | ประเภทพนักงาน / employeetype | text |  |  |
| employeetypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| commander_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| commander_positionCode | String | varchar(64) | NO |  |  | ตำแหน่งผู้บังคับบัญชา / commander_position | text |  |  |
| commander_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | ตำแหน่งงาน / position | text |  |  |
| positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| commanderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| commanderCode | String | varchar(64) | NO |  |  | ผู้บังคับบัญชา / commander | text |  |  |
| commanderName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeegroupCode | String | varchar(64) | NO |  |  | กลุ่มพนักงาน / employeegroup | text |  |  |
| employeegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `AGE` decimal(21,5), `GENDER` varchar(64), `LOWEST_EDUCATION` varchar(64), `HIGHEST_EDUCATION` varchar(64), `CERTIFICATE` varchar(64), `GRADE` decimal(21,5), `WORK_EXPERIENCE` varchar(64), `QUALIFICATION` varchar(64), `REQUESTBYID` decimal(10,0), `REQUESTBYCODE` varchar(64), `REQUESTBYNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE employeeregistrationemployeeregistration_UIL(TXNO
)

### AssetItem — `employeeregistrationemployeeregistrationassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| decription | String | varchar(64) | NO |  |  | รายละเอียดทรัพย์สิน / decription | labelText |  |  |
| receive_date | Date | date | NO |  |  | วันรับทรัพย์สิน / receive_date | labelDate |  |  |
| assetID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetCode | String | varchar(64) | NO |  |  | รหัสทรัพย์สิน / asset | labelText |  |  |
| assetName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliver_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliver_byCode | String | varchar(64) | NO |  |  | ผู้ส่งมอบทรัพย์สิน / deliver_by | labelText |  |  |
| deliver_byName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEREGISTRATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEREGISTRATION_UIL(EMPLOYEEREGISTRATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEREGISTRATIONID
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
business-documents type=Employeeregistration
  standard
    states
    task-list
  business-document name=Employeeregistration type=Employeeregistration version=1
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

