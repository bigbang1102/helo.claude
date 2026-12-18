# Property — CR- คุณสมบัติ (Property) / รายการคุณสมบัติ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PropertyFacade |
| โมดูล | CR |
| ตารางหลัก | `propertyproperty` (UAT ~102 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `propertyproperty` (UAT ~102 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสคุณสมบัติ / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อคุณสมบัติ / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / description | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| variant_label | String | varchar(64) | NO |  |  | variant_label / variant_label | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE propertyproperty_UIL(CODE
)

### PropertyItem — `propertypropertypropertyitem` (UAT ~559 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| value | String | varchar(64) | NO |  | MUL | รายการคุณสมบัติ / value | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| gen_code | String | varchar(64) | NO |  |  | ตัวสร้างรหัส / gen_code | labelText |  |  |
| gen_name | String | varchar(64) | NO |  |  | ตัวสร้างชื่อ / gen_name | labelText |  |  |
| gen_barcode | String | varchar(64) | NO |  |  | ตัวสร้างบาร์โค้ด / gen_barcode | labelText |  |  |
| cal_price_weight | String | varchar(64) | NO |  |  | วิธีหาน้ำหนักสินค้า / cal_price_weight | select |  | opt: cal_price_weight |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักมาตรฐาน / weight | eba_labelNumber2pR |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(50) | NO |  |  | หน่วยนับน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROPERTYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROPERTYID
,DETAILORDERNO
) · UNIQUE PROPERTY_UIL(PROPERTYID
,DETAILORDERNO
) · propertypropertypropertyitem_PROPERTYID_index(PROPERTYID
) · propertypropertypropertyitem_VALUE_index(VALUE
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
business-documents type=Property
  standard
    states
    task-list
  business-document name=Property type=Property version=1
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
      init-attribute-member data-type=red.inf.property.property.PropertyModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_PROPERTY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_PROPERTY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/property/form/property/property/propertyproperty_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.DESCRIPTION FROM  propertyproperty A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/property/form/property/property/propertyproperty_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/property/form/property/property/propertyproperty_L.jrxml`

### `WEB-INF/jsp/property/form/property/property/propertypropertyagainstpropitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.propertyID  FROM  propertypropertyagainstpropitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND PROPERTYID=$P{masterid}
```

### `WEB-INF/jsp/property/form/property/property/propertypropertyagainstpropitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/property/form/property/property/propertypropertyagainstpropitem_L.jrxml`

### `WEB-INF/jsp/property/form/property/property/propertypropertydependpropitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.propertyID  FROM  propertypropertydependpropitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND PROPERTYID=$P{masterid}
```

### `WEB-INF/jsp/property/form/property/property/propertypropertydependpropitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/property/form/property/property/propertypropertydependpropitem_L.jrxml`

### `WEB-INF/jsp/property/form/property/property/propertypropertypropertyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.propertyID  FROM  propertypropertypropertyitem A  WHERE PROPERTYID=$P{masterid}
```

### `WEB-INF/jsp/property/form/property/property/propertypropertypropertyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/property/form/property/property/propertypropertypropertyitem_L.jrxml`

### `WEB-INF/jsp/property/report/property/property/propertyproperty_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/property/form/property/property/propertyproperty_L.jrxml`

### `WEB-INF/jsp/property/report/property/property/propertyproperty_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/property/form/property/property/propertyproperty_L.jrxml`

### `WEB-INF/jsp/property/report/property/property/propertypropertyagainstpropitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PROPERTYID  FROM  propertypropertyagainstpropitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND PROPERTYID=$P{masterid}
```

### `WEB-INF/jsp/property/report/property/property/propertypropertyagainstpropitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/property/report/property/property/propertypropertyagainstpropitem_L.jrxml`

### `WEB-INF/jsp/property/report/property/property/propertypropertydependpropitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PROPERTYID  FROM  propertypropertydependpropitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND PROPERTYID=$P{masterid}
```

### `WEB-INF/jsp/property/report/property/property/propertypropertydependpropitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/property/report/property/property/propertypropertydependpropitem_L.jrxml`

### `WEB-INF/jsp/property/report/property/property/propertypropertypropertyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PROPERTYID  FROM  propertypropertypropertyitem A  WHERE PROPERTYID=$P{masterid}
```

### `WEB-INF/jsp/property/report/property/property/propertypropertypropertyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/property/report/property/property/propertypropertypropertyitem_L.jrxml`

