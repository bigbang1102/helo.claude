# Lockdata — CR- ล็อกห้ามแก้ไข(Lockdata) / LockData

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | LockdataFacade |
| โมดูล | AC |
| ตารางหลัก | `lockdatalockdata` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `lockdatalockdata` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | รายละเอียด / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / processyear | labelTextL |  | opt: usagestatus |
| processyear | Integer | decimal(10,0) | NO | 0 |  | ปี / processyear | textNumber |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE lockdatalockdata_UIL(CODE
)

### PeriodItem — `lockdatalockdataperioditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| processmonth | Integer | decimal(10,0) | NO | 0 |  | period / period | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKDATAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE LOCKDATA_UIL(LOCKDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(LOCKDATAID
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
business-documents type=Lockdata
  standard
    states
    task-list
  business-document name=Lockdata type=Lockdata version=1
    states
    validation enable=true end-date=unbound start-date=02/02/2013 suspend=false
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
      init-attribute-member data-type=red.inf.lockdata.lockdata.LockdataModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_LOCKDATA
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_P_023_Create_Lockdata`, `GEN_AC_P_024_UndoCreate_Lockdata`, `GEN_AC_P_GL_023_Create_Lockdata`, `GEN_AC_P_GL_024_UndoCreate_Lockdata`, `GEN_CR_INITIAL_LOCKDATA`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdata_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR

```sql
SELECT A.ID ,A.CODE,A.NAME,A.PROCESSYEAR FROM  lockdatalockdata A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdata_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR
- query: เหมือน `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdata_L.jrxml`

### `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdataperioditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.lockdataID  FROM  lockdatalockdataperioditem A  WHERE LOCKDATAID=$P{masterid}
```

### `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdataperioditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdataperioditem_L.jrxml`

### `WEB-INF/jsp/lockdata/report/lockdata/lockdata/lockdatalockdata_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR
- query: เหมือน `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdata_L.jrxml`

### `WEB-INF/jsp/lockdata/report/lockdata/lockdata/lockdatalockdata_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR
- query: เหมือน `WEB-INF/jsp/lockdata/form/lockdata/lockdata/lockdatalockdata_L.jrxml`

### `WEB-INF/jsp/lockdata/report/lockdata/lockdata/lockdatalockdataperioditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.LOCKDATAID  FROM  lockdatalockdataperioditem A  WHERE LOCKDATAID=$P{masterid}
```

### `WEB-INF/jsp/lockdata/report/lockdata/lockdata/lockdatalockdataperioditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/lockdata/report/lockdata/lockdata/lockdatalockdataperioditem_L.jrxml`

