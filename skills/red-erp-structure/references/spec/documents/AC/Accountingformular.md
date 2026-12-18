# Accountingformular — สูตรการลงบัญชี / สูตรบัญชี

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | AccountingformularFacade |
| โมดูล | AC |
| ตารางหลัก | `accountingformularaccountingformular` (UAT ~12 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `accountingformularaccountingformular` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(150) | NO |  |  | ชื่อ / name | labelTextL |  |  |
| module | String | varchar(20) | YES |  |  | ชนิดเอกสาร / module | labelTextL | Y | opt: module |
| product2gl | String | varchar(20) | NO |  |  | ลงบัญชีตามสินค้าหรือไม่ / product2gl | labelTextL |  | opt: product2gl |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessentityCode | String | varchar(250) | NO |  |  | รหัสนิติบุคคล / businessentityCode | labelTextL | Y |  |
| businessentityName | String | varchar(250) | NO |  |  | ชื่อนิติบุคคล / businessentityName | labelTextL | Y |  |
| journalID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| journalCode | String | varchar(250) | NO |  |  | สมุดบัญชี / journal | text |  |  |
| journalName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(ID
) · UNIQUE accountingformularaccountingformular_UIL(CODE
)

### FormularItem — `accountingformularaccountingformularformularitem` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(100) | NO |  |  | เดบิต / dr | select |  | opt: dr |
| cr | String | varchar(100) | NO |  |  | เครดิต / cr | select |  | opt: cr |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(250) | NO |  |  | รหัสบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ACCOUNTINGFORMULARID` decimal(10,0)

index: UNIQUE ACCOUNTINGFORMULAR_UIL(ACCOUNTINGFORMULARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ACCOUNTINGFORMULARID
,DETAILORDERNO
)

### ProductFormularItem — `accountingformularaccountingformularproductformularitem` (UAT ~30 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(100) | NO |  |  | เดบิต / dr | select |  | opt: dr |
| cr | String | varchar(100) | NO |  |  | เครดิต / cr | select |  | opt: cr |
| account_source | String | varchar(20) | NO |  |  | ลงบัญชีตาม / account_source | select |  | opt: account_source |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(250) | NO |  |  | รหัสบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ACCOUNTINGFORMULARID` decimal(10,0)

index: UNIQUE ACCOUNTINGFORMULAR_UIL(ACCOUNTINGFORMULARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ACCOUNTINGFORMULARID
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
business-documents type=Accountingformular
  standard
    states
    task-list
  business-document name=Accountingformular type=Accountingformular version=1
    states
    validation enable=true end-date=unbound start-date=23/07/2026 suspend=false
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
```

