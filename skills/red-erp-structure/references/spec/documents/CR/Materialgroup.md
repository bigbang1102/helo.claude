# Materialgroup — CR- กลุ่มสินค้า(Materialgroup) / ข้อมูลกลุ่มสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MaterialgroupFacade |
| โมดูล | CR |
| ตารางหลัก | `materialgroupmaterialgroup` (UAT ~472 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `materialgroupmaterialgroup` (UAT ~472 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสกลุ่มสินค้า / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อกลุ่มสินค้า / name | labelTextL | Y |  |
| name_en | String | varchar(64) | NO |  |  | ชื่อประเภทสินค้า(EN) / name_en | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select | Y | opt: usagestatus |
| do_inforecord | String | varchar(64) | NO |  |  | บันทึก Info Record / do_inforecord | select |  | opt: do_inforecord |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม / vat_rate | textNumber2p | Y |  |
| standard_catalog | Boolean | char(1) | NO | N |  | standard_catalog / standard_catalog | labelTextL |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelTextL |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มการอนุมัติ / approve_group | labelTextL |  | opt: approve_group |
| materialgroup_image | String | varchar(64) | NO |  |  | รูปภาพประกอบ / materialgroup_image | upload |  |  |
| downloadmaterialgroup_image | String | varchar(64) | NO |  |  | downloadรูปภาพประกอบ / materialgroup_image | downloadfromupload |  | opt: downloadmaterialgroup_image |
| sellprice_strategy | String | varchar(64) | NO |  | MUL | วิธีหาราคาขาย / sellprice_strategy | labelTextL |  | opt: sellprice_strategy |
| tagprice_strategy | String | varchar(64) | NO |  |  | วิธีหาราคาป้าย / tagprice_strategy | labelTextL |  | opt: tagprice_strategy |
| purchaseprice_strategy | String | varchar(64) | NO |  |  | วิธีหาราคาซื้อ / purchaseprice_strategy | labelTextL |  | opt: purchaseprice_strategy |
| productioncost_strategy | String | varchar(64) | NO |  |  | วิธีหาราคาต้นทุนผลิต / productioncost_strategy | labelTextL |  | opt: productioncost_strategy |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| productcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| productcategoryCode | String | varchar(64) | NO |  |  | รหัสหมวดสินค้า / productcategoryCode | labelTextL |  |  |
| productcategoryName | String | varchar(64) | NO |  |  | ชื่อหมวดสินค้า / productcategoryName | labelTextL |  |  |
| glaccountcodeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountcodeCode | String | varchar(64) | NO |  |  | รหัสรหัส GL / glaccountcodeCode | labelTextL |  |  |
| glaccountcodeName | String | varchar(64) | NO |  |  | ชื่อรหัส GL / glaccountcodeName | labelTextL |  |  |
| acc_salesID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_salesCode | String | varchar(250) | NO |  |  | ลงบัญชีขาย / acc_sales | text |  |  |
| acc_salesName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_purchaseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_purchaseCode | String | varchar(250) | NO |  |  | ลงบัญชีซื้อ / acc_purchase | text |  |  |
| acc_purchaseName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_issueID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_issueCode | String | varchar(250) | NO |  |  | ลงบัญชีเบิกออกจากคลัง / acc_issue | text |  |  |
| acc_issueName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_receiveID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_receiveCode | String | varchar(250) | NO |  |  | ลงบัญชีรับเข้าคลัง / acc_receive | text |  |  |
| acc_receiveName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_costID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_costCode | String | varchar(250) | NO |  |  | ลงบัญชีต้นทุน / acc_cost | text |  |  |
| acc_costName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_inv_beginID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_inv_beginCode | String | varchar(250) | NO |  |  | สินค้าคงเหลือต้นงวด / acc_inv_begin | text |  |  |
| acc_inv_beginName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_inv_endID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_inv_endCode | String | varchar(250) | NO |  |  | สินค้าคงเหลือปลายงวด / acc_inv_end | text |  |  |
| acc_inv_endName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_inventoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_inventoryCode | String | varchar(250) | NO |  |  | สินค้าคงเหลือ / acc_inventory | text |  |  |
| acc_inventoryName | String | varchar(250) | NO |  |  |  |  |  |  |
| characteristicclassID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| characteristicclassCode | String | varchar(64) | NO |  |  | รหัสกลุ่มค่าคุณสมบัติ / characteristicclassCode | labelTextL |  |  |
| characteristicclassName | String | varchar(64) | NO |  |  | ชื่อกลุ่มค่าคุณสมบัติ / characteristicclassName | labelTextL |  |  |
| mainmaterialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| mainmaterialCode | String | varchar(64) | NO |  |  | รหัสสินค้าหลัก / serialprofileCode | labelTextL |  |  |
| mainmaterialName | String | varchar(64) | NO |  |  | ชื่อสินค้าหลัก / serialprofileName | labelTextL |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| witholdingtaxCode | String | varchar(50) | NO |  |  | รหัสภาษีหัก ณ ที่จ่าย / witholdingtaxCode | labelTextL |  |  |
| witholdingtaxName | String | varchar(64) | NO |  |  | ชื่อภาษีหัก ณ ที่จ่าย / witholdingtaxName | labelTextL |  |  |
| gltypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| gltypeCode | String | varchar(50) | NO |  |  | รหัสประเภท GL / gltypeCode | labelTextL | Y |  |
| gltypeName | String | varchar(64) | NO |  |  | ชื่อประเภท GL / gltypeName | labelTextL | Y |  |
| serialprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialprofileCode | String | varchar(64) | NO |  |  | รหัสรหัสโปรไฟล์ / materialgroup_imageCode | labelTextL |  |  |
| serialprofileName | String | varchar(64) | NO |  |  | ชื่อรหัสโปรไฟล์ / materialgroup_imageName | labelTextL |  |  |
| materialtypeID | Integer | decimal(10,0) | NO |  | MUL |  |  | Y |  |
| materialtypeCode | String | varchar(50) | NO |  | MUL | รหัสประเภทสินค้า / materialtypeCode | labelTextL | Y |  |
| materialtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทสินค้า / materialtypeName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DO_PURCHASEINFORECORD` varchar(64), `DO_STOCK` varchar(10), `DO_GR` varchar(10), `COSTING_PROCEDURE` varchar(50), `VALUATIONMETHOD` varchar(64), `GLACCOUNTID` decimal(10,0), `GLACCOUNTCODE` varchar(64), `GLACCOUNTNAME` varchar(64), `WAREHOUSEID` decimal(10,0), `WAREHOUSECODE` varchar(64), `WAREHOUSENAME` varchar(64), `STOCKTYPEID` decimal(10,0), `STOCKTYPENAME` varchar(64), `STOCKTYPECODE` varchar(50), `IS_COLLECTION` char(1), `VAT_VALUE` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · materialgroup_gltype_index(GLTYPEID
) · materialgroup_materialtypecode_index(MATERIALTYPECODE
) · materialgroup_materialtypeid_idx(MATERIALTYPEID
) · materialgroup_sellprice_strategy_idx(SELLPRICE_STRATEGY
) · UNIQUE materialgroupmaterialgroup_UIL(CODE
)

### UnitofmeasureItem — `materialgroupmaterialgroupunitofmeasureitem` (UAT ~435 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| unit_type | String | varchar(64) | NO |  |  | ใช้สำหรับ / unit_type | select |  | opt: unit_type |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelTextL |  |  |
| unitofmeasureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitofmeasureCode | String | varchar(64) | NO |  |  | หน่วยนับที่ใช้ / unitofmeasure | labelText |  |  |
| unitofmeasureName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALGROUPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIALGROUP_UIL(MATERIALGROUPID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALGROUPID
,DETAILORDERNO
)

### UnitconvertItem — `materialgroupmaterialgroupunitconvertitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ratio1 | Double | decimal(21,5) | NO | 0.00000 |  | อัตราส่วนหน่วยนับที่แปลง / ratio1 | eba_labelNumber2pR |  |  |
| ratio2 | Double | decimal(21,5) | NO | 0.00000 |  | อัตราส่วนต่อหน่วยนับฐาน / ratio2 | eba_labelNumber2pR |  |  |
| unitofmeasure1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitofmeasure1Code | String | varchar(64) | NO |  |  | หน่วยนับที่แปลง / unitofmeasure1 | labelText |  |  |
| unitofmeasure1Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALGROUPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIALGROUP_UIL(MATERIALGROUPID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALGROUPID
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
business-documents type=Materialgroup
  standard
    states
    task-list
  business-document name=Materialgroup type=Materialgroup version=1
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
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MATERIALGROUP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  materialgroupmaterialgroup A , vatvat E, warehousewarehouse C, glaccountglaccount D, materialtypematerialtype B, witholdingtaxwitholdingtax F WHERE  A.GLACCOUNTID = D.ID AND  A.WITHOLDINGTAXID = F.ID AND  A.WAREHOUSEID = C.ID AND  A.MATERIALTYPEID = B.ID AND  A.VATID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgroup_L.jrxml`

### `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgrouppropertyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialgroupID  FROM  materialgroupmaterialgrouppropertyitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND MATERIALGROUPID=$P{masterid}
```

### `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgrouppropertyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgrouppropertyitem_L.jrxml`

### `WEB-INF/jsp/materialgroup/report/materialgroup/materialgroup/materialgroupmaterialgroup_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgroup_L.jrxml`

### `WEB-INF/jsp/materialgroup/report/materialgroup/materialgroup/materialgroupmaterialgroup_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/materialgroup/form/materialgroup/materialgroup/materialgroupmaterialgroup_L.jrxml`

### `WEB-INF/jsp/materialgroup/report/materialgroup/materialgroup/materialgroupmaterialgrouppropertyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALGROUPID  FROM  materialgroupmaterialgrouppropertyitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND MATERIALGROUPID=$P{masterid}
```

### `WEB-INF/jsp/materialgroup/report/materialgroup/materialgroup/materialgroupmaterialgrouppropertyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/materialgroup/report/materialgroup/materialgroup/materialgroupmaterialgrouppropertyitem_L.jrxml`

