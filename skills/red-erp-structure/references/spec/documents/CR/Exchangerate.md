# Exchangerate — ExchangeRate / อัตราแลกเปลี่ยน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ExchangerateFacade |
| โมดูล | CR |
| ตารางหลัก | `exchangerateexchangerate` (UAT ~7 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `exchangerateexchangerate` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสการแลกเปลี่ยน  / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อการแลกเปลี่ยน  / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้าง / createtime | labelTextL |  |  |
| exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / description | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / valid_from | labelTextL |  |  |
| valid_from | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | ใช้ได้ตั้งแต่ / valid_from | textDateTimeHMS |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| currencyCode | String | varchar(64) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL | Y |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE exchangerateexchangerate_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Exchangerate
  standard
    states
    task-list
  business-document name=Exchangerate type=Exchangerate version=1
    states
    validation enable=true end-date=unbound start-date=01/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.exchangerate.exchangerate.ExchangerateModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_EXCHANGERATE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_EXCHANGERATE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerate_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE

```sql
SELECT A.ID ,A.CODE,A.NAME,A.EFFECTIVEDATE FROM  exchangerateexchangerate A , bankbank B WHERE  A.BANKID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerate_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerate_L.jrxml`

### `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerateexchangerateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.exchangerateID  FROM  exchangerateexchangerateexchangerateitem A , currencycurrency B WHERE  A.CURRENCYID = B.ID AND EXCHANGERATEID=$P{masterid}
```

### `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerateexchangerateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerateexchangerateitem_L.jrxml`

### `WEB-INF/jsp/exchangerate/report/exchangerate/exchangerate/exchangerateexchangerate_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerate_L.jrxml`

### `WEB-INF/jsp/exchangerate/report/exchangerate/exchangerate/exchangerateexchangerate_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/exchangerate/form/exchangerate/exchangerate/exchangerateexchangerate_L.jrxml`

### `WEB-INF/jsp/exchangerate/report/exchangerate/exchangerate/exchangerateexchangerateexchangerateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EXCHANGERATEID  FROM  exchangerateexchangerateexchangerateitem A , currencycurrency B WHERE  A.CURRENCYID = B.ID AND EXCHANGERATEID=$P{masterid}
```

### `WEB-INF/jsp/exchangerate/report/exchangerate/exchangerate/exchangerateexchangerateexchangerateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/exchangerate/report/exchangerate/exchangerate/exchangerateexchangerateexchangerateitem_L.jrxml`

