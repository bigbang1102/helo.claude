# Project — โปรเจค / โปรเจค

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ProjectFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `projectproject` (UAT ~4 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `projectproject` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสโปรเจค / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อโปรเจค / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| budgeted_man_hour | Double | decimal(21,5) | NO | 0.00000 |  | Budget man hour / budgeted_man_hour | textNumber2p |  |  |
| start_date | Date | date | NO |  |  | วันที่เริ่มต้น / start_date | labelDate |  |  |
| finish_date | Date | date | NO |  |  | วันที่สิ้นสุด / finish_date | labelDate |  |  |
| project_status | String | varchar(64) | NO |  |  | สถานะโปรเจค / project_status | select |  | opt: project_status |
| development_type | String | varchar(64) | NO |  |  | ประเภทการ Develop / development_type | labelTextL |  | opt: development_type |
| percent_progress | Double | decimal(21,5) | NO | 0.00000 |  | Percent progress / percent_progress | labelNumber2pR | Y |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| task_typeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| task_typeCode | String | varchar(64) | NO |  |  | รหัสประเภทงาน / task_typeCode | labelTextL |  |  |
| task_typeName | String | varchar(64) | NO |  |  | ชื่อประเภทงาน / task_typeName | labelTextL |  |  |
| project_typeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| project_typeCode | String | varchar(64) | NO |  |  | รหัสประเภทโปรเจค / project_typeCode | labelTextL | Y |  |
| project_typeName | String | varchar(64) | NO |  |  | ชื่อประเภทโปรเจค / project_typeName | labelTextL | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสชื่อลูกค้า / customerCode | labelTextL | Y |  |
| customerName | String | varchar(64) | NO |  |  | ชื่อชื่อลูกค้า / customerName | labelTextL | Y |  |
| test_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| test_personCode | String | varchar(64) | NO |  |  | ผู้ทดสอบ (ถ้ามี) / test_person | text |  |  |
| test_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| responsible_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| responsible_personCode | String | varchar(64) | NO |  |  | รหัสผู้รับผิดชอบ / responsible_personCode | labelTextL |  |  |
| responsible_personName | String | varchar(64) | NO |  |  | ชื่อผู้รับผิดชอบ / responsible_personName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MAIN_RESPONSIBLE_PERSONID` decimal(10,0), `MAIN_RESPONSIBLE_PERSONCODE` varchar(64), `MAIN_RESPONSIBLE_PERSONNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE projectproject_UIL(CODE
)

### EmployeeItem — `projectprojectemployeeitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(50) | NO |  |  | พนักงาน / employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROJECTID` decimal(10,0)

index: UNIQUE PRIMARY(PROJECTID
,DETAILORDERNO
) · UNIQUE PROJECT_UIL(PROJECTID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Project
  standard
    states
    task-list
  business-document name=Project type=Project version=1
    states
    validation enable=true end-date=unbound start-date=24/04/2019 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.project.project.ProjectModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PM_INITIAL_PROJECT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_PM_INITIAL_PROJECT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

