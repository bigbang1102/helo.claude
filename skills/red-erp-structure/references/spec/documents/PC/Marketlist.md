# Marketlist — Marketlist / รายการซื้อประจำ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MarketlistFacade |
| โมดูล | PC |
| ตารางหลัก | `marketlistmarketlist` (UAT ~4 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `marketlistmarketlist` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสราคาซื้อ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อราคาซื้อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL | Y | opt: usagestatus |
| valid_from | Date | date | NO |  |  | วันที่เริ่มใช้ / valid_from | textDate |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `EFFECTIVEDATE` date, `VALIDFROM` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE marketlistmarketlist_UIL(CODE
)

### MateriallistItem — `marketlistmarketlistmateriallistitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| base_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / base_quantity | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วย / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MARKETLISTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MARKETLIST_UIL(MARKETLISTID
,DETAILORDERNO
) · UNIQUE PRIMARY(MARKETLISTID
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
business-documents type=Marketlist
  standard
    states
    task-list
  business-document name=Marketlist type=Marketlist version=1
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
      init-attribute-member data-type=red.inf.marketlist.marketlist.MarketlistModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_MARKETLIST
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Marketlist_unitofmeasure.xml

```
lookup name=Marketlist
  get
    attribute-member data-type=red.inf.marketlist.marketlist.MarketlistModel lookup=QUERYDATA("select b.code, b.name from materialmaterial a ,unitofmeasureunitofmeasure b where a.code='"+$P.{"materialCode"}+"' and a.baseunitcode = b.code ","")
      attributes class-name=red.inf.marketlist.marketlist.MarketlistMateriallistItemModel fill-type=replace name=MateriallistItem
        attribute caption=รหัส data-type=java.lang.String name=order_unitCode order=1 process-expression=$RESULT.getProperty("uomcode") show=Y value-type=formula
        attribute caption=ชื่อ data-type=java.lang.String name=order_unitName order=2 process-expression=$RESULT.getProperty("uomname") show=Y value-type=formula
  sent
    attribute-member data-type=red.inf.marketlist.marketlist.MarketlistModel
      attributes class-name=red.inf.marketlist.marketlist.MarketlistMateriallistItemModel fill-type=append name=MateriallistItem
        attribute data-type=java.lang.String name=materialCode process-expression=  value-type=use
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_PC_INITIAL_MARKETLIST`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlist_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  marketlistmarketlist A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlist_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlist_L.jrxml`

### `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlistmateriallistitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.marketlistID  FROM  marketlistmarketlistmateriallistitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND MARKETLISTID=$P{masterid}
```

### `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlistmateriallistitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlistmateriallistitem_L.jrxml`

### `WEB-INF/jsp/marketlist/report/marketlist/marketlist/marketlistmarketlist_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlist_L.jrxml`

### `WEB-INF/jsp/marketlist/report/marketlist/marketlist/marketlistmarketlist_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/marketlist/form/marketlist/marketlist/marketlistmarketlist_L.jrxml`

### `WEB-INF/jsp/marketlist/report/marketlist/marketlist/marketlistmarketlistmateriallistitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MARKETLISTID  FROM  marketlistmarketlistmateriallistitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND MARKETLISTID=$P{masterid}
```

### `WEB-INF/jsp/marketlist/report/marketlist/marketlist/marketlistmarketlistmateriallistitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/marketlist/report/marketlist/marketlist/marketlistmarketlistmateriallistitem_L.jrxml`

