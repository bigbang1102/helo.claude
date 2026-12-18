# Unitofmeasure — CR- หน่วยนับ(Unitofmeasure) / หน่วยนับสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | UnitofmeasureFacade |
| โมดูล | CR |
| ตารางหลัก | `unitofmeasureunitofmeasure` (UAT ~83 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `unitofmeasureunitofmeasure` (UAT ~83 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสหน่วยนับ / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อหน่วยนับ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / description | labelTextL | Y | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / dimension | text |  |  |
| dimension | String | varchar(64) | NO |  |  | ชนิดหน่วยนับ / dimension | select |  | opt: dimension |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `IS_SPECIFIC_TO` varchar(250), `CONVERSION_BASE_QUANTITY` decimal(21,5), `IS_BASE` varchar(250), `CONVERSION_QUANTITY` decimal(21,5)

index: UNIQUE PRIMARY(id
) · UNIQUE unitofmeasureunitofmeasure_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Unitofmeasure
  standard
    states
    task-list
  business-document name=Unitofmeasure type=Unitofmeasure version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.unitofmeasure.unitofmeasure.UnitofmeasureModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_UNITOFMEASURE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_UNITOFMEASURE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasure_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  unitofmeasureunitofmeasure A , unitofmeasuregroupunitofmeasuregroup B WHERE  A.UNITOFMEASUREGROUPID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasure_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasure_L.jrxml`

### `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialgroupitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.unitofmeasureID  FROM  unitofmeasureunitofmeasurematerialgroupitem A , materialgroupmaterialgroup B WHERE  A.MATERIALGROUPID = B.ID AND UNITOFMEASUREID=$P{masterid}
```

### `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialgroupitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialgroupitem_L.jrxml`

### `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.unitofmeasureID  FROM  unitofmeasureunitofmeasurematerialitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND UNITOFMEASUREID=$P{masterid}
```

### `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialitem_L.jrxml`

### `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasure_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasure_L.jrxml`

### `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasure_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/unitofmeasure/form/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasure_L.jrxml`

### `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialgroupitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.UNITOFMEASUREID  FROM  unitofmeasureunitofmeasurematerialgroupitem A , materialgroupmaterialgroup B WHERE  A.MATERIALGROUPID = B.ID AND UNITOFMEASUREID=$P{masterid}
```

### `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialgroupitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialgroupitem_L.jrxml`

### `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.UNITOFMEASUREID  FROM  unitofmeasureunitofmeasurematerialitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND UNITOFMEASUREID=$P{masterid}
```

### `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/unitofmeasure/report/unitofmeasure/unitofmeasure/unitofmeasureunitofmeasurematerialitem_L.jrxml`

