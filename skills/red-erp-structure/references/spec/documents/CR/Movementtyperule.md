# Movementtyperule — C-MovementTypeRule / หลักเกณฑ์ประเภทรายการ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MovementtyperuleFacade |
| โมดูล | CR |
| ตารางหลัก | `movementtyperulemovementtyperule` (UAT ~206 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `movementtyperulemovementtyperule` (UAT ~206 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสข้อบังคับ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อรูปแบบการบันทึกบัญชี / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| txtypefrom | String | varchar(20) | NO |  | MUL | จากประเภทเอกสาร / txtypefrom | text |  |  |
| txtypeto | String | varchar(20) | NO |  | MUL | ไปยังประเภทเอกสาร / txtypeto | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE movementtyperulemovementtyperule_UIL(CODE
) · movementtyperulemovementtyperule_txtypefrom(TXTYPEFROM
) · movementtyperulemovementtyperule_txtypeto(TXTYPETO
) · movementtyperulemovementtyperule_txtypeto_from(TXTYPEFROM
,TXTYPETO
)

### MovementTypeRuleItem — `movementtyperulemovementtyperulemovementtyperuleitem` (UAT ~1033 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| collection_typefrom | String | varchar(64) | NO |  |  | จากประเภทการเรียกเก็บเงิน / collection_typefrom | select |  | opt: collection_typefrom |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| movementtypefromID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypefromCode | String | varchar(64) | NO |  |  | จากประเภทรายการ / movementtypefrom | labelText |  |  |
| movementtypefromName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypetoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypetoCode | String | varchar(64) | NO |  |  | ไปยังประเภทรายการ / movementtypeto | labelText |  |  |
| movementtypetoName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPERULEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPERULE_UIL(MOVEMENTTYPERULEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPERULEID
,DETAILORDERNO
)

### DocumentCategoryItem — `movementtyperulemovementtyperuledocumentcategoryitem` (UAT ~552 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| collection_typefrom | String | varchar(64) | NO |  |  | จากประเภทการเรียกเก็บเงิน / collection_typefrom | select |  | opt: collection_typefrom |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| documentcategoryfromID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| documentcategoryfromCode | String | varchar(64) | NO |  |  | จากประเภทงานเอกสาร / documentcategoryfrom | labelText |  |  |
| documentcategoryfromName | String | varchar(64) | NO |  |  |  |  |  |  |
| documentcategorytoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| documentcategorytoCode | String | varchar(64) | NO |  |  | ไปยังประเภทงานเอกสาร / documentcategoryto | labelText |  |  |
| documentcategorytoName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPERULEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPERULE_UIL(MOVEMENTTYPERULEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPERULEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Movementtyperule
  standard
    states
    task-list
  business-document name=Movementtyperule type=Movementtyperule version=1
    states
    validation enable=true end-date=unbound start-date=24/12/2015 suspend=false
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
      init-attribute-member data-type=red.inf.movementtyperule.movementtyperule.MovementtyperuleModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_MOVEMENTTYPERULE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MOVEMENTTYPERULE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

