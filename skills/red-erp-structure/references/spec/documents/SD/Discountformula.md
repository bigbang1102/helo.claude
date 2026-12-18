# Discountformula — DiscountFormula / SD-วิธีคำนวณส่วนลด

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | DiscountformulaFacade |
| โมดูล | SD |
| ตารางหลัก | `discountformuladiscountformula` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `discountformuladiscountformula` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสส่วนลด / code | labelTextLH | Y | opt: code |
| name | String | varchar(250) | YES |  |  | ชื่อส่วนลด / name | labelTextL | Y |  |
| free_gift_quantity | Integer | decimal(10,0) | NO | 0 |  | จำนวนของแถมที่ได้ / free_gift_quantity | textNumber |  |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | NO |  |  | รายละเอียดส่วนลด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE discountformuladiscountformula_UIL(CODE
)

### ConditonItem — `discountformuladiscountformulaconditonitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialsubgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialsubgroupCode | String | varchar(250) | NO |  |  |  |  |  |  |
| materialsubgroupName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(250) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(250) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(250) | NO |  |  | จุดขาย / outlet | labelText |  |  |
| outletName | String | varchar(250) | NO |  |  |  |  |  |  |
| shiftID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| shiftCode | String | varchar(250) | NO |  |  | กะ / shift | labelText |  |  |
| shiftName | String | varchar(250) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(250) | NO |  |  | ลูกค้า / customer | labelText |  |  |
| customerName | String | varchar(250) | NO |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(250) | NO |  |  | กลุ่มลูกค้า / customergroup | labelText |  |  |
| customergroupName | String | varchar(250) | NO |  |  |  |  |  |  |
| membertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| membertypeCode | String | varchar(250) | NO |  |  | กลุ่มสมาชิก / membertype | labelText |  |  |
| membertypeName | String | varchar(250) | NO |  |  |  |  |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(250) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | labelText |  |  |
| distributionchannelName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DISCOUNTFORMULAID` decimal(10,0)

index: UNIQUE DISCOUNTFORMULA_UIL(DISCOUNTFORMULAID
,DETAILORDERNO
) · UNIQUE PRIMARY(DISCOUNTFORMULAID
,DETAILORDERNO
)

### DiscountpriceItem — `discountformuladiscountformuladiscountpriceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขาย / price_per_unit | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DISCOUNTFORMULAID` decimal(10,0)

index: UNIQUE DISCOUNTFORMULA_UIL(DISCOUNTFORMULAID
,DETAILORDERNO
) · UNIQUE PRIMARY(DISCOUNTFORMULAID
,DETAILORDERNO
)

### DiscountamountItem — `discountformuladiscountformuladiscountamountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| receipt_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่จ่ายจริง / receipt_value | eba_labelNumber2pR |  |  |
| addition_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ได้รับเพิ่ม / addition_value | eba_labelNumber2pR |  |  |
| channel_cost | Double | decimal(21,5) | NO | 0.00000 |  | ค่าใช้จ่ายผ่านช่องทางจำหน่าย / channel_cost | eba_labelNumber2pR |  |  |
| remark | String | varchar(250) | NO |  |  | เงื่อนไขการได้รับส่วนลด / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DISCOUNTFORMULAID` decimal(10,0)

index: UNIQUE DISCOUNTFORMULA_UIL(DISCOUNTFORMULAID
,DETAILORDERNO
) · UNIQUE PRIMARY(DISCOUNTFORMULAID
,DETAILORDERNO
)

### DiscountpercentquantityItem — `discountformuladiscountformuladiscountpercentquantityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sale_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณซื้อ / sale_quantity | eba_labelNumber2pR |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราส่วนลด / discount_rate | eba_labelNumber2pR |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคำนวณ / calculation_type | select |  | opt: calculation_type |
| remark | String | varchar(250) | NO |  |  | เงื่อนไขการได้รับส่วนลด / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DISCOUNTFORMULAID` decimal(10,0)

index: UNIQUE DISCOUNTFORMULA_UIL(DISCOUNTFORMULAID
,DETAILORDERNO
) · UNIQUE PRIMARY(DISCOUNTFORMULAID
,DETAILORDERNO
)

### DiscountpercentvalueItem — `discountformuladiscountformuladiscountpercentvalueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| receipt_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่จ่ายจริง / receipt_value | eba_labelNumber2pR |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราส่วนลด / discount_rate | eba_labelNumber2pR |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคำนวณ / calculation_type | select |  | opt: calculation_type |
| remark | String | varchar(250) | NO |  |  | เงื่อนไขการได้รับส่วนลด / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DISCOUNTFORMULAID` decimal(10,0)

index: UNIQUE DISCOUNTFORMULA_UIL(DISCOUNTFORMULAID
,DETAILORDERNO
) · UNIQUE PRIMARY(DISCOUNTFORMULAID
,DETAILORDERNO
)

### FreegiftItem — `discountformuladiscountformulafreegiftitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| receipt_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่จ่ายจริง / receipt_value | eba_labelNumber2pR |  |  |
| free_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ได้รับ / free_quantity | eba_labelNumber2pR |  |  |
| calculation_type | String | varchar(20) | NO |  |  | วิธีการคำนวณ / calculation_type | select |  | opt: calculation_type |
| remark | String | varchar(250) | NO |  |  | เงื่อนไขการได้รับส่วนลด / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DISCOUNTFORMULAID` decimal(10,0)

index: UNIQUE DISCOUNTFORMULA_UIL(DISCOUNTFORMULAID
,DETAILORDERNO
) · UNIQUE PRIMARY(DISCOUNTFORMULAID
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
business-documents type=Discountformula
  standard
    states
    task-list
  business-document name=Discountformula type=Discountformula version=1
    states
    validation enable=true end-date=unbound start-date=03/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.discountformula.discountformula.DiscountformulaModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SALE_INITIAL_DISCOUNTFORMULA
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SALE_INITIAL_DISCOUNTFORMULA`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

