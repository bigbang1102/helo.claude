# Otform — otform / ใบขอเปิดโอที

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | OtformFacade |
| โมดูล | HR |
| ตารางหลัก | `otformotform` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `otformotform` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| hr_comments | String | varchar(64) | NO |  |  | ความเห็น / hr_comments | text |  |  |
| oa_comment | String | varchar(64) | NO |  |  | ความเห็น / oa_comment | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / Description | labelTextL |  |  |
| hr_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| hr_employeeCode | String | varchar(64) | NO |  |  | ฝ่ายบุคคล / hr_employee | text |  |  |
| hr_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| oa_employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| oa_employeeCode | String | varchar(64) | NO |  |  | หน่วยงานต้นสังกัด / oa_employee | text |  |  |
| oa_employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE otformotform_UIL(TXNO
)

### otformdetail — `otformotformotformdetail` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| otdate | Date | date | NO |  |  | วันที่ทำ OT / Otdate | labelDate |  |  |
| starttimestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่ม OT / Starttime | eba_textDateTimeHMS |  |  |
| endtimestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | สิ้นสุด OT / Endtime | eba_textDateTimeHMS |  |  |
| have_break | Boolean | char(1) | NO | N |  | พัก / Have_Break | labelText |  |  |
| startbreak_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มพัก OT / StartBreak | eba_textDateTimeHMS |  |  |
| endbreak_timestamp | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | สิ้นสุดพัก OT / EndBreak | eba_textDateTimeHMS |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงาน / Employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| shifttimeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| shifttimeCode | String | varchar(64) | NO |  |  | รอบการทำงาน / Shifttime | labelText |  |  |
| shifttimeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OTFORMID` decimal(10,0), `STARTTIME` timestamp, `ENDTIME` timestamp, `STARTBREAK_TIME` time, `ENDBREAK_TIME` time, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OTFORM_UIL(OTFORMID
,DETAILORDERNO
) · UNIQUE PRIMARY(OTFORMID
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
business-documents type=Otform
  standard
    states
    task-list
  business-document name=Otform type=Otform version=1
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

### `WEB-INF/jsp/otform/form/otform/otform/otformotform_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  otformotform A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/otform/form/otform/otform/otformotform_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/otform/form/otform/otform/otformotform_L.jrxml`

### `WEB-INF/jsp/otform/form/otform/otform/otformotformotformdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.otformID  FROM  otformotformotformdetail A , employeeemployee B, shifttimeshifttime C WHERE  A.SHIFTTIMEID = C.ID AND  A.EMPLOYEEID = B.ID AND OTFORMID=$P{masterid}
```

### `WEB-INF/jsp/otform/form/otform/otform/otformotformotformdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/otform/form/otform/otform/otformotformotformdetail_L.jrxml`

### `WEB-INF/jsp/otform/report/otform/otform/otformotform_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/otform/form/otform/otform/otformotform_L.jrxml`

### `WEB-INF/jsp/otform/report/otform/otform/otformotform_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/otform/form/otform/otform/otformotform_L.jrxml`

### `WEB-INF/jsp/otform/report/otform/otform/otformotformotformdetail_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.OTFORMID  FROM  otformotformotformdetail A , employeeemployee B, shifttimeshifttime C WHERE  A.SHIFTTIMEID = C.ID AND  A.EMPLOYEEID = B.ID AND OTFORMID=$P{masterid}
```

### `WEB-INF/jsp/otform/report/otform/otform/otformotformotformdetail_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/otform/report/otform/otform/otformotformotformdetail_L.jrxml`

