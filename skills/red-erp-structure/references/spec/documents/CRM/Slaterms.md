# Slaterms — SLATerms / SLATerms

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SlatermsFacade |
| โมดูล | CRM |
| ตารางหลัก | `slatermsslaterms` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | Slaterms,Slatopic,Slavalue |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `slatermsslaterms` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสหัวข้อ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อหัวข้อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| proceduregroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| proceduregroupCode | String | varchar(64) | NO |  |  | กลุ่มขั้นตอน / proceduregroup | text |  |  |
| proceduregroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE slatermsslaterms_UIL(CODE
)

### SLATopicItem — `slatermsslatermsslatopicitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| value | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลา(วัน) / value | eba_labelNumber2pR |  |  |
| slatopic1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| slatopic1Code | String | varchar(64) | NO |  |  | หัวข้อ1 / slatopic1 | labelText |  |  |
| slatopic1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| slavalue1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| slavalue1Code | String | varchar(64) | NO |  |  | ค่าข้อมูล1 / slavalue1 | labelText |  |  |
| slavalue1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| slatopic2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| slatopic2Code | String | varchar(64) | NO |  |  | หัวข้อ2 / slatopic2 | labelText |  |  |
| slatopic2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| slavalue2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| slavalue2Code | String | varchar(64) | NO |  |  | ค่าข้อมูล2 / slavalue2 | labelText |  |  |
| slavalue2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| slatopic3ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| slatopic3Code | String | varchar(64) | NO |  |  | หัวข้อ3 / slatopic3 | labelText |  |  |
| slatopic3Name | String | varchar(64) | NO |  |  |  |  |  |  |
| slavalue3ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| slavalue3Code | String | varchar(64) | NO |  |  | ค่าข้อมูล3 / slavalue3 | labelText |  |  |
| slavalue3Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SLATERMSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SLATERMSID
,DETAILORDERNO
) · UNIQUE SLATERMS_UIL(SLATERMSID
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
business-documents type=Slaterms
  standard
    states
    task-list
  business-document name=Slaterms type=Slaterms version=1
    states
    validation enable=true end-date=unbound start-date=28/02/2023 suspend=false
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
      init-attribute-member data-type=red.inf.slaterms.slaterms.SlatermsModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SUN_INITIAL_SLATERMS
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SUN_INITIAL_SLATERMS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

