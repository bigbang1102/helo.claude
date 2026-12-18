# Depreciationarea — DepreciationArea / ขอบเขตการคำนวณค่าเสื่อม

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | DepreciationareaFacade |
| โมดูล | AS |
| ตารางหลัก | `depreciationareadepreciationarea` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `depreciationareadepreciationarea` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| life_time | Integer | decimal(10,0) | NO | 0 |  | ระยะเวลา(ปี) / life_time | labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE depreciationareadepreciationarea_UIL(CODE
)

### spreadsheetsItem — `depreciationareadepreciationareaspreadsheetsitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| formula | String | varchar(64) | NO |  |  | ตัวตั้งการคูณ / formula | labelText |  |  |
| formula2 | String | varchar(64) | NO |  |  | ตัวตั้งการหาร / formula2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DEPRECIATIONAREAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DEPRECIATIONAREA_UIL(DEPRECIATIONAREAID
,DETAILORDERNO
) · UNIQUE PRIMARY(DEPRECIATIONAREAID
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
business-documents type=Depreciationarea
  standard
    states
    task-list
  business-document name=Depreciationarea type=Depreciationarea version=1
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

### `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationarea_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, LIFE_TIME

```sql
SELECT A.ID ,A.CODE,A.NAME,A.LIFE_TIME FROM  depreciationareadepreciationarea A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationarea_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, LIFE_TIME
- query: เหมือน `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationarea_L.jrxml`

### `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationareaspreadsheetsitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.depreciationareaID  FROM  depreciationareadepreciationareaspreadsheetsitem A  WHERE DEPRECIATIONAREAID=$P{masterid}
```

### `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationareaspreadsheetsitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationareaspreadsheetsitem_L.jrxml`

### `WEB-INF/jsp/depreciationarea/report/depreciationarea/depreciationarea/depreciationareadepreciationarea_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, LIFE_TIME
- query: เหมือน `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationarea_L.jrxml`

### `WEB-INF/jsp/depreciationarea/report/depreciationarea/depreciationarea/depreciationareadepreciationarea_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, LIFE_TIME
- query: เหมือน `WEB-INF/jsp/depreciationarea/form/depreciationarea/depreciationarea/depreciationareadepreciationarea_L.jrxml`

### `WEB-INF/jsp/depreciationarea/report/depreciationarea/depreciationarea/depreciationareadepreciationareaspreadsheetsitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DEPRECIATIONAREAID  FROM  depreciationareadepreciationareaspreadsheetsitem A  WHERE DEPRECIATIONAREAID=$P{masterid}
```

### `WEB-INF/jsp/depreciationarea/report/depreciationarea/depreciationarea/depreciationareadepreciationareaspreadsheetsitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/depreciationarea/report/depreciationarea/depreciationarea/depreciationareadepreciationareaspreadsheetsitem_L.jrxml`

