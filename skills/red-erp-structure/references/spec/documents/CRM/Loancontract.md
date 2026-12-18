# Loancontract — สัญญาเงินกู้ / สัญญาเงินกู้

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | LoancontractFacade |
| โมดูล | CRM |
| ตารางหลัก | `loancontractloancontract` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `loancontractloancontract` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสสัญญาเงินกู้ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อสัญญาเงินกู้ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| contract_status | String | varchar(64) | NO |  |  | สถานะสัญญา / contract_status | select |  | opt: contract_status |
| contract_number | String | varchar(64) | NO |  |  | เลขที่สัญญาเงินกู้ / contract_number | labelTextL |  |  |
| loan_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงิน / loan_amount | labelNumber2pR |  |  |
| loan_startdate | Date | date | NO |  |  | วันที่เริ่มต้นสัญญา / loan_startdate | textDate |  |  |
| loan_enddate | Date | date | NO |  |  | วันที่สิ้นสุดสัญญา / loan_enddate | textDate |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| bankCode | String | varchar(64) | NO |  |  | รหัสธนาคาร / bankCode | labelTextL | Y |  |
| bankName | String | varchar(64) | NO |  |  | ชื่อธนาคาร / bankName | labelTextL | Y |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | รหัสวิธีการชำระเงิน / paymentmethodCode | labelTextL |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  | ชื่อวิธีการชำระเงิน / paymentmethodName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| loantypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| loantypeCode | String | varchar(64) | NO |  |  | ประเภทเงินกู้ / loantype | text |  |  |
| loantypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการรับเงิน / receivemethod | text |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ชื่อรายการเงินกู้ / material | text |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE loancontractloancontract_UIL(CODE
)

### InterestRateItem — `loancontractloancontractinterestrateitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| interestrate_type | String | varchar(64) | NO |  |  | ประเภทการคำนวณดอกเบี้ย / interestrate_type | select |  | opt: interestrate_type |
| startdate | Date | date | NO |  |  | วันที่เริ่ม / startdate | labelDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุด / enddate | labelDate |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย / interest_rate | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOANCONTRACTID` decimal(10,0)

index: UNIQUE LOANCONTRACT_UIL(LOANCONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(LOANCONTRACTID
,DETAILORDERNO
)

### LoanMovementItem — `loancontractloancontractloanmovementitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | DR / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | CR / cramount | eba_labelNumber2pR |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่อ้างอิง / flow_refdocdate | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOANCONTRACTID` decimal(10,0)

index: UNIQUE LOANCONTRACT_UIL(LOANCONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(LOANCONTRACTID
,DETAILORDERNO
)

### AttachItem — `loancontractloancontractattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOANCONTRACTID` decimal(10,0)

index: UNIQUE LOANCONTRACT_UIL(LOANCONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(LOANCONTRACTID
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
business-documents type=Loancontract
  standard
    states
    task-list
  business-document name=Loancontract type=Loancontract version=1
    states
    validation enable=true end-date=unbound start-date=12/06/2023 suspend=false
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
      init-attribute-member data-type=red.inf.loancontract.loancontract.LoancontractModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_LOANCONTRACT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_LOANCONTRACT`, `GEN_FI_P_FLOORPLAN_001_Update_LoanContract_fromRV`, `GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

