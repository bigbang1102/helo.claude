# Businessplace — businessplace / สาขาที่จดทะเบียน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BusinessplaceFacade |
| โมดูล | CR |
| ตารางหลัก | `businessplacebusinessplace` (UAT ~7 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `businessplacebusinessplace` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสสาขา / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อสาขา / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| address | String | varchar(64) | NO |  |  | ที่อยู่ / address | text | Y |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel | text |  |  |
| fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / fax | text |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessplace_name | String | varchar(64) | NO |  |  | ชื่อสถานประกอบการ / businessplace_name | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษีเครื่องPOS / standard_catalog | radio |  | opt: is_vat |
| standard_catalog | Boolean | char(1) | NO | N |  | standard_catalog / standard_catalog | boolean |  |  |
| address_en | String | varchar(64) | NO |  |  | ที่อยู่ภาษาอังกฤษ / address_en | text |  |  |
| city_en | String | varchar(64) | NO |  |  | จังหวัดภาษาอังกฤษ / city_en | text |  |  |
| zipcode_en | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode_en | text |  |  |
| country_en | String | varchar(64) | NO |  |  | ประเทศภาษาอังกฤษ / country_en | text |  |  |
| tel_en | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel_en | text |  |  |
| fax_en | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / fax_en | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE businessplacebusinessplace_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Businessplace
  standard
    states
    task-list
  business-document name=Businessplace type=Businessplace version=1
    states
    validation enable=true end-date=unbound start-date=26/01/2016 suspend=false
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
      init-attribute-member data-type=red.inf.businessplace.businessplace.BusinessplaceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_BUSINESSPLACE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_BUSINESSPLACE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

