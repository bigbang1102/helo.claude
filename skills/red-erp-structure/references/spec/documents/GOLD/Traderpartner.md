# Traderpartner — ข้อมูลลูกค้าเทรด / ข้อมูลลูกค้าเทรด

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | TraderpartnerFacade |
| โมดูล | GOLD |
| ตารางหลัก | `traderpartnertraderpartner` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `traderpartnertraderpartner` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสลูกค้า / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | รหัสลูกค้าO2O / ggwcustomerid | labelNumberR |  |  |
| creditlimit_buy | Double | decimal(21,5) | NO | 0.00000 |  | วงเงิน ซื้อ / creditlimit_buy | labelNumber2pR |  |  |
| creditlimit_sell | Double | decimal(21,5) | NO | 0.00000 |  | วงเงิน ขาย / creditlimit_sell | textNumber2p |  |  |
| creditlimit965_buy | Double | decimal(21,5) | NO | 0.00000 |  | หลักประกันซื้อ / creditlimit965_buy | textNumber2p |  |  |
| creditlimit965_sell | Double | decimal(21,5) | NO | 0.00000 |  | หลักประกันขาย / creditlimit965_sell | textNumber2p |  |  |
| creditlimit999_buy | Double | decimal(21,5) | NO | 0.00000 |  | หลักประกันซื้อ / creditlimit999_buy | textNumber2p |  |  |
| creditlimit999_sell | Double | decimal(21,5) | NO | 0.00000 |  | หลักประกันขาย / creditlimit999_sell | textNumber2p |  |  |
| temporally_creditlimit_buy | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อชั่วคราว / temporally_creditlimit_buy | textNumber2p |  |  |
| temporally_creditlimit_sell | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายชั่วคราว / temporally_creditlimit_sell | textNumber2p |  |  |
| temporally_creditlimit965_buy | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อชั่วคราว / temporally_creditlimit965_buy | textNumber2p |  |  |
| temporally_creditlimit965_sell | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายชั่วคราว / temporally_creditlimit965_sell | textNumber2p |  |  |
| temporally_creditlimit999_buy | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อชั่วคราว / temporally_creditlimit999_buy | textNumber2p |  |  |
| temporally_creditlimit999_sell | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายชั่วคราว / temporally_creditlimit999_sell | textNumber2p |  |  |
| creditterm_buy | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม ซื้อ / creditterm_buy | textNumber |  |  |
| creditterm_sell | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม ขาย / creditterm_sell | textNumber |  |  |
| default_interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย กรณีผิดนัดชำระ / default_interest_rate | textNumber2p |  |  |
| margin_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงินหลักประกัน(THB) / margin_amount | textNumber2p |  |  |
| margin_amount_usd | Double | decimal(21,5) | NO | 0.00000 |  | เงินหลักประกัน(USD) / margin_amount_usd | textNumber2p |  |  |
| creditlimit_buy_usd | Double | decimal(21,5) | NO | 0.00000 |  | วงเงิน ซื้อ(USD) / creditlimit_buy_usd | textNumber2p |  |  |
| creditlimit_sell_usd | Double | decimal(21,5) | NO | 0.00000 |  | วงเงิน ขาย(USD) / creditlimit_sell_usd | textNumber2p |  |  |
| temporally_creditlimit_buy_usd | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อชั่วคราว(USD) / temporally_creditlimit_buy_usd | textNumber2p |  |  |
| temporally_creditlimit_sell_usd | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายชั่วคราว(USD) / temporally_creditlimit_sell_usd | textNumber2p |  |  |
| collateral_per_baht | Double | decimal(21,5) | NO | 0.00000 |  | หลักประกันต่อบาททอง / collateral_per_baht | textNumber2p |  |  |
| margintype | String | varchar(250) | NO |  |  | ประเภทวงเงิน / margintype | select |  | opt: margintype |
| goldtype | String | varchar(250) | NO |  |  | ประเภททองที่คำนวณวงเงิน / goldtype | select |  | opt: goldtype |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MARGIN_GOLD965` decimal(21,5), `MARGIN_GOLD999` decimal(21,5), `MARGIN_GOLD_OTHER` decimal(21,5)

index: UNIQUE PRIMARY(id
) · UNIQUE traderpartnertraderpartner_UIL(CODE
)

### GoldAvairableItem — `traderpartnertraderpartnergoldavairableitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| goldtype | String | varchar(64) | NO |  |  | ประเภททองที่คำนวณวงเงิน / goldtype | select |  | opt: goldtype |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRADERPARTNERID` decimal(10,0)

index: UNIQUE PRIMARY(TRADERPARTNERID
,DETAILORDERNO
) · UNIQUE TRADERPARTNER_UIL(TRADERPARTNERID
,DETAILORDERNO
)

### GoldMarginItem — `traderpartnertraderpartnergoldmarginitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| goldtype | String | varchar(64) | NO |  |  | ประเภททองที่คำนวณวงเงิน / goldtype | select |  | opt: goldtype |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRADERPARTNERID` decimal(10,0)

index: UNIQUE PRIMARY(TRADERPARTNERID
,DETAILORDERNO
) · UNIQUE TRADERPARTNER_UIL(TRADERPARTNERID
,DETAILORDERNO
)

### GoldPaidItem — `traderpartnertraderpartnergoldpaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| goldtype | String | varchar(64) | NO |  |  | ประเภททองที่คำนวณวงเงิน / goldtype | select |  | opt: goldtype |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRADERPARTNERID` decimal(10,0)

index: UNIQUE PRIMARY(TRADERPARTNERID
,DETAILORDERNO
) · UNIQUE TRADERPARTNER_UIL(TRADERPARTNERID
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
business-documents type=Traderpartner
  standard
    states
    task-list
  business-document name=Traderpartner type=Traderpartner version=1
    states
    validation enable=true end-date=unbound start-date=20/11/2023 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.traderpartner.traderpartner.TraderpartnerModel
        predefine-mappings
          predefine-mapping ⇒ GEN_GGW_INITIAL_TRADERPARTNER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_GGW_INITIAL_TRADERPARTNER`, `GEN_GGW_Margin_001_CreateCustomerTrader`, `GEN_GGW_Margin_002_UpdateCustomerTrader`, `GEN_GGW_P_CMG_Special_001_UpdateTraderPartner`, `GEN_GGW_P_CMG_Temporally_001_UpdateTraderPartner`, `GEN_GGW_P_Edit_CustomerInfo_updateTraderPartner`, `GEN_GGW_P_GI_UpdateCustomerTrader`, `GEN_GGW_P_GI_UpdateCustomerTrader_undo`, `GEN_GGW_P_GR_UpdateCustomerTrader`, `GEN_GGW_P_GR_UpdateCustomerTrader_undo`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

