# Marketprice — marketprice / ราคาซื้อประจำ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MarketpriceFacade |
| โมดูล | PC |
| ตารางหลัก | `marketpricemarketprice` (UAT ~4 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `marketpricemarketprice` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสราคาตลาดซื้อ / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อราคาตลาดซื้อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / effectivedate | labelTextL | Y | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่เริ่มใช้ / effectivedate | textDate |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE marketpricemarketprice_UIL(CODE
)

### PricelistItem — `marketpricemarketpricepricelistitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| price | String | varchar(64) | NO |  |  | ราคา / price | labelText |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วย / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MARKETPRICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MARKETPRICE_UIL(MARKETPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MARKETPRICEID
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
business-documents type=Marketprice
  standard
    states
    task-list
  business-document name=Marketprice type=Marketprice version=1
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
      init-attribute-member data-type=red.inf.marketprice.marketprice.MarketpriceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_MARKETPRICE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_PC_INITIAL_MARKETPRICE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketprice_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  marketpricemarketprice A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketprice_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketprice_L.jrxml`

### `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketpricepricelistitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.marketpriceID  FROM  marketpricemarketpricepricelistitem A , businesspartnerbusinesspartner B, materialmaterial C, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.MATERIALID = C.ID AND  A.VENDORID = B.ID AND MARKETPRICEID=$P{masterid}
```

### `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketpricepricelistitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketpricepricelistitem_L.jrxml`

### `WEB-INF/jsp/marketprice/report/marketprice/marketprice/marketpricemarketprice_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketprice_L.jrxml`

### `WEB-INF/jsp/marketprice/report/marketprice/marketprice/marketpricemarketprice_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/marketprice/form/marketprice/marketprice/marketpricemarketprice_L.jrxml`

### `WEB-INF/jsp/marketprice/report/marketprice/marketprice/marketpricemarketpricepricelistitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MARKETPRICEID  FROM  marketpricemarketpricepricelistitem A , businesspartnerbusinesspartner B, materialmaterial C, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.MATERIALID = C.ID AND  A.VENDORID = B.ID AND MARKETPRICEID=$P{masterid}
```

### `WEB-INF/jsp/marketprice/report/marketprice/marketprice/marketpricemarketpricepricelistitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/marketprice/report/marketprice/marketprice/marketpricemarketpricepricelistitem_L.jrxml`

