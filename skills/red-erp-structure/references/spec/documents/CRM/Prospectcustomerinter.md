# Prospectcustomerinter — prospectcustomerinter / ข้อมูลลูกค้า Prospect

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ProspectcustomerinterFacade |
| โมดูล | CRM |
| ตารางหลัก | `prospectcustomerinterprospectcustomerinter` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `prospectcustomerinterprospectcustomerinter` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสลูกค้า | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อนามสกุลลูกค้า / Prospectcustomerinter | labelTextL | Y |  |
| cus_name_title | String | varchar(64) | NO |  |  | คำนำหน้า | radio |  | opt: cus_name_title |
| mcutage | String | varchar(64) | NO |  |  | อายุ | radio |  | opt: mcutage |
| mcutsex | String | varchar(64) | NO |  |  | เพศ | radio |  | opt: mcutsex |
| cus_county | String | varchar(64) | NO |  |  | ประเทศ | select |  | opt: cus_county |
| cus_tel1_1 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel1_3 | String | varchar(64) | NO |  |  | เบอร์โทร | text |  |  |
| cus_tel2_1 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel2_3 | String | varchar(64) | NO |  |  | เบอร์โทรสำรอง | text |  |  |
| mcutcomfortbletelcallback | String | varchar(64) | NO |  |  | เวลาสะดวกที่ลูกค้าให้ติดต่อกลับ | text |  |  |
| cus_email | String | varchar(64) | NO |  |  | E_Mail | text |  |  |
| cus_fax | String | varchar(64) | NO |  |  | FAX | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียดที่สนใจสอบถาม | text |  |  |
| cus_time | String | varchar(64) | NO |  |  | เวลาที่บันทึก | text |  |  |
| cus_have_property | String | varchar(64) | NO |  |  | มีทรัพย์ที่สนใจแล้วหรือไม่ | radio |  | opt: cus_have_property |
| cus_data_property | String | varchar(64) | NO |  |  | ข้อมูลทรัพย์ที่สนใจ | text |  |  |
| cus_project_property | String | varchar(64) | NO |  |  | โครงการทรัพย์ | text |  |  |
| cus_county_property | String | varchar(64) | NO |  |  | จังหวัด | text |  |  |
| cus_status_property | String | varchar(64) | NO |  |  | สถานะทรัพย์ | radio |  | opt: cus_status_property |
| cus_finish_month_property | String | varchar(64) | NO |  |  | ทรัพย์สร้างเสร็จภายใน (เดือน) | select |  | opt: cus_finish_month_property |
| cus_finish_year_property | String | varchar(64) | NO |  |  | ทรัพย์สร้างเสร็จภายใน (ปี) | select |  | opt: cus_finish_year_property |
| cus_surveyq15 | String | varchar(64) | NO |  |  | วงเงินที่อยากขอกู้ (ล้านบาท) | text |  |  |
| cus_surveyq16 | String | varchar(64) | NO |  |  | อยากกู้ตอนนี้เลยหรือไม่ หรือภายในช่วงกี่เดือน | radio |  | opt: cus_surveyq16 |
| cus_surveyq17 | String | varchar(64) | NO |  |  | รายได้ต่อเดือน (บาท) | radio |  | opt: cus_surveyq17 |
| cus_surveyq18 | String | varchar(64) | NO |  |  | รายได้ต่อเดือน คู่สมรส (บาท) | radio |  | opt: cus_surveyq18 |
| cus_surveyq23 | String | varchar(64) | NO |  |  | ค่าใช้จ่ายส่วนตัว (บาท) | radio |  | opt: cus_surveyq23 |
| cus_surveyq24 | String | varchar(64) | NO |  |  | ค่าใช้จ่ายทั้งครอบครัว (บาท) | radio |  | opt: cus_surveyq24 |
| cus_sourcesID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sourcesCode | String | varchar(64) | NO |  |  | แหล่งที่มา | text |  |  |
| cus_sourcesName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SECURITYACCESSKEY` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE prospectcustomerinterprospectcustomerinter_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Prospectcustomerinter
  standard
    states
    task-list
  business-document name=Prospectcustomerinter type=Prospectcustomerinter version=1
    states
    validation enable=true end-date=unbound start-date=17/04/2014 suspend=false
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

`AUTO_CREATE_PROPECTCUSTOMER_INTER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

