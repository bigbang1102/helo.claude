# Tablematerial — Tablematerial / Tablematerial

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | TablematerialFacade |
| โมดูล | CR |
| ตารางหลัก | `tablematerialtablematerial` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `tablematerialtablematerial` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสโต๊ะ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อโต๊ะ / name | labelTextL | Y |  |
| usagestatus | String | varchar(250) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | textarea |  |  |
| cover | Integer | varchar(64) | NO |  |  | จำนวนที่นั่ง / tablestatus | textNumber |  |  |
| tablestatus | String | varchar(64) | NO |  |  | สถานะโต๊ะ / row | select |  | opt: tablestatus |
| row | Integer | decimal(10,0) | NO | 0 |  | แถว / col | textNumber |  |  |
| col | Integer | decimal(10,0) | NO | 0 |  | คอลัมน์ / col | textNumber |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | รหัสสินค้า / material | text |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |
| zonetableID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| zonetableCode | String | varchar(250) | NO |  |  | โซน / cover | text |  |  |
| zonetableName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `REMOVESTATUS` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE tablematerialtablematerial_UIL(CODE
) · tablematerialtablematerial_indx1(MATERIALID
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Tablematerial
  standard
    states
    task-list
  business-document name=Tablematerial type=Tablematerial version=1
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
      init-attribute-member data-type=red.inf.tablematerial.tablematerial.TablematerialModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SALE_INITIAL_TABLEMATERIAL
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SALE_INITIAL_TABLEMATERIAL`, `SS_Update_Tablematerial_Status_InUse`, `SS_Update_Tablematerial_Status_Notuse`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

