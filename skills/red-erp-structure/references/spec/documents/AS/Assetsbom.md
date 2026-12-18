# Assetsbom — assetsbom / assetsbom

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | AssetsbomFacade |
| โมดูล | AS |
| ตารางหลัก | `assetsbomassetsbom` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `assetsbomassetsbom` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| startdate | Date | date | NO |  |  | เริ่มใช้ตั้งแต่วันที่ / startdate | textDate |  |  |
| enddate | Date | date | NO |  |  | ใช้ถึงจนวันที่ / enddate | textDate |  |  |
| isactive | String | varchar(64) | NO |  |  | การใช้งาน / isactive | select |  | opt: isactive |
| check_mainpath | Integer | decimal(10,0) | NO | 0 |  | check_mainpath / check_mainpath | textNumber |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สำหรับรายการอาหาร / material | text |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE assetsbomassetsbom_UIL(CODE
)

### IngredientItem — `assetsbomassetsbomingredientitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR |  |  |
| main_path | Integer | decimal(10,0) | NO | 0 |  | ใช้เป็นส่วนประกอบหลัก / main_path | select |  | opt: main_path |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| ingredientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ingredientCode | String | varchar(64) | NO |  |  | ส่วนประกอบ / ingredient | labelText |  |  |
| ingredientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSBOMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETSBOM_UIL(ASSETSBOMID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSBOMID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Assetsbomcheck_mainpath(){_setValue_From_Field('check_mainpath', _get_Summation_Field('main_path','DeleteItemFormIngredientItem'));}

function Assetsbomcheck_mainpathconstrain(){if((_getValue_From_Field('check_mainpath')*1.0)==1){removeConstrainError('check_mainpath','($check_mainpath$*1.0)==1');}else{addConstrainError('check_mainpath','($check_mainpath$*1.0)==1');}}

function recal(field) {if(field=='all'){try {Assetsbomcheck_mainpath(); }catch(Exception){}}if(field == 'DeleteItemFormIngredientItem.main_path'){Assetsbomcheck_mainpath();} 
 
 try { flushAllField('DeleteItemFormIngredientItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormIngredientItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
Assetsbomcheck_mainpathconstrain();}
 function viewConstain() {
}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Assetsbom
  standard
    states
    task-list
  business-document name=Assetsbom type=Assetsbom version=1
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

### `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbom_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  assetsbomassetsbom A , materialmaterial B WHERE  A.MATERIALID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbom_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbom_L.jrxml`

### `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbomingredientitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.assetsbomID  FROM  assetsbomassetsbomingredientitem A , materialmaterial B WHERE  A.INGREDIENTID = B.ID AND ASSETSBOMID=$P{masterid}
```

### `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbomingredientitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbomingredientitem_L.jrxml`

### `WEB-INF/jsp/assetsbom/report/assetsbom/assetsbom/assetsbomassetsbom_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbom_L.jrxml`

### `WEB-INF/jsp/assetsbom/report/assetsbom/assetsbom/assetsbomassetsbom_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assetsbom/form/assetsbom/assetsbom/assetsbomassetsbom_L.jrxml`

### `WEB-INF/jsp/assetsbom/report/assetsbom/assetsbom/assetsbomassetsbomingredientitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ASSETSBOMID  FROM  assetsbomassetsbomingredientitem A , materialmaterial B WHERE  A.INGREDIENTID = B.ID AND ASSETSBOMID=$P{masterid}
```

### `WEB-INF/jsp/assetsbom/report/assetsbom/assetsbom/assetsbomassetsbomingredientitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assetsbom/report/assetsbom/assetsbom/assetsbomassetsbomingredientitem_L.jrxml`

