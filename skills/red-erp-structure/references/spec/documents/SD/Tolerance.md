# Tolerance — Tolerance / Tolerance

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ToleranceFacade |
| โมดูล | SD |
| ตารางหลัก | `tolerancetolerance` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `tolerancetolerance` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | Tolerance Code / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ Tolerance / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / effectivedate | labelTextL |  | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่มีผลบังคับใช้ / effectivedate | textDate |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE tolerancetolerance_UIL(CODE
)

### ToleranceItem — `tolerancetolerancetoleranceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| percent | Double | decimal(21,5) | NO | 0.00000 |  | Percent / percent | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / amount | eba_labelNumber2pR |  |  |
| termofpaymentkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| termofpaymentkeyCode | String | varchar(64) | NO |  |  | ประเภทการรับวางบิล / termofpaymentkey | labelText |  |  |
| termofpaymentkeyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TOLERANCEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TOLERANCEID
,DETAILORDERNO
) · UNIQUE TOLERANCE_UIL(TOLERANCEID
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
business-documents type=Tolerance
  standard
    states
    task-list
  business-document name=Tolerance type=Tolerance version=1
    states
    validation enable=true end-date=unbound start-date=06/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.tolerance.tolerance.ToleranceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_TOLERANCE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_TOLERANCE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerance_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE

```sql
SELECT A.ID ,A.CODE,A.NAME,A.EFFECTIVEDATE FROM  tolerancetolerance A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerance_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerance_L.jrxml`

### `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerancetoleranceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.toleranceID  FROM  tolerancetolerancetoleranceitem A , termofpaymentkeytermofpaymentkey B WHERE  A.TERMOFPAYMENTKEYID = B.ID AND TOLERANCEID=$P{masterid}
```

### `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerancetoleranceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerancetoleranceitem_L.jrxml`

### `WEB-INF/jsp/tolerance/report/tolerance/tolerance/tolerancetolerance_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerance_L.jrxml`

### `WEB-INF/jsp/tolerance/report/tolerance/tolerance/tolerancetolerance_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/tolerance/form/tolerance/tolerance/tolerancetolerance_L.jrxml`

### `WEB-INF/jsp/tolerance/report/tolerance/tolerance/tolerancetolerancetoleranceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.TOLERANCEID  FROM  tolerancetolerancetoleranceitem A , termofpaymentkeytermofpaymentkey B WHERE  A.TERMOFPAYMENTKEYID = B.ID AND TOLERANCEID=$P{masterid}
```

### `WEB-INF/jsp/tolerance/report/tolerance/tolerance/tolerancetolerancetoleranceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/tolerance/report/tolerance/tolerance/tolerancetolerancetoleranceitem_L.jrxml`

