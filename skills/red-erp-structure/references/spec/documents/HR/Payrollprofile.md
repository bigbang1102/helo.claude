# Payrollprofile — payrollprofile / ข้อมูลชุดการทำเดือน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PayrollprofileFacade |
| โมดูล | HR |
| ตารางหลัก | `payrollprofilepayrollprofile` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `payrollprofilepayrollprofile` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| processyear | Integer | decimal(10,0) | NO | 0 |  | ปี / processyear | textNumber |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | เดือน / period | textNumber |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มต้น / startdate | textDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุด / enddate | labelDate |  |  |
| intervaltime | String | varchar(64) | NO |  |  | ช่วงข้อมูล / intervaltime | radio |  | opt: intervaltime |
| d_no | Integer | decimal(10,0) | NO | 0 |  | ทุกกี่วัน / d_no | textNumber |  |  |
| w_no | Integer | decimal(10,0) | NO | 0 |  | ทุกกี่อาทิตย์ / w_no | textNumber |  |  |
| w_day | String | varchar(64) | NO |  |  | w_day | radio |  | opt: w_day |
| m_pattern | String | varchar(64) | NO |  |  | รูปแบบ / m_pattern | radio |  | opt: m_pattern |
| m_date | String | varchar(64) | NO |  |  | วันที่ / m_date | select |  | opt: m_date |
| m_week | String | varchar(64) | NO |  |  | m_week | select |  | opt: m_week |
| m_day | String | varchar(64) | NO |  |  | วัน / m_day | select |  | opt: m_day |
| m_month2 | Integer | decimal(10,0) | NO | 0 |  | ทุกกี่เดือน / m_month2 | textNumber |  |  |
| y_month | String | varchar(64) | NO |  |  | เดือน / y_month | select |  | opt: y_month |
| y_date | String | varchar(64) | NO |  |  | วันที่ / y_date | select |  | opt: y_date |
| p_enddate | String | varchar(64) | NO |  |  | รูปแบบวันสิ้นสุด / p_enddate | radio |  | opt: p_enddate |
| p_time | Integer | decimal(10,0) | NO | 0 |  | time / p_time | textNumber |  |  |
| p_stop | Date | date | NO |  |  | หยุดวันที่ / p_stop | textDate |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE payrollprofilepayrollprofile_UIL(TXNO
)

### RuntimeItem — `payrollprofilepayrollprofileruntimeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| date_run | Date | date | NO |  |  | วันที่ run / date_run | labelDate |  |  |
| year_run | Integer | decimal(10,0) | NO | 0 |  | ปีที่ run / year_run | eba_labelNumberR |  |  |
| month_run | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ run / month_run | select |  | opt: month_run |
| dayw_run | Integer | decimal(10,0) | NO | 0 |  | day of week run / dayw_run | select |  | opt: dayw_run |
| daym_run | Integer | decimal(10,0) | NO | 0 |  | day of month run / daym_run | select |  | opt: daym_run |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| currentstatus | String | varchar(64) | NO |  |  | สถานะ / currentstatus | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLPROFILEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLPROFILE_UIL(PAYROLLPROFILEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLPROFILEID
,DETAILORDERNO
)

### EmployeetypeItem — `payrollprofilepayrollprofileemployeetypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| employeetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeetypeCode | String | varchar(64) | NO |  |  | ประเภทพนักงาน / employeetype | labelText |  |  |
| employeetypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLPROFILEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLPROFILE_UIL(PAYROLLPROFILEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLPROFILEID
,DETAILORDERNO
)

### EmployeeItem — `payrollprofilepayrollprofileemployeeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | ข้อมูลพนักงาน / employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLPROFILEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLPROFILE_UIL(PAYROLLPROFILEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLPROFILEID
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
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Payrollprofile
  standard
    states
    task-list
  business-document name=Payrollprofile type=Payrollprofile version=1
    states
    validation enable=true end-date=unbound start-date=27/01/2014 suspend=false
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
```

