# Promotioncreditcard — PromotionCreditcard / PromotionCreditcard

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PromotioncreditcardFacade |
| โมดูล | POS |
| ตารางหลัก | `promotioncreditcardpromotioncreditcard` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `promotioncreditcardpromotioncreditcard` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสโปรโมชั่นบัตรเครดิต / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อโปรโมชั่นบัตรเครดิต / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| interest_customer | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ยที่ลูกค้าต้องจ่าย / interest_customer | textNumber2p |  |  |
| interest_shop | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบี้ยที่ร้านค้าต้องจ่าย / interest_shop | textNumber2p |  |  |
| installment_month | Integer | decimal(10,0) | NO | 0 |  | จำนวนเดือนผ่อน / installment_month | textNumber |  |  |
| min_creditcard_swipe | Double | decimal(21,5) | NO | 0.00000 |  | ขั้นต่ำยอดรูดสินค้า / min_creditcard_swipe | textNumber2p |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มโปรโมชั่น / startdate | textDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุดโปรโมชั่น / enddate | textDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE promotioncreditcardpromotioncreditcard_UIL(CODE
)

### DetailItem — `promotioncreditcardpromotioncreditcarddetailitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | โปรโมชั่นสินค้า / promotion | labelText |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
| creditcardtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| creditcardtypeCode | String | varchar(64) | NO |  |  | ชนิดบัตรเครดิต / promotioncreditname | labelText |  |  |
| creditcardtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROMOTIONCREDITCARDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROMOTIONCREDITCARDID
,DETAILORDERNO
) · UNIQUE PROMOTIONCREDITCARD_UIL(PROMOTIONCREDITCARDID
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

