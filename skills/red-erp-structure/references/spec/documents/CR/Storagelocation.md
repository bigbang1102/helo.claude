# Storagelocation — CR- (Storagelocation) / คลังสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | StoragelocationFacade |
| โมดูล | CR |
| ตารางหลัก | `storagelocationstoragelocation` (UAT ~10 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `storagelocationstoragelocation` (UAT ~10 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสสถานที่จัดเก็บ / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อสถานที่จัดเก็บ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  | MUL | สถานะการใช้งาน / description | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / branch | textarea |  |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่ / city | textarea |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / zipcode | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / country | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / tel | text |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / fax | text |  |  |
| fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / fax | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  | MUL | สาขาที่สังกัด / supervisor | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(250) | NO |  |  | ผู้รับผิดชอบ / address | text |  |  |
| employeeName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SUPERVISORID` decimal(10,0), `SUPERVISORCODE` varchar(50), `SUPERVISORNAME` varchar(64), `modifiedtimestamp` timestamp, `is_online` char(1), `O2O` varchar(64), `IS_NEGATIVE` varchar(64)

index: UNIQUE PRIMARY(id
) · storagelocation_branchcode(BRANCHCODE
) · storagelocation_branchid(BRANCHID
) · storagelocation_removestatus(REMOVESTATUS
) · storagelocation_usagestatus(USAGESTATUS
) · UNIQUE storagelocationstoragelocation_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Storagelocation
  standard
    states
    task-list
  business-document name=Storagelocation type=Storagelocation version=1
    states
    validation enable=true end-date=unbound start-date=21/08/2015 suspend=false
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
      init-attribute-member data-type=red.inf.storagelocation.storagelocation.StoragelocationModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_STORAGELOCATION
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_STORAGELOCATION`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

