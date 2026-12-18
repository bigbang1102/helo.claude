# Paymentmethod — FI-วิธีการจ่ายเงิน (Paymentmethod) / วิธีรับชำระเงิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PaymentmethodFacade |
| โมดูล | FI |
| ตารางหลัก | `paymentmethodpaymentmethod` (UAT ~27 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `paymentmethodpaymentmethod` (UAT ~27 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | วิธีการชำระเงิน / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อการชำระเงิน / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| show_in_statement | String | varchar(64) | NO |  |  | แสดงใน Bank STMT / show_in_statement | select | Y | opt: show_in_statement |
| is_check | String | varchar(64) | NO |  |  | จ่ายเป็นเช็ค / is_check | select | Y | opt: is_check |
| is_transfer | String | varchar(64) | NO |  |  | จ่ายด้วยเงินโอน / is_transfer | select | Y | opt: is_transfer |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | ชื่อรายการบัญชี / glaccount | text | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| bankbookCode | String | varchar(64) | NO |  |  | บัญชีธนาคาร / bankbook | text | Y |  |
| bankbookName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DESCRIPTION` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `IS_THIRDPARTY` char(1), `IS_VOUCHER` varchar(64), `IS_CASH` varchar(64), `IS_CREDITCARD` varchar(64), `IS_GL` varchar(10), `IS_BILLPAYMENT` varchar(50), `IS_POSTGL` varchar(50), `GLACCOUNTTYPEID` decimal(10,0), `MATERIALNAME` varchar(64), `MATERIALID` decimal(10,0), `GLACCOUNTTYPECODE` varchar(64), `IS_SUBLEDGER` varchar(64), `MATERIALCODE` varchar(64), `GLACCOUNTTYPENAME` varchar(64), `VENDORTYPEID` decimal(10,0), `VENDORTYPECODE` varchar(64), `VENDORTYPENAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(64), `BUSINESSPARTNERNAME` varchar(64), `STANDARD_CATALOG` char(1)

index: UNIQUE PRIMARY(id
) · UNIQUE paymentmethodpaymentmethod_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Paymentmethod
  standard
    states
    task-list
  business-document name=Paymentmethod type=Paymentmethod version=1
    states
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member data-type=red.inf.paymentmethod.paymentmethod.PaymentmethodModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_PAYMENTMETHOD
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_PAYMENTMETHOD`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

