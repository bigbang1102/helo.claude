# Kitchen — Kitchen / Kitchen

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | KitchenFacade |
| โมดูล | CR |
| ตารางหลัก | `kitchenkitchen` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `kitchenkitchen` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสครัว / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อครัว / name | labelTextL | Y |  |
| usagestatus | String | varchar(250) | NO |  |  | สถานะการใช้งาน / chef | select |  | opt: usagestatus |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | textarea |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| chefID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| chefCode | String | varchar(250) | NO |  |  | หัวหน้า / warehouse | text |  |  |
| chefName | String | varchar(250) | NO |  |  |  |  |  |  |
| warehouseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| warehouseCode | String | varchar(250) | NO |  |  | เบิกของจาก / remark | text |  |  |
| warehouseName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `PRINTCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `TXTYPE` varchar(250), `REMOVESTATUS` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE kitchenkitchen_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Kitchen
  standard
    states
    task-list
  business-document name=Kitchen type=Kitchen version=1
    states
    validation enable=true end-date=unbound start-date=03/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.kitchen.kitchen.KitchenModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SALE_INITIAL_KITCHEN
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SALE_INITIAL_KITCHEN`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

