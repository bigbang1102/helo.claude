# Posdiscounttype — Posdiscounttype / Posdiscounttype

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PosdiscounttypeFacade |
| โมดูล | GOLD |
| ตารางหลัก | `posdiscounttypeposdiscounttype` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `posdiscounttypeposdiscounttype` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสประเภทส่วนลด / name | labelTextLH | Y | opt: code |
| name | String | varchar(250) | YES |  |  | ชื่อประเภทส่วนลด / name | labelTextL | Y |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | text | NO |  |  | คำอธิบาย / bank | textarea |  |  |
| discountrate | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (%) / discountamount | textNumber2p |  |  |
| discountamount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (บาท) / isactive | textNumber2p |  |  |
| isactive | String | varchar(20) | NO |  |  | การใช้งาน / startdate | select |  | opt: isactive |
| startdate | Date | date | NO |  |  | เริ่มใช้ตั้งแต่วันที่ / enddate | textDate |  |  |
| enddate | Date | date | NO |  |  | ใช้จนถึงวันที่ / amount_from | textDate |  |  |
| amount_from | Double | decimal(21,5) | NO | 0.00000 |  | ใช้กับจำนวนเงินตั้งแต่ / amount_to | textNumber2p |  |  |
| amount_to | Double | decimal(21,5) | NO | 0.00000 |  | ใช้กับจำนวนเงินถึง / member_only | textNumber2p |  |  |
| member_only | String | varchar(20) | NO |  |  | เฉพาะสมาชิกเท่านั้น / member_only | select |  | opt: member_only |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(250) | NO |  |  | ธนาคาร / materialgroup | text |  |  |
| bankName | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(250) | NO |  |  | กลุ่มสินค้า / discountrate | text |  |  |
| materialgroupName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE posdiscounttypeposdiscounttype_UIL(CODE
)

### PosdiscounttypeItem — `posdiscounttypeposdiscounttypeposdiscounttypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | text | NO |  |  | คำอธิบาย / bank | textarea |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(250) | NO |  |  | กลุ่มสินค้า / discountrate | text |  |  |
| materialgroupName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDISCOUNTTYPEID` decimal(10,0)

index: UNIQUE POSDISCOUNTTYPE_UIL(POSDISCOUNTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDISCOUNTTYPEID
,DETAILORDERNO
)

### MemberTypeItem — `posdiscounttypeposdiscounttypemembertypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | text | NO |  |  | คำอธิบาย / bank | textarea |  |  |
| membertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| membertypeCode | String | varchar(250) | NO |  |  | ประเภทบัตรสมาชิก / membertype | labelText |  |  |
| membertypeName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDISCOUNTTYPEID` decimal(10,0)

index: UNIQUE POSDISCOUNTTYPE_UIL(POSDISCOUNTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDISCOUNTTYPEID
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
business-documents type=Posdiscounttype
  standard
    states
    task-list
  business-document name=Posdiscounttype type=Posdiscounttype version=1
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
      init-attribute-member data-type=red.inf.posdiscounttype.posdiscounttype.PosdiscounttypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SALE_INITIAL_POSDISCOUNTTYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SALE_INITIAL_POSDISCOUNTTYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

