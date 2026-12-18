# Employeedev — employeedev / ข้อมูลการฝึกอบรมพนักงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | EmployeedevFacade |
| โมดูล | HR |
| ตารางหลัก | `employeedevemployeedev` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `employeedevemployeedev` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสพนักงาน / Code | labelTextLH | Y | opt: code |
| typewrite_t | Integer | decimal(10,0) | NO | 0 |  | พิมพ์ดีดภาษาไทย คำ/นาที / typewrite_t | labelNumberR |  |  |
| typewrite_e | Integer | decimal(10,0) | NO | 0 |  | พิมพ์ดีดภาษาอังกฤษคำ/นาที / typewrite_e | labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงาน / employee | text | Y |  |
| employeeName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE employeedevemployeedev_UIL(CODE
)

### TalentItem — `employeedevemployeedevtalentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| talenttype | String | varchar(64) | NO |  |  | ประเภทความสามารถ / talenttype | select |  | opt: talenttype |
| talent | String | varchar(64) | NO |  |  | ความสามารถ / talent | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEDEVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEDEV_UIL(EMPLOYEEDEVID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEDEVID
,DETAILORDERNO
)

### ComputerskillItem — `employeedevemployeedevcomputerskillitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| program | String | varchar(64) | NO |  |  | โปรแกรม / program | labelText |  |  |
| level | String | varchar(64) | NO |  |  | ระดับความสามารถ / level | select |  | opt: level |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEDEVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEDEV_UIL(EMPLOYEEDEVID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEDEVID
,DETAILORDERNO
)

### TrainingItem — `employeedevemployeedevtrainingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| course | String | varchar(64) | NO |  |  | หลักสูตรการฝึกอบรม / course | labelText |  |  |
| institution | String | varchar(64) | NO |  |  | สถาบันการฝึกอบรม / institution | labelText |  |  |
| time_day | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาการฝึกอบรม(วัน) / time_day | eba_labelNumber2pR |  |  |
| time_hour | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาการฝึกอบรม(ชั่วโมง) / time_hour | eba_labelNumber2pR |  |  |
| lecturer | String | varchar(64) | NO |  |  | ชื่อวิทยากร / lecturer | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEDEVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEDEV_UIL(EMPLOYEEDEVID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEDEVID
,DETAILORDERNO
)

### LanguageItem — `employeedevemployeedevlanguageitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| language | String | varchar(64) | NO |  |  | ภาษา / language | select |  | opt: language |
| skill_listen | String | varchar(64) | NO |  |  | ฟัง / skill_listen | select |  | opt: skill_listen |
| skill_speak | String | varchar(64) | NO |  |  | พูด / skill_speak | select |  | opt: skill_speak |
| skill_read | String | varchar(64) | NO |  |  | อ่าน / skill_read | select |  | opt: skill_read |
| skill_write | String | varchar(64) | NO |  |  | เขียน / skill_write | select |  | opt: skill_write |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEDEVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEDEV_UIL(EMPLOYEEDEVID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEDEVID
,DETAILORDERNO
)

### TraingworkingItem — `employeedevemployeedevtraingworkingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| startdate | Date | date | NO |  |  | ว/ด/ป ที่เริ่มการอบรม / startdate | labelDate |  |  |
| enddate | Date | date | NO |  |  | ว/ด/ป ที่สิ้นสุดการอบรม / enddate | labelDate |  |  |
| time_day | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาการฝึกอบรม(วัน) / time_day | eba_labelNumber2pR |  |  |
| time_hour | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาการฝึกอบรม(ชั่วโมง) / time_hour | eba_labelNumber2pR |  |  |
| cost | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่ายหลักสูตร/คน / cost | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| courseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| courseCode | String | varchar(64) | NO |  |  | ชื่อหลักสูตร / course | labelText |  |  |
| courseName | String | varchar(64) | NO |  |  |  |  |  |  |
| lecturerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| lecturerCode | String | varchar(64) | NO |  |  | วิทยากร / lecturer | labelText |  |  |
| lecturerName | String | varchar(64) | NO |  |  |  |  |  |  |
| locationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| locationCode | String | varchar(64) | NO |  |  | สถานที่ฝึกอบรม / location | labelText |  |  |
| locationName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEDEVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEDEV_UIL(EMPLOYEEDEVID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEDEVID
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
business-documents type=Employeedev
  standard
    states
    task-list
  business-document name=Employeedev type=Employeedev version=1
    states
    validation enable=true end-date=unbound start-date=06/01/2014 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.employeedev.employeedev.EmployeedevModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_EMPLOYEEDEV
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_EMPLOYEEDEV`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

