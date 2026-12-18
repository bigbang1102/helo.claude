# Masterconfiglimitadjust — Config Limit Adjust / ตั้งค่ายอดเงินปรับปรุง

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MasterconfiglimitadjustFacade |
| โมดูล | FI |
| ตารางหลัก | `masterconfiglimitadjustmasterconfiglimitadjust` (UAT ~5 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `masterconfiglimitadjustmasterconfiglimitadjust` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส config / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อการconfig / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | YES |  |  | รายละเอียด / description | textarea |  |  |
| documenttype | String | varchar(64) | NO |  |  | ชนิดเอกสาร / documenttype | labelTextL | Y | opt: documenttype |
| limit_positive_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มได้ไม่เกิน / limit_positive_amount | labelNumber2pR |  |  |
| limit_negative_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดได้ไม่เกิน / limit_negative_amount | labelNumber2pR |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE masterconfiglimitadjustmasterconfiglimitadjust_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Masterconfiglimitadjust
  standard
    states
    task-list
  business-document name=Masterconfiglimitadjust type=Masterconfiglimitadjust version=1
    states
    validation enable=true end-date=unbound start-date=12/04/2022 suspend=false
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
      init-attribute-member data-type=red.inf.masterconfiglimitadjust.masterconfiglimitadjust.MasterconfiglimitadjustModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_MASTERCONFIGLIMITADJUST
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MASTERCONFIGLIMITADJUST`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

