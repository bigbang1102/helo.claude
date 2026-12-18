# Serialnumber — serialnumber / หมายเลขประจำสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SerialnumberFacade |
| โมดูล | CR |
| ตารางหลัก | `serialnumberserialnumber` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | SN,Serialnumber |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `serialnumberserialnumber` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  |  |
| description | String | varchar(64) | YES |  |  | คำอธิบาย / description | labelTextL | Y |  |
| serialcode | String | varchar(50) | NO |  | MUL | serialcode / serialcode | labelTextL | Y |  |
| serialstatus | String | varchar(10) | NO |  | MUL | สถานะของserial / serialstatus | select | Y | opt: serialstatus |
| serialbarcode | String | varchar(64) | NO |  |  | serialbarcode / serialbarcode | text | Y |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่สร้างserial / createtime | textDateTimeHMS |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | textNumber2p |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | textNumber2p |  |  |
| manufacturer | String | varchar(64) | NO |  | PRI | ผู้ผลิต / manufacturer | text |  |  |
| manufactured_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่ผลิตสินค้า / manufactured_date | textDateTimeHMS |  |  |
| expire_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่หมดอายุสินค้า / expire_date | textDateTimeHMS |  |  |
| purchasetime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่ซื้อสินค้า / purchasetime | textDateTimeHMS |  |  |
| inbound_refdocno | String | varchar(64) | NO |  |  | เอกสารการรับสินค้า / inbound_refdocno | text |  |  |
| purchasewarranty_startdate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่เริ่มได้รับประกันสินค้า / purchasewarranty_startdate | textDateTimeHMS |  |  |
| purchasewarranty_enddate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่สิ้นสุดได้รับประกันสินค้า / purchasewarranty_enddate | textDateTimeHMS |  |  |
| purchaseinherit_passon | String | varchar(64) | NO |  |  | Inherit/Pass-onWarranty / purchaseinherit_passon | text |  |  |
| saledate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่ขายสินค้า / saledate | textDateTimeHMS |  |  |
| outbound_refdocno | String | varchar(64) | NO |  |  | เอกสารการขายสินค้า / outbound_refdocno | text |  |  |
| customer | String | varchar(64) | NO |  |  | ผู้ซื้อ / customer | text |  |  |
| salewarranty_startdate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่เริ่มการให้รับประกันสินค้า / salewarranty_startdate | textDateTimeHMS |  |  |
| salewarranty_enddate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่สิ้นสุดการให้รับประกันสินค้า / salewarranty_enddate | textDateTimeHMS |  |  |
| saleinherit_passon | String | varchar(64) | NO |  |  | Inherit/Pass-onWarranty / saleinherit_passon | text |  |  |
| reservations_status | String | varchar(64) | NO |  | PRI | สถานะการจอง / reservations_status | select |  | opt: reservations_status |
| mat_costamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนของสินค้า / mat_costamount_before_vat | textNumber2p |  |  |
| serial_costamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนของserial / serial_costamount_before_vat | textNumber2p |  |  |
| inbound_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงการซื้อ / inbound_refdoctype | text |  |  |
| outbound_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงการขาย / outbound_refdoctype | text |  |  |
| extra_string3 | String | varchar(64) | NO |  |  | extra_string3 | text |  |  |
| extra_double1 | Double | decimal(21,5) | NO | 0.00000 |  | extra_double1 | textNumber2p |  |  |
| extra_double2 | Double | decimal(21,5) | NO | 0.00000 |  | extra_double2 | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| purchasewarrantyprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasewarrantyprofileCode | String | varchar(64) | NO |  |  | ประเภทการได้รับประกันสินค้า / purchasewarrantyprofile | text |  |  |
| purchasewarrantyprofileName | String | varchar(64) | NO |  |  |  |  |  |  |
| salewarrantyprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salewarrantyprofileCode | String | varchar(64) | NO |  |  | ประเภทการให้รับประกันสินค้า / salewarrantyprofile | text |  |  |
| salewarrantyprofileName | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(50) | NO |  |  | หน่วยน้ำหนัก / weightunit | text |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | สินค้า / material | text | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำserial / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขาย / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| current_storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| current_storagelocationCode | String | varchar(50) | NO |  | MUL | คลังสินค้าปัจจุบัน / current_storagelocation | text |  |  |
| current_storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| serialprofileCode | String | varchar(64) | NO |  |  | serialprofile / serialprofile | text | Y |  |
| serialprofileName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MFG_DATE` date, `HAVE_GUARANTEE` varchar(64), `SELL_DATE` date, `GUARANTEE_DURATION` decimal(10,0), `GUARANTEE_UNITOFTIME` varchar(64), `CUSTOMER_NAME` varchar(64), `CUSTOMER_ADDRESS` varchar(64), `CUSTOMER_TEL` varchar(64), `CUSTOMER_EMAIL` varchar(64), `MFG_BYID` decimal(10,0), `MFG_BYCODE` varchar(64), `MFG_BYNAME` varchar(64), `CUSTOMERID` decimal(10,0), `CUSTOMERCODE` varchar(64), `CUSTOMERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `INBOUNDDELIVERYCODE` varchar(64), `INBOUNDDELIVERYID` decimal(10,0), `INBOUNDDELIVERYNAME` varchar(64), `OUTBOUNDDELIVERYCODE` varchar(64), `OUTBOUNDDELIVERYNAME` varchar(64), `OUTBOUNDDELIVERYID` decimal(10,0), `EXTRA_STRING2` varchar(64), `EXTRA_STRING1` varchar(64), `UNITWEIGHTID` decimal(10,0), `UNITWEIGHTCODE` varchar(50), `UNITWEIGHTNAME` varchar(64)

index: UNIQUE PRIMARY(id
,MFG_DATE
,MFG_BYNAME
,MANUFACTURER
,RESERVATIONS_STATUS
) · serialnumber_currentstorage(CURRENT_STORAGELOCATIONCODE
) · serialnumber_currentstorageid(CURRENT_STORAGELOCATIONID
) · serialnumber_materialcode(MATERIALCODE
) · serialnumber_materialcode_serialcode_idx(MATERIALCODE
,SERIALCODE
) · serialnumber_materialid(MATERIALID
) · serialnumber_serialcode(SERIALCODE
) · serialnumber_serialstatus(SERIALSTATUS
) · UNIQUE serialnumberserialnumber_UIL(CODE
)

### PartnerItem — `serialnumberserialnumberpartneritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| partner_name | String | varchar(64) | NO |  |  | ชื่อผู้ซื้อ / partner_name | labelText |  |  |
| partner_code | String | varchar(64) | NO |  |  | รหัสผู้ซื้อ / partner_code | labelText |  |  |
| partner_address | String | varchar(64) | NO |  |  | ที่อยู่ผู้ซื้อ / partner_address | labelText |  |  |
| partner_contact | String | varchar(64) | NO |  |  | ติดต่อผู้ซื้อ / partner_contact | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SERIALNUMBERID` decimal(10,0), `STORAGELOCATION_TOCODE` varchar(64), `TRACKING_DATE` timestamp, `STORAGELOCATION_TONAME` varchar(64), `STORAGELOCATION_FROMID` decimal(10,0), `STORAGELOCATION_FROMNAME` varchar(64), `STORAGELOCATION_TOID` decimal(10,0), `STORAGELOCATION_FROMCODE` varchar(64), `REFDOCNO` varchar(64)

index: UNIQUE PRIMARY(SERIALNUMBERID
,DETAILORDERNO
) · UNIQUE SERIALNUMBER_UIL(SERIALNUMBERID
,DETAILORDERNO
)

### TrackingItem — `serialnumberserialnumbertrackingitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| tracking_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP | MUL | วันที่บันทึก / tracking_date | eba_textDateTimeHMS |  |  |
| refdocNo | String | varchar(64) | NO |  | MUL | เอกสารอ้างอิง / refdocNo | labelText |  |  |
| serialnumber_status_beforeupdate | String | varchar(50) | NO |  |  | สถานะ serial ก่อน update / serialnumber_status_beforeupdate | labelText |  |  |
| serialnumber_status_afterupdate | String | varchar(50) | NO |  |  | สถานะ serial หลัง update / serialnumber_status_afterupdate | labelText |  |  |
| reservations_status_beforeupdate | String | varchar(50) | NO |  |  | สถานะการจองก่อน update / reservations_status_beforeupdate | labelText |  |  |
| reservations_status_afterupdate | String | varchar(50) | NO |  |  | สถานะการจองหลัง update / reservations_status_afterupdate | labelText |  |  |
| actiontype | String | varchar(50) | NO |  |  | actiontype / actiontype | labelText |  |  |
| storagelocation_fromID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocation_fromCode | String | varchar(50) | NO |  |  | คลังต้นทาง / storagelocation_from | labelText |  |  |
| storagelocation_fromName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocation_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocation_toCode | String | varchar(50) | NO |  |  | คลังปลายทาง / storagelocation_to | labelText |  |  |
| storagelocation_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SERIALNUMBERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SERIALNUMBERID
,DETAILORDERNO
) · UNIQUE SERIALNUMBER_UIL(SERIALNUMBERID
,DETAILORDERNO
) · idx_sntk_serial_date(SERIALNUMBERID
,TRACKING_DATE
) · serialnumbertrackingitem_refdocno(REFDOCNO
) · serialnumbertrackingitem_txdate(TRACKING_DATE
)

### SerialCostItem — `serialnumberserialnumberserialcostitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ราคาสินค้าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| txdate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่บันทึก / txdate | eba_textDateTimeHMS |  |  |
| extra_string1 | String | varchar(64) | NO |  |  | extra_string1 | labelText |  |  |
| extra_string2 | String | varchar(64) | NO |  |  | extra_string2 | labelText |  |  |
| extra_string3 | String | varchar(64) | NO |  |  | extra_string3 | text |  |  |
| extra_double1 | Double | decimal(21,5) | NO | 0.00000 |  | extra_double1 | textNumber2p |  |  |
| extra_double2 | Double | decimal(21,5) | NO | 0.00000 |  | extra_double2 | textNumber2p |  |  |
| inbounddeliveryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| inbounddeliveryCode | String | varchar(64) | NO |  |  | เลขที่ใบรับสิ้นค้า / inbounddelivery | labelText |  |  |
| inbounddeliveryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SERIALNUMBERID` decimal(10,0)

index: UNIQUE PRIMARY(SERIALNUMBERID
,DETAILORDERNO
) · UNIQUE SERIALNUMBER_UIL(SERIALNUMBERID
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
business-documents type=Serialnumber
  standard
    states
    task-list
  business-document name=Serialnumber type=Serialnumber version=1
    states
    validation enable=true end-date=unbound start-date=26/04/2016 suspend=false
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
  business-document name=SN type=SN version=1
    states
    validation enable=true end-date=unbound start-date=26/04/2016 suspend=false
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
      init-attribute-member data-type=red.inf.serialnumber.serialnumber.SerialnumberModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_SERIALNUMBER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_SERIALNUMBER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

