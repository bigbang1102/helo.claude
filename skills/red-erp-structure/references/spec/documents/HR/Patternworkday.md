# Patternworkday — CR- รูปแบบวันทำงาน (Patternworkday) / รูปแบบวันทำงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PatternworkdayFacade |
| โมดูล | HR |
| ตารางหลัก | `patternworkdaypatternworkday` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `patternworkdaypatternworkday` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| workdaytype | String | varchar(64) | NO |  |  | ประเภทวันทำงาน / workdaytype | select |  | opt: workdaytype |
| sun | Boolean | char(1) | NO | N |  | อาทิตย์ / sun | boolean |  |  |
| mon | Boolean | char(1) | NO | N |  | จันทร์ / mon | boolean |  |  |
| tue | Boolean | char(1) | NO | N |  | อังคาร / tue | boolean |  |  |
| wed | Boolean | char(1) | NO | N |  | พุธ / wed | boolean |  |  |
| thu | Boolean | char(1) | NO | N |  | พฤหัส / thu | boolean |  |  |
| fri | Boolean | char(1) | NO | N |  | ศุกร์ / fri | boolean |  |  |
| sat | Boolean | char(1) | NO | N |  | เสาร์ / sat | boolean |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | textarea |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(50), `REMOVESTATUS` varchar(64), `USAGESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE patternworkdaypatternworkday_UIL(CODE
)

### ShiftItem — `patternworkdaypatternworkdayshiftitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | textarea |  |  |
| shifttimeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| shifttimeCode | String | varchar(64) | NO |  |  | กะการทำงาน / shifttime | labelText |  |  |
| shifttimeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PATTERNWORKDAYID` decimal(10,0), `PREROID` decimal(10,0), `PERIOD` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PATTERNWORKDAY_UIL(PATTERNWORKDAYID
,DETAILORDERNO
) · UNIQUE PRIMARY(PATTERNWORKDAYID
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
business-documents type=Patternworkday
  standard
    states
    task-list
  business-document name=Patternworkday type=Patternworkday version=1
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
    init-attribute
      init-attribute-member data-type=red.inf.patternworkday.patternworkday.PatternworkdayModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_PATTERNWORKDAY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_PATTERNWORKDAY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkday_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, THU

```sql
SELECT A.ID ,A.CODE,A.NAME,A.THU FROM  patternworkdaypatternworkday A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkday_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, THU
- query: เหมือน `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkday_L.jrxml`

### `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkdayshiftitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.patternworkdayID  FROM  patternworkdaypatternworkdayshiftitem A , shifttimeshifttime B WHERE  A.SHIFTTIMEID = B.ID AND PATTERNWORKDAYID=$P{masterid}
```

### `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkdayshiftitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkdayshiftitem_L.jrxml`

### `WEB-INF/jsp/patternworkday/report/patternworkday/patternworkday/patternworkdaypatternworkday_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, THU
- query: เหมือน `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkday_L.jrxml`

### `WEB-INF/jsp/patternworkday/report/patternworkday/patternworkday/patternworkdaypatternworkday_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, THU
- query: เหมือน `WEB-INF/jsp/patternworkday/form/patternworkday/patternworkday/patternworkdaypatternworkday_L.jrxml`

### `WEB-INF/jsp/patternworkday/report/patternworkday/patternworkday/patternworkdaypatternworkdayshiftitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PATTERNWORKDAYID  FROM  patternworkdaypatternworkdayshiftitem A , shifttimeshifttime B WHERE  A.SHIFTTIMEID = B.ID AND PATTERNWORKDAYID=$P{masterid}
```

### `WEB-INF/jsp/patternworkday/report/patternworkday/patternworkday/patternworkdaypatternworkdayshiftitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/patternworkday/report/patternworkday/patternworkday/patternworkdaypatternworkdayshiftitem_L.jrxml`

