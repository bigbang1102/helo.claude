# Characteristicclass — characteristicclass / กลุ่มคุณสมบัติ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CharacteristicclassFacade |
| โมดูล | CR |
| ตารางหลัก | `characteristicclasscharacteristicclass` (UAT ~30 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `characteristicclasscharacteristicclass` (UAT ~30 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสกลุ่มสินค้า / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อกลุ่มสินค้า / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| mat_key | String | char(1) | NO | N |  | gen key สินค้า / mat_key | radio |  | opt: mat_key |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE characteristicclasscharacteristicclass_UIL(CODE
)

### PropertyItem — `characteristicclasscharacteristicclasspropertyitem` (UAT ~103 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| propertytype | String | varchar(64) | NO |  |  | ประเภทรายการคุณสมบัติ / propertytype | select |  | opt: propertytype |
| display_default | String | varchar(64) | NO |  |  | display_default / display_default | select |  | opt: display_default |
| propertyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| propertyCode | String | varchar(64) | NO |  |  | คุณสมบัติ / property | labelText |  |  |
| propertyName | String | varchar(64) | NO |  |  |  |  |  |  |
| propertygroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| propertygroupCode | String | varchar(64) | NO |  |  | กลุ่มรายการคุณสมบัติ / propertygroup | labelText |  |  |
| propertygroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CHARACTERISTICCLASSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CHARACTERISTICCLASS_UIL(CHARACTERISTICCLASSID
,DETAILORDERNO
) · UNIQUE PRIMARY(CHARACTERISTICCLASSID
,DETAILORDERNO
) · classcharacteristicclasspropertyitem_characteristicclassid_idx(CHARACTERISTICCLASSID
)

### PropertyDependencyItem — `characteristicclasscharacteristicclasspropertydependencyitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| value_list | String | varchar(64) | NO |  |  | ค่าคุณสมบัติต้น / value_list | labelText |  |  |
| dependency_value_list | String | varchar(64) | NO |  |  | ค่าคุณสมบัติตาม / dependency_value_list | labelText |  |  |
| propertyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| propertyCode | String | varchar(64) | NO |  |  | คุณสมบัติ / property | labelText |  |  |
| propertyName | String | varchar(64) | NO |  |  |  |  |  |  |
| dependency_propertyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| dependency_propertyCode | String | varchar(64) | NO |  |  | คุณสมบัติตาม / dependency_property | labelText |  |  |
| dependency_propertyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CHARACTERISTICCLASSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CHARACTERISTICCLASS_UIL(CHARACTERISTICCLASSID
,DETAILORDERNO
) · UNIQUE PRIMARY(CHARACTERISTICCLASSID
,DETAILORDERNO
)

### GenerateItem — `characteristicclasscharacteristicclassgenerateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| gentype | String | varchar(64) | NO |  |  | ชนิดการสร้าง / gentype | select |  | opt: gentype |
| orderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับ / orderno | eba_labelNumberR |  |  |
| prefix | String | varchar(64) | NO |  |  | คำนำหน้า / prefix | labelText |  |  |
| postfix | String | varchar(64) | NO |  |  | คำลงท้าย / postfix | labelText |  |  |
| propertyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| propertyCode | String | varchar(64) | NO |  |  | คุณสมบัติ / property | labelText |  |  |
| propertyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CHARACTERISTICCLASSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CHARACTERISTICCLASS_UIL(CHARACTERISTICCLASSID
,DETAILORDERNO
) · UNIQUE PRIMARY(CHARACTERISTICCLASSID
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
business-documents type=Characteristicclass
  standard
    states
    task-list
  business-document name=Characteristicclass type=Characteristicclass version=1
    states
    validation enable=true end-date=unbound start-date=07/10/2022 suspend=false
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
      init-attribute-member data-type=red.inf.characteristicclass.characteristicclass.CharacteristicclassModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_CHARACTERISTICCLASS
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_CHARACTERISTICCLASS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

