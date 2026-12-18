# Creditcard — CreditCard / Creditcard Type

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CreditcardFacade |
| โมดูล | FI |
| ตารางหลัก | `creditcardcreditcard` (UAT ~4 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `creditcardcreditcard` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสประเภทบัตร / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อประเภทบัตร / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / description | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE creditcardcreditcard_UIL(CODE
)

### CreditcardItem — `creditcardcreditcardcreditcarditem` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cardtype | String | varchar(64) | NO |  |  | ประเภทบัตร / cardtype | labelText |  |  |
| cardname | String | varchar(64) | NO |  |  | ชื่อบัตร / cardname | labelText |  |  |
| ordernumber | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ / ordernumber | eba_labelNumberR |  |  |
| cardfee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / cardfee | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CREDITCARDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CREDITCARD_UIL(CREDITCARDID
,DETAILORDERNO
) · UNIQUE PRIMARY(CREDITCARDID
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
business-documents type=Creditcard
  standard
    states
    task-list
  business-document name=Creditcard type=Creditcard version=1
    states
    validation enable=true end-date=unbound start-date=01/08/2016 suspend=false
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
      init-attribute-member data-type=red.inf.creditcard.creditcard.CreditcardModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_CREDITCARD
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_CREDITCARD`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

