# Payrollperiod — Payrollperiod / ข้อมูลรอบการจ่ายเงินเดือน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PayrollperiodFacade |
| โมดูล | HR |
| ตารางหลัก | `payrollperiodpayrollperiod` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `payrollperiodpayrollperiod` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| year | String | varchar(64) | NO |  |  | ปี / year | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE payrollperiodpayrollperiod_UIL(CODE
)

### EmployeetypeItem — `payrollperiodpayrollperiodemployeetypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| employeetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeetypeCode | String | varchar(64) | NO |  |  | ประเภทพนักงาน / employeetype | labelText |  |  |
| employeetypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLPERIODID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLPERIOD_UIL(PAYROLLPERIODID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLPERIODID
,DETAILORDERNO
)

### PeriodItem — `payrollperiodpayrollperiodperioditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | งวด / period | eba_labelNumberR |  |  |
| from_date | Date | date | NO |  |  | วันที่เริ่ม / from_date | labelDate |  |  |
| to_date | Date | date | NO |  |  | วันที่สิ้นสุด / to_date | labelDate |  |  |
| pay_date | Date | date | NO |  |  | วันที่จ่ายเงิน / pay_date | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLPERIODID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLPERIOD_UIL(PAYROLLPERIODID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLPERIODID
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
business-documents type=Payrollperiod
  standard
    states
    task-list
  business-document name=Payrollperiod type=Payrollperiod version=1
    states
    validation enable=true end-date=unbound start-date=13/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.payrollperiod.payrollperiod.PayrollperiodModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_PAYROLLPERIOD
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_PAYROLLPERIOD`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

