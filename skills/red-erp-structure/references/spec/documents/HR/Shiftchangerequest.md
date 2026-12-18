# Shiftchangerequest — แบบฟอร์มเปลี่ยนเวลาทำงาน / ใบเปลี่ยนกะ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ShiftchangerequestFacade |
| โมดูล | HR |
| ตารางหลัก | `shiftchangerequestshiftchangerequest` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `shiftchangerequestshiftchangerequest` (UAT ~0 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE shiftchangerequestshiftchangerequest_UIL(TXNO
)

### detail — `shiftchangerequestshiftchangerequestdetail` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| olddate | Date | date | NO |  |  | วันที่ทำงานเดิม / Old Date | labelDate |  |  |
| newdate | Date | date | NO |  |  | วันที่ทำงานใหม่ / New Date | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| oldshifttimeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| oldshifttimeCode | String | varchar(64) | NO |  |  | ตารางทำงานเดิม / Old Shifttime | labelText |  |  |
| oldshifttimeName | String | varchar(64) | NO |  |  |  |  |  |  |
| newshifttimeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| newshifttimeCode | String | varchar(64) | NO |  |  | ตารางทำงานเดิม / New Shifttime | labelText |  |  |
| newshifttimeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SHIFTCHANGEREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SHIFTCHANGEREQUESTID
,DETAILORDERNO
) · UNIQUE SHIFTCHANGEREQUEST_UIL(SHIFTCHANGEREQUESTID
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
business-documents type=Shiftchangerequest
  standard
    states
    task-list
  business-document name=Shiftchangerequest type=Shiftchangerequest version=1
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

### `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequest_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  shiftchangerequestshiftchangerequest A , employeeemployee B WHERE  A.EMPLOYEEID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequest_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequest_L.jrxml`

### `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequestdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.shiftchangerequestID  FROM  shiftchangerequestshiftchangerequestdetail A , shifttimeshifttime B, shifttimeshifttime C WHERE  A.NEWSHIFTTIMEID = C.ID AND  A.OLDSHIFTTIMEID = B.ID AND SHIFTCHANGEREQUESTID=$P{masterid}
```

### `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequestdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequestdetail_L.jrxml`

### `WEB-INF/jsp/shiftchangerequest/report/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequest_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequest_L.jrxml`

### `WEB-INF/jsp/shiftchangerequest/report/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequest_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/shiftchangerequest/form/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequest_L.jrxml`

### `WEB-INF/jsp/shiftchangerequest/report/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequestdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SHIFTCHANGEREQUESTID  FROM  shiftchangerequestshiftchangerequestdetail A , shifttimeshifttime B, shifttimeshifttime C WHERE  A.NEWSHIFTTIMEID = C.ID AND  A.OLDSHIFTTIMEID = B.ID AND SHIFTCHANGEREQUESTID=$P{masterid}
```

### `WEB-INF/jsp/shiftchangerequest/report/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequestdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/shiftchangerequest/report/shiftchangerequest/shiftchangerequest/shiftchangerequestshiftchangerequestdetail_L.jrxml`

