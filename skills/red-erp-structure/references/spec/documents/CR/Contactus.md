# Contactus — Contact Us / Contact Us

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ContactusFacade |
| โมดูล | CR |
| ตารางหลัก | `contactuscontactus` (UAT ~4 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `contactuscontactus` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสข้อมูลช่องทางติดต่อเรา / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อข้อมูลช่องทางติดต่อเรา / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | YES |  |  | รายละเอียด / description | textarea |  |  |
| workingday | String | text | NO |  |  | วัน เวลาเปิดปิด / workingday | textarea |  |  |
| workingday_en | String | text | NO |  |  | วัน เวลาเปิดปิด (EN) / workingday_en | textarea |  |  |
| email | String | varchar(64) | NO |  |  | อีเมล / email | text |  |  |
| tel | String | varchar(64) | YES |  |  | เบอร์โทร / tel | text |  |  |
| line | String | varchar(64) | NO |  |  | Line / line | text |  |  |
| facebook | String | varchar(64) | NO |  |  | Facebook / facebook | text |  |  |
| website | String | varchar(64) | NO |  |  | Website / website | text |  |  |
| other1 | String | varchar(64) | NO |  |  | ช่องทางติดต่ออื่น1 / other1 | text |  |  |
| other2 | String | varchar(64) | NO |  |  | ช่องทางติดต่ออื่น2 / other2 | text |  |  |
| other3 | String | varchar(64) | NO |  |  | ช่องทางติดต่ออื่น3 / other3 | text |  |  |
| other4 | String | varchar(64) | NO |  |  | ช่องทางติดต่ออื่น4 / other4 | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE contactuscontactus_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Contactus
  standard
    states
    task-list
  business-document name=Contactus type=Contactus version=1
    states
    validation enable=true end-date=unbound start-date=27/01/2025 suspend=false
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
      init-attribute-member data-type=red.inf.contactus.contactus.ContactusModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_CONTACTUS
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_CONTACTUS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

