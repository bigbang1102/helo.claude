# Matgroupasasset — AS- กลุ่มวัสดุของกลุ่มสินทรัพย์ (MatGroupAsAsset) / กลุ่มสินค้าที่เป็นสินทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MatgroupasassetFacade |
| โมดูล | AS |
| ตารางหลัก | `matgroupasassetmatgroupasasset` (UAT ~21 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `matgroupasassetmatgroupasasset` (UAT ~21 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส MatgroupAsset / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | MatgroupAsset / name | labelTextL | Y |  |
| useful_life | Double | decimal(10,0) | NO | 0 |  | อายุสินทรัพย์ / useful_life | textNumber2p | Y |  |
| scrap_value | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าซาก / scrap_value | textNumber2p | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialgroupCode | String | varchar(64) | NO |  |  | รหัสกลุ่มสินค้า / materialgroupCode | labelTextL | Y |  |
| materialgroupName | String | varchar(64) | NO |  |  | ชื่อกลุ่มสินค้า / materialgroupName | labelTextL | Y |  |
| assetsclassID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| assetsclassCode | String | varchar(64) | NO |  |  | รหัสกลุ่มสินทรัพย์ / assetsclassCode | labelTextL | Y |  |
| assetsclassName | String | varchar(64) | NO |  |  | ชื่อกลุ่มสินทรัพย์ / assetsclassName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `USAGESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE matgroupasassetmatgroupasasset_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Matgroupasasset
  standard
    states
    task-list
  business-document name=Matgroupasasset type=Matgroupasasset version=1
    states
    validation enable=true end-date=unbound start-date=13/08/2015 suspend=false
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
      init-attribute-member data-type=red.inf.matgroupasasset.matgroupasasset.MatgroupasassetModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AS_INITIAL_MATGROUPASASSETS
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AS_INITIAL_MATGROUPASASSETS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

