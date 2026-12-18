# Customershipping — สถานที่ส่งของ(ลูกค้า) / สถานที่ส่งของ(ลูกค้า)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CustomershippingFacade |
| โมดูล | CR |
| ตารางหลัก | `customershippingcustomershipping` (UAT ~4 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `customershippingcustomershipping` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสสถานที่ส่งสินค้า / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อสถานที่ส่งสินค้า / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| address | String | varchar(64) | NO |  |  | ที่อยู่ / address | text | Y |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text | Y |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text | Y |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel | text |  |  |
| fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / fax | text |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SHIPPINGPOINT_CITY` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `STANDARD_CATALOG` char(1)

index: UNIQUE PRIMARY(id
) · UNIQUE customershippingcustomershipping_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Customershipping
  standard
    states
    task-list
  business-document name=Customershipping type=Customershipping version=1
    states
    validation enable=true end-date=unbound start-date=26/07/2017 suspend=false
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
      init-attribute-member data-type=red.inf.customershipping.customershipping.CustomershippingModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_CUSTOMERSHIPPING
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SD_INITIAL_CUSTOMERSHIPPING`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

