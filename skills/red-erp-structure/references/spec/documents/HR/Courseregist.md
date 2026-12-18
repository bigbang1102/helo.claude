# Courseregist — courseregist / แบบฟอร์มสมัครเข้ารับการฝึกอบรม

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CourseregistFacade |
| โมดูล | HR |
| ตารางหลัก | `courseregistcourseregist` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `courseregistcourseregist` (UAT ~0 แถว)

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
| oa_result | String | varchar(64) | NO |  |  | ผลการอนุมัติ / oa_result | select |  | opt: oa_result |
| oa_remark | String | varchar(64) | NO |  |  | ความเห็นจากหน่วยงานต้นสังกัด / oa_remark | text |  |  |
| hr_result | String | varchar(64) | NO |  |  | ผลการอนุมัติ / hr_result | select |  | opt: hr_result |
| hr_comment | String | varchar(64) | NO |  |  | ความเห็นจากฝ่ายบุคคล / hr_comment | text |  |  |
| training_status | String | varchar(64) | NO |  |  | ผลการอบรม / training_status | select |  | opt: training_status |
| positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | รหัสตำแหน่ง / positionCode | labelTextL |  |  |
| positionName | String | varchar(64) | NO |  |  | ชื่อตำแหน่ง / positionName | labelTextL |  |  |
| oa_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| oa_positionCode | String | varchar(64) | NO |  |  | ตำแหน่ง / oa_position | text |  |  |
| oa_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| hr_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_positionCode | String | varchar(64) | NO |  |  | ตำแหน่ง / hr_position | text |  |  |
| hr_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | รหัสพนักงาน / employeeCode | labelTextL |  |  |
| employeeName | String | varchar(64) | NO |  |  | ชื่อพนักงาน / employeeName | labelTextL |  |  |
| oa_supervisorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| oa_supervisorCode | String | varchar(64) | NO |  |  | ผู้อนุมัติ / oa_supervisor | text |  |  |
| oa_supervisorName | String | varchar(64) | NO |  |  |  |  |  |  |
| hr_officerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_officerCode | String | varchar(64) | NO |  |  | ผู้อนุมัติ / hr_officer | text |  |  |
| hr_officerName | String | varchar(64) | NO |  |  |  |  |  |  |
| courseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| courseCode | String | varchar(64) | NO |  |  | ชื่อหลักสูตร / course | text |  |  |
| courseName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE courseregistcourseregist_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Courseregist
  standard
    states
    task-list
  business-document name=Courseregist type=Courseregist version=1
    states
    validation enable=true end-date=unbound start-date=06/02/2014 suspend=false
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
      init-attribute-member businessdocument-from=Opencourse data-type=red.inf.courseregist.courseregist.CourseregistModel documenttype-from=Opencourse item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=courseCode data-to=courseCode data-type=java.lang.String isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`Update_Courseregist_trainingstatus_N`, `Update_Courseregist_trainingstatus_N_2`, `Update_Courseregist_trainingstatus_Y`, `Update_Courseregist_trainingstatus_Y_2`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

