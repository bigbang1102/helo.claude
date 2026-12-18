# Emppayroll — Emppayroll / Emppayroll

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | EmppayrollFacade |
| โมดูล | HR |
| ตารางหลัก | `emppayrollemppayroll` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `emppayrollemppayroll` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  |  |  |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  |  |  |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสพนักงาน / code | labelTextLH | Y | opt: code |
| paychannel | String | varchar(64) | NO |  |  | ช่องทางการจ่ายเงิน / paychannel | radio |  | opt: paychannel |
| branch | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| bookbank | String | varchar(64) | NO |  |  | เลขที่บัญชี / bookbank | text |  |  |
| salary | Double | decimal(21,5) | NO | 0.00000 |  | เงินเดือน / salary | labelNumber2pR |  |  |
| social_no | String | varchar(64) | NO |  |  | เลขที่ประกันสังคม / social_no | text |  |  |
| social_hospital | String | varchar(64) | NO |  |  | สถานพยาบาล / social_hospital | text |  |  |
| social_date | Date | date | NO |  |  | วันที่สมัคร / social_date | textDate |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | ธนาคาร / bank | text |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| employeeCode | String | varchar(64) | NO |  |  | รหัสพนักงาน / employee | text | Y |  |
| employeeName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE emppayrollemppayroll_UIL(CODE
)

### IncomeItem — `emppayrollemppayrollincomeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| paytype | String | varchar(64) | NO |  |  | รูปแบบการจ่าย / paytype | select |  | opt: paytype |
| period | Integer | decimal(10,0) | NO | 0 |  | จำนวนงวด / period | eba_labelNumberR |  |  |
| countperiod | Integer | decimal(10,0) | NO | 0 |  | นับจำนวนงวด / countperiod | eba_labelNumberR |  |  |
| paystatus | String | varchar(64) | NO |  |  | สถานะการจ่าย / paystatus | select |  | opt: paystatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| incomeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| incomeCode | String | varchar(64) | NO |  |  | รายได้ / income | labelText |  |  |
| incomeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPPAYROLLID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPPAYROLL_UIL(EMPPAYROLLID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPPAYROLLID
,DETAILORDERNO
)

### ExpensItem — `emppayrollemppayrollexpensitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| paytype | String | varchar(64) | NO |  |  | รูปแบบการจ่าย / paytype | select |  | opt: paytype |
| period | Integer | decimal(10,0) | NO | 0 |  | จำนวนงวด / period | eba_labelNumberR |  |  |
| countperiod | Integer | decimal(10,0) | NO | 0 |  | นับจำนวนงวด / countperiod | eba_labelNumberR |  |  |
| paystatus | String | varchar(64) | NO |  |  | สถานะการจ่าย / paystatus | select |  | opt: paystatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| incomeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| incomeCode | String | varchar(64) | NO |  |  | รายได้ / income | labelText |  |  |
| incomeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPPAYROLLID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPPAYROLL_UIL(EMPPAYROLLID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPPAYROLLID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Emppayroll
  standard
    states
    task-list
  business-document name=Emppayroll type=Emppayroll version=1
    states
    validation enable=true end-date=unbound start-date=11/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.emppayroll.emppayroll.EmppayrollModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_EMPPAYROLL
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_EMPPAYROLL`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

