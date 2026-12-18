# Timechangerequest — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | TimechangerequestFacade |
| โมดูล | HR |
| ตารางหลัก | `timechangerequesttimechangerequest` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `timechangerequesttimechangerequest` (UAT ~0 แถว)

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
| description | String | varchar(64) | NO |  |  | รายละเอียด / Description | text |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงานผู้ขอ / Employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE timechangerequesttimechangerequest_UIL(TXNO
)

### detail — `timechangerequesttimechangerequestdetail` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| workdate | Date | date | NO |  |  | วันที่ทำงาน / Work Date | labelDate |  |  |
| starttime | Time | time | NO |  |  | เวลาเข้างาน / Start Time | eba_textTimeHMS |  |  |
| endtime | Time | time | NO |  |  | เวลาออกงาน / End Time | eba_textTimeHMS |  |  |
| timediff | Time | time | NO |  |  | เพิ่ม/ลด เวลาทำงานเดิม / Time Diff | eba_textTimeHMS |  |  |
| typeperiod | String | varchar(64) | NO |  |  | ประเภทรอบ / Type | select |  | opt: typeperiod |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| shifttimeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| shifttimeCode | String | varchar(64) | NO |  |  | รอบการทำงาน / Shift Time | labelText |  |  |
| shifttimeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TIMECHANGEREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TIMECHANGEREQUESTID
,DETAILORDERNO
) · UNIQUE TIMECHANGEREQUEST_UIL(TIMECHANGEREQUESTID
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
business-documents type=Timechangerequest
  standard
    states
    task-list
  business-document name=Timechangerequest type=Timechangerequest version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequest_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,B.CODE AS BCODE,B.NAME AS BNAME FROM  timechangerequesttimechangerequest A , employeeemployee B WHERE  A.EMPLOYEEID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequest_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequest_L.jrxml`

### `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequestdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.timechangerequestID  FROM  timechangerequesttimechangerequestdetail A , shifttimeshifttime B WHERE  A.SHIFTTIMEID = B.ID AND TIMECHANGEREQUESTID=$P{masterid}
```

### `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequestdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequestdetail_L.jrxml`

### `WEB-INF/jsp/timechangerequest/report/timechangerequest/timechangerequest/timechangerequesttimechangerequest_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequest_L.jrxml`

### `WEB-INF/jsp/timechangerequest/report/timechangerequest/timechangerequest/timechangerequesttimechangerequest_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/timechangerequest/form/timechangerequest/timechangerequest/timechangerequesttimechangerequest_L.jrxml`

### `WEB-INF/jsp/timechangerequest/report/timechangerequest/timechangerequest/timechangerequesttimechangerequestdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.TIMECHANGEREQUESTID  FROM  timechangerequesttimechangerequestdetail A , shifttimeshifttime B WHERE  A.SHIFTTIMEID = B.ID AND TIMECHANGEREQUESTID=$P{masterid}
```

### `WEB-INF/jsp/timechangerequest/report/timechangerequest/timechangerequest/timechangerequesttimechangerequestdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/timechangerequest/report/timechangerequest/timechangerequest/timechangerequesttimechangerequestdetail_L.jrxml`

