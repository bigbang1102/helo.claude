# Bankreconcileconfig — BankreconcileConfig / ตั้งค่าระบบ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BankreconcileconfigFacade |
| โมดูล | CO |
| ตารางหลัก | `bankreconcileconfigbankreconcileconfig` (UAT ~5 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `bankreconcileconfigbankreconcileconfig` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่เริ่มใช้ / effectivedate | textDate |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| fieldsearchqp1 | String | varchar(64) | YES |  |  | ฟิลด์searchQP1 / fieldsearchQP1 | select |  | opt: fieldsearchqp1 |
| fieldsearchqp2 | String | varchar(64) | YES |  |  | ฟิลด์searchQP2 / fieldsearchQP2 | select |  | opt: fieldsearchqp2 |
| fieldsearchqp3 | String | varchar(64) | YES |  |  | ฟิลด์searchQP3 / fieldsearchQP3 | select |  | opt: fieldsearchqp3 |
| fieldsearchqp4 | String | varchar(64) | YES |  |  | ฟิลด์searchQP4 / fieldsearchQP4 | select |  | opt: fieldsearchqp4 |
| fieldsearchqr1 | String | varchar(64) | YES |  |  | ฟิลด์searchQR1 / fieldsearchQR1 | select |  | opt: fieldsearchqr1 |
| fieldsearchqr2 | String | varchar(64) | YES |  |  | ฟิลด์searchQR2 / fieldsearchQR2 | select |  | opt: fieldsearchqr2 |
| fieldsearchqr3 | String | varchar(64) | YES |  |  | ฟิลด์searchQR3 / fieldsearchQR3 | select |  | opt: fieldsearchqr3 |
| fieldsearchqr4 | String | varchar(64) | YES |  |  | ฟิลด์searchQR4 / fieldsearchQR4 | select |  | opt: fieldsearchqr4 |
| fieldsearchapm1 | String | varchar(64) | YES |  |  | ฟิลด์searchAPM1 / fieldsearchQR1 | select |  | opt: fieldsearchapm1 |
| fieldsearchapm2 | String | varchar(64) | YES |  |  | ฟิลด์searchAPM2 / fieldsearchQR2 | select |  | opt: fieldsearchapm2 |
| fieldsearchapm3 | String | varchar(64) | YES |  |  | ฟิลด์searchAPM3 / fieldsearchQR3 | select |  | opt: fieldsearchapm3 |
| fieldsearchapm4 | String | varchar(64) | YES |  |  | ฟิลด์searchAPM4 / fieldsearchQR4 | select |  | opt: fieldsearchapm4 |
| fieldsearcharm1 | String | varchar(64) | YES |  |  | ฟิลด์searchARM1 / fieldsearchQR1 | select |  | opt: fieldsearcharm1 |
| fieldsearcharm2 | String | varchar(64) | YES |  |  | ฟิลด์searchARM2 / fieldsearchQR2 | select |  | opt: fieldsearcharm2 |
| fieldsearcharm3 | String | varchar(64) | YES |  |  | ฟิลด์searchARM3 / fieldsearchQR3 | select |  | opt: fieldsearcharm3 |
| fieldsearcharm4 | String | varchar(64) | YES |  |  | ฟิลด์searchARM4 / fieldsearchQR4 | select |  | opt: fieldsearcharm4 |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `FIELDSEARCH1` varchar(64), `FIELDSEARCH2` varchar(64), `FIELDSEARCH3` varchar(64), `FIELDSEARCH4` varchar(64)

index: UNIQUE PRIMARY(id
) · UNIQUE bankreconcileconfigbankreconcileconfig_UIL(CODE
)

### GlItem — `bankreconcileconfigbankreconcileconfigglitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| max_value | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสูงสุด / max_value | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANKRECONCILECONFIGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BANKRECONCILECONFIG_UIL(BANKRECONCILECONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANKRECONCILECONFIGID
,DETAILORDERNO
)

### TransferItem — `bankreconcileconfigbankreconcileconfigtransferitem` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| max_value | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสูงสุด / max_value | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANKRECONCILECONFIGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(64), `MATERIALNAME` varchar(64)

index: UNIQUE BANKRECONCILECONFIG_UIL(BANKRECONCILECONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANKRECONCILECONFIGID
,DETAILORDERNO
)

### MatchsearchItem — `bankreconcileconfigbankreconcileconfigmatchsearchitem` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| max_value | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสูงสุด / max_value | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANKRECONCILECONFIGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BANKRECONCILECONFIG_UIL(BANKRECONCILECONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANKRECONCILECONFIGID
,DETAILORDERNO
)

### ReceivemethodItem — `bankreconcileconfigbankreconcileconfigreceivemethoditem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการรับชำระ / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANKRECONCILECONFIGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BANKRECONCILECONFIG_UIL(BANKRECONCILECONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANKRECONCILECONFIGID
,DETAILORDERNO
)

### PaymentmethodItem — `bankreconcileconfigbankreconcileconfigpaymentmethoditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | วิธีการชำระ / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANKRECONCILECONFIGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BANKRECONCILECONFIG_UIL(BANKRECONCILECONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANKRECONCILECONFIGID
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
business-documents type=Bankreconcileconfig
  standard
    states
    task-list
  business-document name=Bankreconcileconfig type=Bankreconcileconfig version=1
    states
    validation enable=true end-date=unbound start-date=30/05/2016 suspend=false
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
      init-attribute-member data-type=red.inf.bankreconcileconfig.bankreconcileconfig.BankreconcileconfigModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MASTER_INITIAL_BANKRECONCLIECONFIG
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MASTER_INITIAL_BANKRECONCLIECONFIG`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

