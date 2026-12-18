# Configfeedprice — ConfigFeedPrice / ConfigFeedPrice

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ConfigfeedpriceFacade |
| โมดูล | GOLD |
| ตารางหลัก | `configfeedpriceconfigfeedprice` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `configfeedpriceconfigfeedprice` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสราคาตั้งต้นสินค้า / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อราคาตั้งต้นสินค้า / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| productID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| productCode | String | varchar(64) | NO |  |  | รหัสสินค้า / productCode | labelTextL |  |  |
| productName | String | varchar(64) | NO |  |  | ชื่อสินค้า / productName | labelTextL |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทของสินค้า / materialtypeCode | labelTextL |  |  |
| materialtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทของสินค้า / materialtypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE configfeedpriceconfigfeedprice_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Configfeedprice
  standard
    states
    task-list
  business-document name=Configfeedprice type=Configfeedprice version=1
    states
    validation enable=true end-date=unbound start-date=14/09/2021 suspend=false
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
      init-attribute-member data-type=red.inf.configfeedprice.configfeedprice.ConfigfeedpriceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_CONFIGFEEDPRICE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_CONFIGFEEDPRICE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

