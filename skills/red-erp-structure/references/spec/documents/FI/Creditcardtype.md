# Creditcardtype — Creditcardtype / ประเภทบัตรเครดิต

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CreditcardtypeFacade |
| โมดูล | FI |
| ตารางหลัก | `creditcardtypecreditcardtype` (UAT ~34 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `creditcardtypecreditcardtype` (UAT ~34 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสชนิดบัรตเครดิต / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อชนิดบัรตเครดิต / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / paymentcard | labelTextL |  | opt: usagestatus |
| creditcardtypecharge | Double | decimal(10,0) | NO |  |  | % ค่าธรรมเนียม / description | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| bankissueID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankissueCode | String | varchar(64) | NO |  |  | รหัสธนาคารผู้ออกบัตร / bankissueCode | labelTextL |  |  |
| bankissueName | String | varchar(64) | NO |  |  | ชื่อธนาคารผู้ออกบัตร / bankissueName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentcardCode | String | varchar(64) | NO |  |  | รหัสประเภทบัตรเครดิต / paymentcardCode | labelTextL |  |  |
| paymentcardName | String | varchar(64) | NO |  |  | ชื่อประเภทบัตรเครดิต / paymentcardName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE creditcardtypecreditcardtype_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Creditcardtype
  standard
    states
    task-list
  business-document name=Creditcardtype type=Creditcardtype version=1
    states
    validation enable=true end-date=unbound start-date=18/10/2023 suspend=false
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
      init-attribute-member data-type=red.inf.creditcardtype.creditcardtype.CreditcardtypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_CREDITCARDTYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_CREDITCARDTYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

