# Markupfeedprice — ข้อมูลการปรับปรุงราคาสินค้า / ข้อมูลการปรับปรุงราคาสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MarkupfeedpriceFacade |
| โมดูล | GOLD |
| ตารางหลัก | `markupfeedpricemarkupfeedprice` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `markupfeedpricemarkupfeedprice` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสปรับปรุงราคาสินค้า / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อปรับปรุงราคาสินค้า / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | เวลาที่อัพเดท / effectivedate | labelDate |  |  |
| version | Integer | decimal(10,0) | NO | 0 |  | เวอร์ชั่น / version | labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE markupfeedpricemarkupfeedprice_UIL(CODE
)

### GgwproductItem — `markupfeedpricemarkupfeedpriceggwproductitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| buy | Double | decimal(21,5) | NO | 0.00000 |  | ราคาซื้อ / buy | eba_labelNumber2pR |  |  |
| sell | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขาย / sell | eba_labelNumber2pR |  |  |
| productID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| productCode | String | varchar(64) | NO |  |  | สินค้า / product | labelText |  |  |
| productName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialtypeCode | String | varchar(64) | NO |  |  | ประเภทสินค้า / materialtype | labelText |  |  |
| materialtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| uomID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| uomCode | String | varchar(64) | NO |  |  | หน่วยนับสินค้า / uom | labelText | Y |  |
| uomName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MARKUPFEEDPRICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MARKUPFEEDPRICE_UIL(MARKUPFEEDPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MARKUPFEEDPRICEID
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
business-documents type=Markupfeedprice
  standard
    states
    task-list
  business-document name=Markupfeedprice type=Markupfeedprice version=1
    states
    validation enable=true end-date=unbound start-date=14/09/2021 suspend=false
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
      init-attribute-member data-type=red.inf.markupfeedprice.markupfeedprice.MarkupfeedpriceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_MARKUPFEEDPRICE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MARKUPFEEDPRICE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

