# Conditionmaster — conditionmaster / หลักเกณฑ์ราคาและเงื่อนไข

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ConditionmasterFacade |
| โมดูล | SD |
| ตารางหลัก | `conditionmasterconditionmaster` (UAT ~29 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `conditionmasterconditionmaster` (UAT ~29 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส Condition Master / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ Condition Master / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL | Y | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / materialtype_check | labelTextL |  |  |
| materialtype_check | Boolean | char(1) | NO | N |  | เช็คประเภทสินค้า / materialgroup_check | boolean |  |  |
| materialgroup_check | Boolean | char(1) | NO | N |  | เช็คกลุ่มสินค้า / materialview_check | boolean |  |  |
| materialview_check | Boolean | char(1) | NO | N |  | เช็คกลุ่มรายการสินค้า / material_check | boolean |  |  |
| material_check | Boolean | char(1) | NO | N |  | เช็คสินค้า / businesspartnerview_check | boolean |  |  |
| businesspartnerview_check | Boolean | char(1) | NO | N |  | เช็คกลุ่มชื่อคู่ค้า / customergroup_check | boolean |  |  |
| customergroup_check | Boolean | char(1) | NO | N |  | เช็คกลุ่มลูกค้า / businesspartner_check | boolean |  |  |
| businesspartner_check | Boolean | char(1) | NO | N |  | เช็คคู่ค้า / branch_check | boolean |  |  |
| branch_check | Boolean | char(1) | NO | N |  | เช็คสาขา / outlet_check | boolean |  |  |
| outlet_check | Boolean | char(1) | NO | N |  | เช็คจุดขาย / storagelocation_check | boolean |  |  |
| storagelocation_check | Boolean | char(1) | NO | N |  | เช็คคลังสินค้าปลายทาง / storagelocation_check | boolean |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE conditionmasterconditionmaster_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Conditionmaster
  standard
    states
    task-list
  business-document name=Conditionmaster type=Conditionmaster version=1
    states
    validation enable=true end-date=unbound start-date=26/10/2015 suspend=false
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
      init-attribute-member data-type=red.inf.conditionmaster.conditionmaster.ConditionmasterModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_CONDITIONMASTER
```

