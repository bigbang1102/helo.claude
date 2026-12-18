# Movementtype — CR- ประเภทการเคลื่อนไหวสินค้า (MovementType) / ประเภทรายการ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MovementtypeFacade |
| โมดูล | CR |
| ตารางหลัก | `movementtypemovementtype` (UAT ~685 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `movementtypemovementtype` (UAT ~685 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(25) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  | MUL | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| all_paymentmethod | Boolean | char(1) | NO | Y |  | ใช้กับทุกวิธีชำระเงิน / all_paymentmethod | boolean |  |  |
| all_receivemethod | Boolean | char(1) | NO | Y |  | ใช้กับทุกวิธีรับชำระเงิน / all_receivemethod | boolean |  |  |
| is_gltx | String | varchar(64) | NO | no |  | ลงบัญชีหรือไม่ / is_gltx | select |  | opt: is_gltx |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · movementtype_removestatus_idx(REMOVESTATUS
) · movementtype_usagestatus_idx(USAGESTATUS
) · UNIQUE movementtypemovementtype_UIL(CODE
)

### MaterialtypeItem — `movementtypemovementtypematerialtypeitem` (UAT ~7536 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| prorate_extra_discount | String | varchar(64) | NO |  |  | ปันส่วนลดเพิ่มเติม / prorate_extra_discount | select |  | opt: prorate_extra_discount |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialtypeCode | String | varchar(64) | NO |  |  | ประเภทสินค้า / materialtype | labelText | Y |  |
| materialtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MATYPEID` decimal(10,0), `MATYPECODE` varchar(64), `MATYPENAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### PurchasegroupItem — `movementtypemovementtypepurchasegroupitem` (UAT ~439 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| purchasegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasegroupCode | String | varchar(64) | NO |  | MUL | หน่วยจัดซื้อ / purchasegroup | labelText |  |  |
| purchasegroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
) · movementtypepurchasegroupitem_purchasegroupcode_idx(PURCHASEGROUPCODE
)

### TxtypeItem — `movementtypemovementtypetxtypeitem` (UAT ~482 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| txtype | String | varchar(64) | NO |  |  | ประเภทเอกสาร / DocumenttxType | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| pricingprocedureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| pricingprocedureCode | String | varchar(64) | NO |  |  | วิธีการคำนวณราคา / pricingprocedure | labelText |  |  |
| pricingprocedureName | String | varchar(64) | NO |  |  |  |  |  |  |
| agreementprocedureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementprocedureCode | String | varchar(64) | NO |  |  | วิธีการคำนวณโปรโมชั่น / agreementprocedure | labelText |  |  |
| agreementprocedureName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### DocumentcategoryItem — `movementtypemovementtypedocumentcategoryitem` (UAT ~660 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| documentcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| documentcategoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / documentcategory | labelText |  |  |
| documentcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### SettleRuleItem — `movementtypemovementtypesettleruleitem` (UAT ~168 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| txtype_settle | String | varchar(64) | NO |  |  | ประเภทเอกสาร / txtype_settle | labelText |  |  |
| movementtype_settleID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtype_settleCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype_settle | labelText |  |  |
| movementtype_settleName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### MaterialcategoryItem — `movementtypemovementtypematerialcategoryitem` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| movementtype | String | varchar(64) | NO |  |  | รายละเอียด / movementtype | labelText |  |  |
| materialcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialcategoryCode | String | varchar(64) | NO |  |  | ประเภทเอกสาร / materialcategory | labelText |  |  |
| materialcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `DESCRIPTION` varchar(64), `TXTYPENAME` varchar(64), `TXTYPEID` decimal(10,0), `TXTYPECODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `MATERIALGROUPCODE` varchar(64), `MATERIALGROUPID` decimal(10,0), `MATERIALGROUPNAME` varchar(64)

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### ItemcategoryItem — `movementtypemovementtypeitemcategoryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### EmployeeItem — `movementtypemovementtypeemployeeitem` (UAT ~453 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| movementtypeemployeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeemployeeCode | String | varchar(64) | NO |  |  | พนักงาน / movementtypeemployee | labelText |  |  |
| movementtypeemployeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### PaymentmethodItem — `movementtypemovementtypepaymentmethoditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
,DETAILORDERNO
)

### ReceivemethodItem — `movementtypemovementtypereceivemethoditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการรับชำระเงิน / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MOVEMENTTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MOVEMENTTYPE_UIL(MOVEMENTTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MOVEMENTTYPEID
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
business-documents type=Movementtype
  standard
    states
    task-list
  business-document name=Movementtype type=Movementtype version=1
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
      init-attribute-member data-type=red.inf.movementtype.movementtype.MovementtypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_MOVEMENTTYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MOVEMENTTYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/movementtype/form/movementtype/movementtype/movementtypemovementtype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  movementtypemovementtype A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/movementtype/form/movementtype/movementtype/movementtypemovementtype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/movementtype/form/movementtype/movementtype/movementtypemovementtype_L.jrxml`

### `WEB-INF/jsp/movementtype/report/movementtype/movementtype/movementtypemovementtype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/movementtype/form/movementtype/movementtype/movementtypemovementtype_L.jrxml`

### `WEB-INF/jsp/movementtype/report/movementtype/movementtype/movementtypemovementtype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/movementtype/form/movementtype/movementtype/movementtypemovementtype_L.jrxml`

