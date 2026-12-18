# Receivemethod — FI-Receivemethod / วิธีรับเงิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ReceivemethodFacade |
| โมดูล | FI |
| ตารางหลัก | `receivemethodreceivemethod` (UAT ~34 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `receivemethodreceivemethod` (UAT ~34 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | วิธีการชำระเงิน / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อวิธีการชำระเงิน / name | labelTextL | Y |  |
| initials | String | varchar(64) | YES |  |  | ชื่อย่อ(POS ไม่เกิน 12 ตัวอักษร) / initials | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| show_in_statement | String | varchar(64) | NO |  |  | แสดงใน Bank STMT / show_in_statement | select |  | opt: show_in_statement |
| is_check | String | varchar(64) | NO |  |  | รับเป็นเช็ค / is_check | select |  | opt: is_check |
| is_transfer | String | varchar(64) | NO |  |  | รับด้วยเงินโอน / is_transfer | select |  | opt: is_transfer |
| is_creditcard | String | char(1) | NO |  |  | รับเป็นบัตรเครดิต / is_creditcard | select |  | opt: is_creditcard |
| is_cash | String | char(1) | NO |  |  | รับเงินเงินสด / is_cash | select |  | opt: is_cash |
| is_voucher | String | char(1) | NO |  |  | รับเป็นบัตรกำนัล / is_voucher | select |  | opt: is_voucher |
| is_gl | String | char(1) | NO |  |  | รับด้วยบัญชีพัก / is_gl | select |  | opt: is_gl |
| is_thirdparty | String | char(1) | NO | N |  | Third party รับเงินแทน / is_thirdparty | select |  | opt: is_thirdparty |
| is_billpayment | String | varchar(50) | NO |  |  | รับโดย bill payment / is_billpayment | select |  | opt: is_billpayment |
| is_postgl | String | varchar(50) | NO |  |  | บันทึกรายการบัญชี / is_postgl | select |  | opt: is_postgl |
| pos_reconcile_by_bill | String | varchar(20) | NO | N |  | กระทบยอด pos ตามบิล / pos_reconcile_by_bill | select |  | opt: pos_reconcile_by_bill |
| standard_catalog | Boolean | char(1) | NO | N |  | standard_catalog / standard_catalog | boolean |  |  |
| is_online | String | varchar(250) | NO |  |  | ใช้เป็นคลัง O2O / is_online | select |  | opt: is_online |
| is_subledger | String | varchar(64) | NO |  |  | ต้องการตั้งหนี้ใบใหม่อัตโนมัติ / is_subledger | select |  | opt: is_subledger |
| void_paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| void_paymentmethodCode | String | varchar(64) | NO |  |  | วิธีจ่ายเงินคืนเมื่อ Void / void_paymentmethod | text |  |  |
| void_paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodtypeCode | String | varchar(250) | NO |  |  | ประเภทวิธีการรับเงิน / receivemethodtype | text |  |  |
| receivemethodtypeName | String | varchar(250) | NO |  |  |  |  |  |  |
| glaccounttypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccounttypeCode | String | varchar(64) | NO |  |  | ประเภทหมายเลขรายการลงบัญชี / glaccounttype | text |  |  |
| glaccounttypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | ชื่อรายการบัญชี / glaccount | text |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | text |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(64) | NO |  |  | บัญชีธนาคาร / bankbook | text |  |  |
| bankbookName | String | varchar(64) | NO |  |  |  |  |  |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(64) | NO |  |  | ประเภทลูกค้า / customertype | text |  |  |
| customertypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DO_MEDIUM` varchar(64), `IS_BANKTRANSFER` varchar(64), `GLACCOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp, `BUSINESSENTITYID` decimal(10,0), `BUSINESSENTITYNAME` varchar(250), `BUSINESSENTITYCODE` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE receivemethodreceivemethod_UIL(CODE
)

### CreditcardtypeItem — `receivemethodreceivemethodcreditcardtypeitem` (UAT ~46 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| fee | String | varchar(64) | NO |  |  | ค่าธรรมเนียมบัตร / promotioncreditname | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| creditcardtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| creditcardtypeCode | String | varchar(64) | NO |  |  | ชนิดบัตรเครดิต / promotioncreditcode | labelText |  |  |
| creditcardtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RECEIVEMETHODID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RECEIVEMETHODID
,DETAILORDERNO
) · UNIQUE RECEIVEMETHOD_UIL(RECEIVEMETHODID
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
business-documents type=Receivemethod
  standard
    states
    task-list
  business-document name=Receivemethod type=Receivemethod version=1
    states
    validation enable=true end-date=unbound start-date=07/08/2014 suspend=false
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
      init-attribute-member data-type=red.inf.receivemethod.receivemethod.ReceivemethodModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_RECEIVEMETHOD
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_RECEIVEMETHOD`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

