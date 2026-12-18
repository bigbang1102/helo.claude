# Fiscalyears — CR- ปีบัญชี(FiscalYear) / ปีภาษี

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | FiscalyearsFacade |
| โมดูล | CR |
| ตารางหลัก | `fiscalyearsfiscalyears` (UAT ~18 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `fiscalyearsfiscalyears` (UAT ~18 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | NO |  | UNI | ปีภาษี / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | รายละเอียด / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / effectivedate | labelTextL | Y | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่เริ่มใช้ / yearvalue | textDate |  |  |
| yearvalue | Integer | decimal(10,0) | NO | 0 |  | ปี / yearvalue | textNumber |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(20), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE fiscalyearsfiscalyears_UIL(CODE
)

### PeriodItem — `fiscalyearsfiscalyearsperioditem` (UAT ~185 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| periodno | Integer | decimal(10,0) | NO | 0 |  | periodno / periodno | eba_labelNumberR |  |  |
| month | Integer | decimal(10,0) | NO | 0 |  | เดือน / month | select |  | opt: month |
| year | Integer | decimal(10,0) | NO | 0 |  | ปี / year | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| closing_status | Integer | decimal(10,0) | YES |  |  | สถานะการปิดงบ / closing_status | select |  | opt: closing_status |
| remark | String | varchar(64) | YES |  |  | หมายเหตุ / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FISCALYEARSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FISCALYEARS_UIL(FISCALYEARSID
,DETAILORDERNO
) · UNIQUE PRIMARY(FISCALYEARSID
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
business-documents type=Fiscalyears
  standard
    states
    task-list
  business-document name=Fiscalyears type=Fiscalyears version=1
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
      init-attribute-member data-type=red.inf.fiscalyears.fiscalyears.FiscalyearsModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_FISCALYEARS
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_53_03_PeriodEnd_LockPeriod`, `GEN_AD_INITIAL_FISCALYEARS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyears_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE

```sql
SELECT A.ID ,A.CODE,A.NAME,A.EFFECTIVEDATE FROM  fiscalyearsfiscalyears A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyears_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyears_L.jrxml`

### `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyearsperioditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.fiscalyearsID  FROM  fiscalyearsfiscalyearsperioditem A  WHERE FISCALYEARSID=$P{masterid}
```

### `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyearsperioditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyearsperioditem_L.jrxml`

### `WEB-INF/jsp/fiscalyears/report/fiscalyears/fiscalyears/fiscalyearsfiscalyears_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyears_L.jrxml`

### `WEB-INF/jsp/fiscalyears/report/fiscalyears/fiscalyears/fiscalyearsfiscalyears_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/fiscalyears/form/fiscalyears/fiscalyears/fiscalyearsfiscalyears_L.jrxml`

### `WEB-INF/jsp/fiscalyears/report/fiscalyears/fiscalyears/fiscalyearsfiscalyearsperioditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.FISCALYEARSID  FROM  fiscalyearsfiscalyearsperioditem A  WHERE FISCALYEARSID=$P{masterid}
```

### `WEB-INF/jsp/fiscalyears/report/fiscalyears/fiscalyears/fiscalyearsfiscalyearsperioditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/fiscalyears/report/fiscalyears/fiscalyears/fiscalyearsfiscalyearsperioditem_L.jrxml`

