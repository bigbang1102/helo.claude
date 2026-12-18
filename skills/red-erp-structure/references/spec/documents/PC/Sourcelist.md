# Sourcelist — PC- ข้อมูลรายการผู้ขาย(Sourcelist) / แหล่งจัดซื้อ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SourcelistFacade |
| โมดูล | PC |
| ตารางหลัก | `sourcelistsourcelist` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `sourcelistsourcelist` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL | Y | opt: usagestatus |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | Creditterm / credit_term | textNumber |  |  |
| valid_from | Date | date | NO |  |  | เริ่มใช้ตั้งแต่ / valid_from | labelDate |  |  |
| have_valid_to | String | varchar(64) | NO |  |  | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | labelTextL |  | opt: have_valid_to |
| valid_to | Date | date | NO |  |  | ใช้ถึงวันที่ / valid_to | textDate |  |  |
| prohibit_status | String | varchar(64) | NO |  |  | สถานะผู้ขาย / prohibit_status | labelTextL |  | opt: prohibit_status |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vendorCode | String | varchar(64) | NO |  |  | รหัสผู้ขาย / vendorCode | labelTextL | Y |  |
| vendorName | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vendorName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `VENDOR` char(1), `CREDITTERM` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE sourcelistsourcelist_UIL(CODE
)

### MaterialItem — `sourcelistsourcelistmaterialitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR | Y |  |
| discount_value | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_value | eba_labelNumber2pR | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SOURCELISTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SOURCELISTID
,DETAILORDERNO
) · UNIQUE SOURCELIST_UIL(SOURCELISTID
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
business-documents type=Sourcelist
  standard
    states
    task-list
  business-document name=Sourcelist type=Sourcelist version=1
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
      init-attribute-member data-type=red.inf.sourcelist.sourcelist.SourcelistModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_SOURCELIST
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_05_02_Update_Sourcelist_By_Contract`, `F_05_03_Remove_Sourcelist_By_Contract`, `GEN_PC_INITIAL_SOURCELIST`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelist_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, BCODE, BNAME, CCODE, CNAME

```sql
SELECT A.ID ,A.CODE,B.CODE AS BCODE,B.NAME AS BNAME,C.CODE AS CCODE,C.NAME AS CNAME FROM  sourcelistsourcelist A , warehousewarehouse D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.WAREHOUSEID = D.ID AND  A.BASEUNITID = C.ID AND  A.MATERIALID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelist_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, BCODE, BNAME, CCODE, CNAME
- query: เหมือน `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelist_L.jrxml`

### `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelistvendorlistitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sourcelistID  FROM  sourcelistsourcelistvendorlistitem A , businesspartnerbusinesspartner B WHERE  A.VENDORID = B.ID AND SOURCELISTID=$P{masterid}
```

### `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelistvendorlistitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelistvendorlistitem_L.jrxml`

### `WEB-INF/jsp/sourcelist/report/sourcelist/sourcelist/sourcelistsourcelist_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, BCODE, BNAME, CCODE, CNAME
- query: เหมือน `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelist_L.jrxml`

### `WEB-INF/jsp/sourcelist/report/sourcelist/sourcelist/sourcelistsourcelist_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, BCODE, BNAME, CCODE, CNAME
- query: เหมือน `WEB-INF/jsp/sourcelist/form/sourcelist/sourcelist/sourcelistsourcelist_L.jrxml`

### `WEB-INF/jsp/sourcelist/report/sourcelist/sourcelist/sourcelistsourcelistvendorlistitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SOURCELISTID  FROM  sourcelistsourcelistvendorlistitem A , businesspartnerbusinesspartner B WHERE  A.VENDORID = B.ID AND SOURCELISTID=$P{masterid}
```

### `WEB-INF/jsp/sourcelist/report/sourcelist/sourcelist/sourcelistsourcelistvendorlistitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sourcelist/report/sourcelist/sourcelist/sourcelistsourcelistvendorlistitem_L.jrxml`

