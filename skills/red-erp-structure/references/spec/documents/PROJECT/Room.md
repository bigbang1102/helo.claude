# Room — room / room

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | RoomFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `roomroom` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `roomroom` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสพื้นที่ให้เช่า | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | เลขที่พื้นที่ให้เช่า / Room | labelTextL | Y |  |
| roomwidth | Double | decimal(21,5) | NO | 0.00000 |  | ความกว้าง | textNumber2p |  |  |
| roomdepth | Double | decimal(21,5) | NO | 0.00000 |  | ความยาว | textNumber2p |  |  |
| roomheight | Double | decimal(21,5) | NO | 0.00000 |  | ความสูง | textNumber2p |  |  |
| area | Double | decimal(21,5) | NO | 0.00000 |  | พื้นที่ทั้งหมด (กว้างxยาว) | textNumber2p |  |  |
| x_position | Integer | decimal(10,0) | NO | 0 |  | ตำแหน่ง X | textNumber |  |  |
| y_position | Integer | decimal(10,0) | NO | 0 |  | ตำแหน่ง Y | textNumber |  |  |
| month_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราค่าเช่ารายเดือน | textNumber2p |  |  |
| day_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราค่าเช่ารายวัน | textNumber2p |  |  |
| floorplan | String | varchar(64) | NO |  |  | แบบชั้น | upload |  |  |
| downloadfloorplan | String | varchar(64) | NO |  |  | downloadแบบชั้น / download | downloadfromupload |  | opt: downloadfloorplan |
| unitplan | String | varchar(64) | NO |  |  | แบบพื้นที่ | upload |  |  |
| downloadunitplan | String | varchar(64) | NO |  |  | downloadแบบพื้นที่ / download | downloadfromupload |  | opt: downloadunitplan |
| projectsiteID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| projectsiteCode | String | varchar(64) | NO |  |  | โครงการ | text |  |  |
| projectsiteName | String | varchar(64) | NO |  |  |  |  |  |  |
| roomtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| roomtypeCode | String | varchar(64) | NO |  |  | ประเภทพื้นที่ให้เช่า | text |  |  |
| roomtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| floorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| floorCode | String | varchar(64) | NO |  |  | ชั้น | text |  |  |
| floorName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SECURITYACCESSKEY` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE roomroom_UIL(CODE
)

### ContractItem — `roomroomcontractitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| contracttype | String | varchar(64) | NO |  |  | ประเภทสัญญา | labelText |  |  |
| contractno | String | varchar(64) | NO |  |  | เลขที่สัญญา | labelText |  |  |
| fromdate | Date | date | NO |  |  | วันที่เริ่มสัญญา | labelDate |  |  |
| todate | Date | date | NO |  |  | วันที่สิ้นสุดสัญญา | labelDate |  |  |
| tenantcode | String | varchar(64) | NO |  |  | รหัสผู้เช่า | labelText |  |  |
| tenantname | String | varchar(64) | NO |  |  | ชื่อผู้เช่า | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMID
,DETAILORDERNO
) · UNIQUE ROOM_UIL(ROOMID
,DETAILORDERNO
)

### AvailabilityItem — `roomroomavailabilityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| fromdate | Date | date | NO |  |  | วันที่เริ่มสัญญา | labelDate |  |  |
| todate | Date | date | NO |  |  | วันที่สิ้นสุดสัญญา | labelDate |  |  |
| capacity | Integer | decimal(10,0) | NO | 0 |  | จำนวนผู้เช่าพื้นที่ | eba_labelNumberR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / Status | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMID
,DETAILORDERNO
) · UNIQUE ROOM_UIL(ROOMID
,DETAILORDERNO
)

### RoomStatusItem — `roomroomroomstatusitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelText |  |  |
| changedate | Date | date | NO |  |  | วันที่แก้ไข | labelDate |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / Status | labelText |  |  |
| crontable_start | String | varchar(64) | NO |  |  | กำหนดการเริ่มต้น | labelText |  |  |
| crontable_end | String | varchar(64) | NO |  |  | กำหนดการสิ้นสุด | labelText |  |  |
| roomstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| roomstatusCode | String | varchar(64) | NO |  |  | สถานะพื้นที่ให้เช่า | labelText |  |  |
| roomstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| roomstatusvalueID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| roomstatusvalueCode | String | varchar(64) | NO |  |  | ค่าสถานะพื้นที่ให้เช่า | labelText |  |  |
| roomstatusvalueName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMID
,DETAILORDERNO
) · UNIQUE ROOM_UIL(ROOMID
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
business-documents type=Room
  standard
    states
    task-list
  business-document name=Room type=Room version=1
    states
    validation enable=true end-date=unbound start-date=10/04/2014 suspend=false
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

`PM_UPDATE_ROOM_ITEMPM`, `SD_Update_Room_SetReserveState_By_Reservation`, `SD_Update_Room_Status_By_Reservationcancel`, `SD_Update_Room_Status_By_Reservationcancel2`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

