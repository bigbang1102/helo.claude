# Employeetype — Employeetype / ประเภทพนักงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | EmployeetypeFacade |
| โมดูล | HR |
| ตารางหลัก | `employeetypeemployeetype` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `employeetypeemployeetype` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  |  |  |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  |  |  |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ประเภทพนักงาน / Employeetype | labelTextL | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(50), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE employeetypeemployeetype_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Employeetype
  standard
    states
    task-list
  business-document name=Employeetype type=Employeetype version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.employeetype.employeetype.EmployeetypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_EMPLOYEETYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_EMPLOYEETYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/employeetype/form/employeetype/employeetype/employeetypeemployeetype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.DESCRIPTION FROM  employeetypeemployeetype A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/employeetype/form/employeetype/employeetype/employeetypeemployeetype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/employeetype/form/employeetype/employeetype/employeetypeemployeetype_L.jrxml`

### `WEB-INF/jsp/employeetype/report/employeetype/employeetype/employeetypeemployeetype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/employeetype/form/employeetype/employeetype/employeetypeemployeetype_L.jrxml`

### `WEB-INF/jsp/employeetype/report/employeetype/employeetype/employeetypeemployeetype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/employeetype/form/employeetype/employeetype/employeetypeemployeetype_L.jrxml`

