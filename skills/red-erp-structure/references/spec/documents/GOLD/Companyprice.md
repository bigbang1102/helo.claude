# Companyprice — Company Price / ราคาทองแบบกำหนดเอง

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CompanypriceFacade |
| โมดูล | GOLD |
| ตารางหลัก | `companypricecompanyprice` (UAT ~181 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `companypricecompanyprice` (UAT ~181 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | NO |  | UNI | Code / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | Name / name | labelTextL | Y |  |
| usagestatus | String | varchar(50) | NO |  | MUL | สถานะการใช้งาน / usagestatus | labelTextL | Y | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| valid_from | Timestamp | timestamp | NO | CURRENT_TIMESTAMP | MUL | เริ่มใช้ตั้งแต่ / valid_from | labelTextL | Y |  |
| price_type | String | varchar(20) | NO |  | MUL | กำหนดราคาตาม / price_type | labelTextL | Y | opt: price_type |
| vat_type | Integer | bigint | YES |  |  | วิธีคำนวณภาษี / vat_type | labelNumberR |  | opt: vat_type |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| createbyID | Integer | bigint | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · companypricecompanyprice_PRICE_TYPE(PRICE_TYPE
) · companypricecompanyprice_REMOVESTATUS(REMOVESTATUS
) · UNIQUE companypricecompanyprice_UIL(CODE
) · companypricecompanyprice_USAGESTATUS(USAGESTATUS
) · companypricecompanyprice_VALID_FROM(VALID_FROM
) · idx_cp_status_valid_price(USAGESTATUS
,REMOVESTATUS
,PRICE_TYPE
,VALID_FROM
,id
)

### MaterialTypePriceItem — `companypricecompanypricematerialtypepriceitem` (UAT ~630 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | bigint | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| company_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายบริษัท / company_sellprice | eba_labelNumber2pR |  |  |
| company_redemption_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อบริษัท / company_redemption_price | eba_labelNumber2pR |  |  |
| association_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสมาคม / association_sellprice | eba_labelNumber2pR |  |  |
| association_redemption_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อสมาคม / association_redemption_price | eba_labelNumber2pR |  |  |
| materialtypeID | Integer | bigint | NO | 0 | MUL |  |  |  |  |
| materialtypeCode | String | varchar(50) | NO |  | MUL | ประเภทสินค้า / materialtype | labelText |  |  |
| materialtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | bigint | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COMPANYPRICEID` bigint, `MODIFIEDTIMESTAMP` timestamp

index: COMPANYPRICE_MATERIALTYPECODE(MATERIALTYPECODE
) · COMPANYPRICE_MATERIALTYPEID(MATERIALTYPEID
) · UNIQUE COMPANYPRICE_UIL(COMPANYPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(COMPANYPRICEID
,DETAILORDERNO
) · companyprice_mattype_id(COMPANYPRICEID
,MATERIALTYPEID
) · idx_type_item(COMPANYPRICEID
,MATERIALTYPECODE
)

### MaterialGroupPriceItem — `companypricecompanypricematerialgrouppriceitem` (UAT ~855 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | bigint | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| company_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายบริษัท / company_sellprice | eba_labelNumber2pR |  |  |
| company_redemption_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อบริษัท / company_redemption_price | eba_labelNumber2pR |  |  |
| association_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสมาคม / association_sellprice | eba_labelNumber2pR |  |  |
| association_redemption_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อสมาคม / association_redemption_price | eba_labelNumber2pR |  |  |
| materialgroupID | Integer | bigint | NO | 0 | MUL |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  | MUL | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | bigint | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COMPANYPRICEID` bigint, `MODIFIEDTIMESTAMP` timestamp

index: COMPANYPRICE_MATERIALGROUPCODE(MATERIALGROUPCODE
) · COMPANYPRICE_MATERIALGROUPID(MATERIALGROUPID
) · UNIQUE COMPANYPRICE_UIL(COMPANYPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(COMPANYPRICEID
,DETAILORDERNO
) · idx_group_id_item(COMPANYPRICEID
,MATERIALGROUPID
) · idx_group_item(COMPANYPRICEID
,MATERIALGROUPCODE
)

### MaterialViewPriceItem — `companypricecompanypricematerialviewpriceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| company_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายบริษัท / company_sellprice | eba_labelNumber2pR |  |  |
| company_redemption_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อบริษัท / company_redemption_price | eba_labelNumber2pR |  |  |
| association_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสมาคม / association_sellprice | eba_labelNumber2pR |  |  |
| association_redemption_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อสมาคม / association_redemption_price | eba_labelNumber2pR |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(64) | NO |  |  | มุมมองสินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COMPANYPRICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COMPANYPRICE_UIL(COMPANYPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(COMPANYPRICEID
,DETAILORDERNO
) · idx_view_item(COMPANYPRICEID
,MATERIALVIEWCODE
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
business-documents type=Companyprice
  standard
    states
    task-list
  business-document name=Companyprice type=Companyprice version=1
    validation enable=true end-date=unbound start-date=08/03/2019 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
      attribute-member data-type=red.inf.companyprice.companyprice.CompanypriceModel
        attribute hiddentype=notuse name=vat_type
        attributes class-name=red.inf.companyprice.companyprice.CompanypriceMaterialTypePriceItemModel name=MaterialTypePriceItem
        attributes class-name=red.inf.companyprice.companyprice.CompanypriceMaterialGroupPriceItemModel name=MaterialGroupPriceItem
        attributes class-name=red.inf.companyprice.companyprice.CompanypriceMaterialViewPriceItemModel name=MaterialViewPriceItem
    init-attribute
      init-attribute-member data-type=red.inf.companyprice.companyprice.CompanypriceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_GOLD_INITIAL_COMPANYPRICE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_GOLD_INITIAL_COMPANYPRICE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

