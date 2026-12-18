# Glprocessformat — AC-GLProcessformat / รูปแบบการลงบัญชี

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GlprocessformatFacade |
| โมดูล | AC |
| ตารางหลัก | `glprocessformatglprocessformat` (UAT ~103 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `glprocessformatglprocessformat` (UAT ~103 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(250) | YES |  | UNI | รหัสการลงบัญชี / code | labelTextLH | Y | opt: code |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่เริ่มใช้ / effectivedate | labelDate |  |  |
| all_document_category | Boolean | char(1) | YES | N |  | ใช้กับทุกประเภทงานเอกสาร / documentcategory | boolean |  |  |
| name | String | varchar(250) | YES |  |  | ประเภทเอกสาร / name | labelTextL | Y |  |
| documenttype | String | varchar(20) | NO |  |  | ชนิดเอกสาร / documenttype | labelTextL | Y | opt: documenttype |
| postgl_payment | Boolean | char(1) | NO | N |  | บันทึกบัญชีรายการรับ/จ่าย / postgl_payment | boolean |  |  |
| description | String | text | NO |  |  | รายละเอียด / description | text |  |  |
| version | Integer | decimal(10,0) | NO | 0 |  | Version / version | textNumber |  |  |
| formattype | String | varchar(20) | NO |  |  | ประเภทการลงบัญชี / formattype | labelTextL | Y | opt: formattype |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(250) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(250) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| journalID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| journalCode | String | varchar(250) | NO |  |  | รหัสบันทึกสมุดรายวัน / journalCode | labelTextL | Y |  |
| journalName | String | varchar(250) | NO |  |  | ชื่อบันทึกสมุดรายวัน / journalName | labelTextL | Y |  |
| documentcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| documentcategoryCode | String | varchar(250) | NO |  |  | ประเภทรายการย่อย / documentcategory | text |  |  |
| documentcategoryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE glprocessformatglprocessformat_UIL(CODE
)

### MovementTypeItem — `glprocessformatglprocessformatmovementtypeitem` (UAT ~381 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| debit | String | varchar(50) | NO |  |  | ค่าข้อมูล Debit / debit | select |  | opt: debit |
| credit | String | varchar(50) | NO |  |  | ค่าข้อมูล Credit / credit | select |  | opt: credit |
| description | String | text | NO |  |  | รายละเอียด / description | text |  |  |
| absoluteonly | String | varchar(250) | NO |  |  | บันทึกตามจริง / absoluteonly | labelText |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(250) | NO |  |  | ประเภทงานเอกสาร / document_category | labelText |  |  |
| document_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |
| glaccounttypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccounttypeCode | String | varchar(250) | NO |  |  | ประเภทหมายเลขรายการลงบัญชี / glaccounttype | labelText | Y |  |
| glaccounttypeName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLPROCESSFORMATID` decimal(10,0)

index: UNIQUE GLPROCESSFORMAT_UIL(GLPROCESSFORMATID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLPROCESSFORMATID
,DETAILORDERNO
)

### GLTypeItem — `glprocessformatglprocessformatgltypeitem` (UAT ~5762 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| debit | String | varchar(50) | NO |  |  | ค่าข้อมูล Debit / debit | select |  | opt: debit |
| credit | String | varchar(50) | NO |  |  | ค่าข้อมูล Credit / credit | select |  | opt: credit |
| departmenttype | String | varchar(20) | NO |  |  | กลุ่มค่าใช้จ่าย / departmenttype | select |  | opt: departmenttype |
| description | String | text | NO |  |  | รายละเอียด / description | text |  |  |
| postingkey | String | varchar(250) | NO |  |  | PostingKey / postingkey | labelText |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialtypeCode | String | varchar(250) | NO |  |  | ประเภทสินค้า / materialtype | labelText | Y |  |
| materialtypeName | String | varchar(250) | NO |  |  |  |  | Y |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialgroupCode | String | varchar(250) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText | Y |  |
| materialgroupName | String | varchar(250) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| itemcategoryCode | String | varchar(250) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(250) | NO |  |  |  |  | Y |  |
| glaccounttypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccounttypeCode | String | varchar(250) | NO |  |  | ประเภทหมายเลขรายการลงบัญชี / glaccounttype | labelText | Y |  |
| glaccounttypeName | String | varchar(250) | NO |  |  |  |  | Y |  |
| previous_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| previous_movementtypeCode | String | varchar(250) | NO |  |  | ประเภทรายการต้นทาง / movementtype | labelText |  |  |
| previous_movementtypeName | String | varchar(250) | NO |  |  |  |  |  |  |
| previous_documentcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| previous_documentcategoryCode | String | varchar(250) | NO |  |  | ประเภทงานเอกสารต้นทาง / previous_documentcategory | labelText |  |  |
| previous_documentcategoryName | String | varchar(250) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(250) | NO |  |  | ประเภทงานเอกสาร / document_category | labelText |  |  |
| document_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLPROCESSFORMATID` decimal(10,0)

index: UNIQUE GLPROCESSFORMAT_UIL(GLPROCESSFORMATID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLPROCESSFORMATID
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
business-documents type=Glprocessformat
  standard
    states
    task-list
  business-document name=Glprocessformat type=Glprocessformat version=1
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
    states
    hidden
      attribute-member data-type=red.inf.glprocessformat.glprocessformat.GlprocessformatModel
        attribute hiddentype=hide name=usagestatus
        attributes class-name=red.inf.glprocessformat.glprocessformat.GlprocessformatMovementTypeItemModel name=MovementTypeItem
        attributes class-name=red.inf.glprocessformat.glprocessformat.GlprocessformatGLTypeItemModel name=GLTypeItem
    init-attribute
      init-attribute-member data-type=red.inf.glprocessformat.glprocessformat.GlprocessformatModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_GLPROCESSFORMAT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_GLPROCESSFORMAT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformat_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, VERSION, EFFECTIVEDATE, DEPSTATUS, FORMATTYPE, DOTAX, DODETAIL, BCODE, BNAME

```sql
SELECT A.ID ,A.CODE,A.NAME,A.VERSION,A.EFFECTIVEDATE,A.DEPSTATUS,A.FORMATTYPE,A.DOTAX,A.DODETAIL,B.CODE AS BCODE,B.NAME AS BNAME FROM  glprocessformatglprocessformat A , glaccountglaccount B WHERE  A.DIFFGLACCOUNTID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformat_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, VERSION, EFFECTIVEDATE, DEPSTATUS, FORMATTYPE, DOTAX, DODETAIL, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformat_L.jrxml`

### `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformatglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.glprocessformatID  FROM  glprocessformatglprocessformatglitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND GLPROCESSFORMATID=$P{masterid}
```

### `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformatglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformatglitem_L.jrxml`

### `WEB-INF/jsp/glprocessformat/report/glprocessformat/glprocessformat/glprocessformatglprocessformat_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, VERSION, EFFECTIVEDATE, DEPSTATUS, FORMATTYPE, DOTAX, DODETAIL, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformat_L.jrxml`

### `WEB-INF/jsp/glprocessformat/report/glprocessformat/glprocessformat/glprocessformatglprocessformat_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, VERSION, EFFECTIVEDATE, DEPSTATUS, FORMATTYPE, DOTAX, DODETAIL, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/glprocessformat/form/glprocessformat/glprocessformat/glprocessformatglprocessformat_L.jrxml`

### `WEB-INF/jsp/glprocessformat/report/glprocessformat/glprocessformat/glprocessformatglprocessformatglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLPROCESSFORMATID  FROM  glprocessformatglprocessformatglitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND GLPROCESSFORMATID=$P{masterid}
```

### `WEB-INF/jsp/glprocessformat/report/glprocessformat/glprocessformat/glprocessformatglprocessformatglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glprocessformat/report/glprocessformat/glprocessformat/glprocessformatglprocessformatglitem_L.jrxml`

