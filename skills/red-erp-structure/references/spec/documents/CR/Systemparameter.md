# Systemparameter — CR- ค่าตัวแปรระบบ(Systemparameter) / กำหนดค่าระบบ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SystemparameterFacade |
| โมดูล | CR |
| ตารางหลัก | `systemparametersystemparameter` (UAT ~8 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `systemparametersystemparameter` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | MUL | รหัส / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / description | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `EFFECTIVEDATE` date, `REMOVESTATUS` varchar(64), `TXTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE systemparametersystemparameter_UIL(CODE
,BUSINESSENTITYID
)

### ParamItem — `systemparametersystemparameterparamitem` (UAT ~765 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| keyname | String | varchar(64) | NO |  | MUL | ชื่อตัวแปร / keyname | labelText |  |  |
| keyvalue | String | text | NO |  |  | ค่าข้อมูล / keyvalue | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SYSTEMPARAMETERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SYSTEMPARAMETERID
,DETAILORDERNO
) · UNIQUE SYSTEMPARAMETER_UIL(SYSTEMPARAMETERID
,DETAILORDERNO
) · systemparmeteritem_ui2(KEYNAME
) · UNIQUE systemparmeteritem_ui3(SYSTEMPARAMETERID
,KEYNAME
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
business-documents type=Systemparameter
  standard
    states
    task-list
  business-document name=Systemparameter type=Systemparameter version=1
    states
    validation enable=true end-date=unbound start-date=17/10/2013 suspend=false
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
      init-attribute-member data-type=red.inf.systemparameter.systemparameter.SystemparameterModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_SYSTEMPARAMETER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_SYSTEMPARAMETER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameter_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  systemparametersystemparameter A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameter_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameter_L.jrxml`

### `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameterparamitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.systemparameterID  FROM  systemparametersystemparameterparamitem A  WHERE SYSTEMPARAMETERID=$P{masterid}
```

### `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameterparamitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameterparamitem_L.jrxml`

### `WEB-INF/jsp/systemparameter/report/systemparameter/systemparameter/systemparametersystemparameter_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameter_L.jrxml`

### `WEB-INF/jsp/systemparameter/report/systemparameter/systemparameter/systemparametersystemparameter_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/systemparameter/form/systemparameter/systemparameter/systemparametersystemparameter_L.jrxml`

### `WEB-INF/jsp/systemparameter/report/systemparameter/systemparameter/systemparametersystemparameterparamitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SYSTEMPARAMETERID  FROM  systemparametersystemparameterparamitem A  WHERE SYSTEMPARAMETERID=$P{masterid}
```

### `WEB-INF/jsp/systemparameter/report/systemparameter/systemparameter/systemparametersystemparameterparamitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/systemparameter/report/systemparameter/systemparameter/systemparametersystemparameterparamitem_L.jrxml`

