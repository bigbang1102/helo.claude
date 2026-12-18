# Generalsubledger — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GeneralsubledgerFacade |
| โมดูล | CR |
| ตารางหลัก | `generalsubledgergeneralsubledger` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `generalsubledgergeneralsubledger` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัส | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / Generalsubledger | labelTextL | Y |  |
| effectivedate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ | textDate |  |  |

### SubledgerItem — `generalsubledgergeneralsubledgersubledgeritem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| glaccountID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccountCode | String | (ไม่มีคอลัมน์) |  |  |  | หมายเลขบัญชี | labelText |  |  |
| glaccountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| subledgergroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| subledgergroupCode | String | (ไม่มีคอลัมน์) |  |  |  | Sub Ledger Group | labelText |  |  |
| subledgergroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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
business-documents type=Generalsubledger
  standard
    states
    task-list
  business-document name=Generalsubledger type=Generalsubledger version=1
    states
    validation enable=true end-date=unbound start-date=22/12/2015 suspend=false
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
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledger_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE

```sql
SELECT A.ID ,A.CODE,A.NAME,A.EFFECTIVEDATE FROM  generalsubledgergeneralsubledger A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledger_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledger_L.jrxml`

### `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledgersubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.generalsubledgerID  FROM  generalsubledgergeneralsubledgersubledgeritem A , subledgergroupsubledgergroup C, glaccountglaccount B WHERE  A.SUBLEDGERGROUPID = C.ID AND  A.GLACCOUNTID = B.ID AND GENERALSUBLEDGERID=$P{masterid}
```

### `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledgersubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledgersubledgeritem_L.jrxml`

### `WEB-INF/jsp/generalsubledger/report/generalsubledger/generalsubledger/generalsubledgergeneralsubledger_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledger_L.jrxml`

### `WEB-INF/jsp/generalsubledger/report/generalsubledger/generalsubledger/generalsubledgergeneralsubledger_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE
- query: เหมือน `WEB-INF/jsp/generalsubledger/form/generalsubledger/generalsubledger/generalsubledgergeneralsubledger_L.jrxml`

### `WEB-INF/jsp/generalsubledger/report/generalsubledger/generalsubledger/generalsubledgergeneralsubledgersubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GENERALSUBLEDGERID  FROM  generalsubledgergeneralsubledgersubledgeritem A , subledgergroupsubledgergroup C, glaccountglaccount B WHERE  A.SUBLEDGERGROUPID = C.ID AND  A.GLACCOUNTID = B.ID AND GENERALSUBLEDGERID=$P{masterid}
```

### `WEB-INF/jsp/generalsubledger/report/generalsubledger/generalsubledger/generalsubledgergeneralsubledgersubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/generalsubledger/report/generalsubledger/generalsubledger/generalsubledgergeneralsubledgersubledgeritem_L.jrxml`

