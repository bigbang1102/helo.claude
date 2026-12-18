# Serialprofile — serialprofile / ประเภทหมายเลขประจำสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SerialprofileFacade |
| โมดูล | CR |
| ตารางหลัก | `serialprofileserialprofile` (UAT ~4 แถว) |
| รุ่นย่อย (businessdocumentextend) | SPF,Serialprofile |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `serialprofileserialprofile` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL | Y |  |
| range_min | Integer | decimal(10,0) | YES | 0 |  | ค่าช่วงที่น้อยที่สุด / range_min | labelNumberR | Y |  |
| range_max | Integer | decimal(10,0) | YES | 0 |  | ค่าช่วงที่มากที่สุด / range_max | textNumber | Y |  |
| manufacturer | String | varchar(64) | YES |  |  | ผู้ผลิต / manufacturer | text | Y |  |
| serialprofiletype | String | varchar(64) | NO |  |  | ประเภทserialprofile / serialprofiletype | select |  | opt: serialprofiletype |
| do_expire | String | varchar(64) | NO |  |  | สินค้ามีวันหมดอายุ / do_expire | select | Y | opt: do_expire |
| do_purchasewarranty | String | varchar(64) | YES |  |  | warrantyจากผู้ขาย / do_purchasewarranty | select |  | opt: do_purchasewarranty |
| purchasewarranty_type | String | varchar(64) | NO |  |  | ประเภทwarrantyจากผู้ขาย / purchasewarranty_type | text | Y |  |
| do_salewarranty | String | varchar(64) | YES |  |  | warrantyให้ผู้ซื้อ / do_salewarranty | select |  | opt: do_salewarranty |
| salewarranty_type | String | varchar(64) | NO |  |  | ประเภทwarrantyให้ผู้ซื้อ / salewarranty_type | text |  |  |
| purchaseinherit_passon | String | varchar(64) | NO |  |  | purchaseinherit_passonwarranty / purchaseinherit_passon | text |  |  |
| saleinherit_passon | String | varchar(64) | NO |  |  | saleinherit_passonwarranty / saleinherit_passon | text |  |  |
| serialprofile_conf | String | varchar(64) | NO |  |  | ตั้งค่าserialprofile / serialprofile_conf | radio |  | opt: serialprofile_conf |
| do_equiptment | String | varchar(64) | NO |  |  | สร้างEquiptment / do_equiptment | select |  | opt: do_equiptment |
| equiptmenttype | String | varchar(64) | NO |  |  | ประเภทEquiptment / equiptmenttype | select |  | opt: equiptmenttype |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text | Y |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  | Y |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขาย / businesspartner | text | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SERIALPROFILEID` decimal(10,0), `SERIALPROFILECODE` varchar(64), `SERIALPROFILENAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE serialprofileserialprofile_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Serialprofile
  standard
    states
    task-list
  business-document name=Serialprofile type=Serialprofile version=1
    states
    validation enable=true end-date=unbound start-date=14/07/2017 suspend=false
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
  business-document name=SPF type=SPF version=1
    states
    validation enable=true end-date=unbound start-date=14/07/2017 suspend=false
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
      init-attribute-member data-type=red.inf.serialprofile.serialprofile.SerialprofileModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_SERIALPROFILE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_SERIALPROFILE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

