# Standardcost — MM-ราคามาตรฐาน (Standardcost) / ต้นทุนสินค้ามาตรฐาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | StandardcostFacade |
| โมดูล | MM |
| ตารางหลัก | `standardcoststandardcost` (UAT ~55 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `standardcoststandardcost` (UAT ~55 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสต้นทุนมาตรฐาน / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | คำอธิบาย / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / effectivedate | labelTextL | Y | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่มีผลบังคับใช้ / effectivedate | textDate |  |  |
| stand_cost | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนมาตรฐาน / stand_cost | textNumber2p |  |  |
| base_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณฐาน / base_quantity | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| baseunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| baseunitCode | String | varchar(64) | NO |  |  | หน่วยนับฐาน / baseunit | text |  |  |
| baseunitName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | สินค้า / material | text | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE standardcoststandardcost_UIL(CODE
) · standardcoststandardcost_materialcode_idx(MATERIALCODE
) · standardcoststandardcost_materialid_idx(MATERIALID
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Standardcost
  standard
    states
    task-list
  business-document name=Standardcost type=Standardcost version=1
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
      init-attribute-member data-type=red.inf.standardcost.standardcost.StandardcostModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_STANDARDCOST
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_STANDARDCOST`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcost_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  standardcoststandardcost A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcost_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcost_L.jrxml`

### `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcostmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.standardcostID  FROM  standardcoststandardcostmaterialitem A , materialmaterial B, unitofmeasureunitofmeasure D, valuationareavaluationarea C WHERE  A.BASEUNITID = D.ID AND  A.VALUATIONAREAID = C.ID AND  A.MATERIALID = B.ID AND STANDARDCOSTID=$P{masterid}
```

### `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcostmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcostmaterialitem_L.jrxml`

### `WEB-INF/jsp/standardcost/report/standardcost/standardcost/standardcoststandardcost_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcost_L.jrxml`

### `WEB-INF/jsp/standardcost/report/standardcost/standardcost/standardcoststandardcost_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/standardcost/form/standardcost/standardcost/standardcoststandardcost_L.jrxml`

### `WEB-INF/jsp/standardcost/report/standardcost/standardcost/standardcoststandardcostmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.STANDARDCOSTID  FROM  standardcoststandardcostmaterialitem A , materialmaterial B, unitofmeasureunitofmeasure D, valuationareavaluationarea C WHERE  A.BASEUNITID = D.ID AND  A.VALUATIONAREAID = C.ID AND  A.MATERIALID = B.ID AND STANDARDCOSTID=$P{masterid}
```

### `WEB-INF/jsp/standardcost/report/standardcost/standardcost/standardcoststandardcostmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/standardcost/report/standardcost/standardcost/standardcoststandardcostmaterialitem_L.jrxml`

