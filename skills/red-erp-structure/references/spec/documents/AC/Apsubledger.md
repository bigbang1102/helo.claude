# Apsubledger — apsubledger / บัญชีคุมเจ้าหนี้รายตัว

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ApsubledgerFacade |
| โมดูล | AC |
| ตารางหลัก | `apsubledgerapsubledger` (UAT ~28 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `apsubledgerapsubledger` (UAT ~28 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / Apsubledger | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน | labelTextL |  | opt: usagestatus |
| valid_from_period | Integer | decimal(10,0) | NO | 0 |  | Period ที่เริ่มใช้ | textNumber |  |  |
| document_type | String | varchar(64) | NO |  |  | ประเภทเอกสาร | labelTextL | Y |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / Code | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / Name | labelTextL | Y |  |
| valid_from_fiscalyearsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| valid_from_fiscalyearsCode | String | varchar(64) | NO |  |  | ปีภาษี ที่เริ่มใช้ | text |  |  |
| valid_from_fiscalyearsName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE apsubledgerapsubledger_UIL(CODE
)

### glaccountItem — `apsubledgerapsubledgerglaccountitem` (UAT ~418 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| side | String | varchar(64) | NO |  |  | dr/cr | select | Y | opt: side |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialtypeCode | String | varchar(64) | NO |  |  | ประเภทสินค้า | labelText | Y |  |
| materialtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า | labelText | Y |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| previous_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| previous_movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการก่อนหน้า | labelText |  |  |
| previous_movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APSUBLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `SUBLEDGERTYPE` varchar(64), `MATERIAL_LIST` varchar(64)

index: UNIQUE APSUBLEDGER_UIL(APSUBLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(APSUBLEDGERID
,DETAILORDERNO
) · apsubledgerglaccountitem_idx(APSUBLEDGERID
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
business-documents type=Apsubledger
  standard
    states
    task-list
  business-document name=Apsubledger type=Apsubledger version=1
    states
    validation enable=true end-date=unbound start-date=02/02/2016 suspend=false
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
      init-attribute-member data-type=red.inf.apsubledger.apsubledger.ApsubledgerModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_APSUBLEDGER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AD_INITIAL_APSUBLEDGER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

