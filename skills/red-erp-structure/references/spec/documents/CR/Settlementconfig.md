# Settlementconfig — Settlement Config / Settlement Config

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SettlementconfigFacade |
| โมดูล | CR |
| ตารางหลัก | `settlementconfigsettlementconfig` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `settlementconfigsettlementconfig` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | รายละเอียด / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| rv_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rv_movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการใบเสร็จรับเงิน / rv_movementtype | text |  |  |
| rv_movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| rv_documentcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rv_documentcategoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสารใบเสร็จรับเงิน / rv_documentcategory | text |  |  |
| rv_documentcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `RV_CUSTOMERID` decimal(10,0), `RV_CUSTOMERCODE` varchar(64), `RV_CUSTOMERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE settlementconfigsettlementconfig_UIL(CODE
)

### CustomergroupItem — `settlementconfigsettlementconfigcustomergroupitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | labelText |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| rv_customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rv_customerCode | String | varchar(64) | NO |  |  | ชื่อลูกค้าในใบรับเงิน / rv_customer | labelText |  |  |
| rv_customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีรับชำระเงิน Clear Settlement / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| rv_settlement_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rv_settlement_materialCode | String | varchar(64) | NO |  |  | รายการสินค้าในใบรับเงิน Settlement / rv_settlement_material | labelText |  |  |
| rv_settlement_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| expense_receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| expense_receivemethodCode | String | varchar(64) | NO |  |  | บัญชีพักค่าส่งเสริมการขาย / expense_receivemethod | labelText |  |  |
| expense_receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTCONFIGID` decimal(10,0), `RV_CLEAR_SETTLEMENT_DATE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTCONFIGID
,DETAILORDERNO
) · UNIQUE SETTLEMENTCONFIG_UIL(SETTLEMENTCONFIGID
,DETAILORDERNO
)

### CustomerItem — `settlementconfigsettlementconfigcustomeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ลูกค้า / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีรับชำระเงิน Clear Settlement / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| rv_settlement_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rv_settlement_materialCode | String | varchar(64) | NO |  |  | รายการสินค้าในใบรับเงิน Settlement / rv_settlement_material | labelText |  |  |
| rv_settlement_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| expense_receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| expense_receivemethodCode | String | varchar(64) | NO |  |  | บัญชีพักค่าส่งเสริมการขาย / expense_receivemethod | labelText |  |  |
| expense_receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTCONFIGID` decimal(10,0), `RV_CLEAR_SETTLEMENT_DATE` varchar(64), `CUSTOMERGROUPID` decimal(10,0), `CUSTOMERGROUPCODE` varchar(64), `CUSTOMERGROUPNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTCONFIGID
,DETAILORDERNO
) · UNIQUE SETTLEMENTCONFIG_UIL(SETTLEMENTCONFIGID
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

