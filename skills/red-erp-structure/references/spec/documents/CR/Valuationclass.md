# Valuationclass — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ValuationclassFacade |
| โมดูล | CR |
| ตารางหลัก | `valuationclassvaluationclass` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `valuationclassvaluationclass` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสกลุ่มการคิดต้นทุน / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อกลุ่มการคิดต้นทุน / name | labelTextL | Y |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | text |  |  |

### MaterialItem — `valuationclassvaluationclassmaterialitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | text |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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
business-documents type=Valuationclass
  standard
    states
    task-list
  business-document name=Valuationclass type=Valuationclass version=1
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

### `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclass_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  valuationclassvaluationclass A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclass_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclass_L.jrxml`

### `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclassmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.valuationclassID  FROM  valuationclassvaluationclassmaterialitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND VALUATIONCLASSID=$P{masterid}
```

### `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclassmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclassmaterialitem_L.jrxml`

### `WEB-INF/jsp/valuationclass/report/valuationclass/valuationclass/valuationclassvaluationclass_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclass_L.jrxml`

### `WEB-INF/jsp/valuationclass/report/valuationclass/valuationclass/valuationclassvaluationclass_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/valuationclass/form/valuationclass/valuationclass/valuationclassvaluationclass_L.jrxml`

### `WEB-INF/jsp/valuationclass/report/valuationclass/valuationclass/valuationclassvaluationclassmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.VALUATIONCLASSID  FROM  valuationclassvaluationclassmaterialitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND VALUATIONCLASSID=$P{masterid}
```

### `WEB-INF/jsp/valuationclass/report/valuationclass/valuationclass/valuationclassvaluationclassmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/valuationclass/report/valuationclass/valuationclass/valuationclassvaluationclassmaterialitem_L.jrxml`

