# Specialcondition — SpecialCondition / เงื่อนไขราคาและส่วนลด

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SpecialconditionFacade |
| โมดูล | SD |
| ตารางหลัก | `specialconditionspecialcondition` (UAT ~6 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `specialconditionspecialcondition` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส Special Condition / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | รายการ Special Condition / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL | Y | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| membertype_check | Boolean | char(1) | NO | N |  | ตรวจสอบประเภทสมาชิก / membertype_check | boolean |  |  |
| member_check | Boolean | char(1) | NO | N |  | ตรวจสอบบัตรสมาชิก / member_check | boolean |  |  |
| paymentcard_check | Boolean | char(1) | NO | N |  | ใช้ร่วมกับบัตรเครดิต / paymentcard_check | boolean |  |  |
| voucher_check | Boolean | char(1) | NO | N |  | ใช้ร่วมกับบัตรกำนัล / voucher_check | boolean |  |  |
| rebate_check | Boolean | char(1) | NO | N |  | ใช้ร่วมกับคะแนนสะสม / rebate_check | boolean |  |  |
| voucher_validate | Boolean | char(1) | NO | N |  | ตรวจสอบเลขที่บัตรกำนัล / voucher_validate | boolean |  |  |
| voucher_max_qty | Integer | decimal(10,0) | NO | 0 |  | จำนวนบัตรกำนัลที่ใช้ได้สูงสุด / voucher_max_qty | textNumber |  |  |
| voucher_max_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าบัตรกำนัลสูงสุดที่ใช้ได้ / voucher_max_amount | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `SETTLE_METHOD` varchar(64), `VATTYPE_EXPENSE` varchar(64), `SHARE_EXPENSE` char(1), `RATIO_EXPENSE` decimal(21,5), `VOUCHER_RECEIVEMETHODNAME` varchar(64), `VOUCHER_RECEIVEMETHODCODE` varchar(64), `VOUCHER_RECEIVEMETHODID` decimal(10,0)

index: UNIQUE PRIMARY(id
) · UNIQUE specialconditionspecialcondition_UIL(CODE
)

### MembertypeItem — `specialconditionspecialconditionmembertypeitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| membertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| membertypeCode | String | varchar(64) | NO |  |  | ประเภทสมาชิก / membertype | labelText |  |  |
| membertypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SPECIALCONDITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SPECIALCONDITIONID
,DETAILORDERNO
) · UNIQUE SPECIALCONDITION_UIL(SPECIALCONDITIONID
,DETAILORDERNO
)

### MemberItem — `specialconditionspecialconditionmemberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| memberCode | String | varchar(64) | NO |  |  | ประเภทสมาชิก / member | labelText |  |  |
| memberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SPECIALCONDITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SPECIALCONDITIONID
,DETAILORDERNO
) · UNIQUE SPECIALCONDITION_UIL(SPECIALCONDITIONID
,DETAILORDERNO
)

### PaymentcardItem — `specialconditionspecialconditionpaymentcarditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentcardCode | String | varchar(64) | NO |  |  | บัตรเครดิต / paymentcard | labelText |  |  |
| paymentcardName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SPECIALCONDITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SPECIALCONDITIONID
,DETAILORDERNO
) · UNIQUE SPECIALCONDITION_UIL(SPECIALCONDITIONID
,DETAILORDERNO
)

### RebateItem — `specialconditionspecialconditionrebateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| rebate_point_use | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนที่ได้รับ / rebate_point_use | eba_labelNumber2pR |  |  |
| rebate_point_gain | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนที่ใช้ / rebate_point_gain | eba_labelNumber2pR |  |  |
| rebate_other | String | varchar(64) | NO |  |  | อื่นๆ / rebate_other | labelText |  |  |
| rebate_membertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rebate_membertypeCode | String | varchar(64) | NO |  |  | ประเภทบัตรสมาชิก / rebate_membertype | labelText |  |  |
| rebate_membertypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| rebate_paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rebate_paymentcardCode | String | varchar(64) | NO |  |  | บัตรเครดิต / rebate_paymentcard | labelText |  |  |
| rebate_paymentcardName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SPECIALCONDITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SPECIALCONDITIONID
,DETAILORDERNO
) · UNIQUE SPECIALCONDITION_UIL(SPECIALCONDITIONID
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
business-documents type=Specialcondition
  standard
    states
    task-list
  business-document name=Specialcondition type=Specialcondition version=1
    states
    validation enable=true end-date=unbound start-date=26/04/2016 suspend=false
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
      init-attribute-member data-type=red.inf.specialcondition.specialcondition.SpecialconditionModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_SPECIALCONDITION
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_SPECIALCONDITION`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

