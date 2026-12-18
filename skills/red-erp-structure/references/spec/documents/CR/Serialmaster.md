# Serialmaster — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SerialmasterFacade |
| โมดูล | CR |
| ตารางหลัก | `serialmasterserialmaster` (UAT ~- แถว) |
| รุ่นย่อย (businessdocumentextend) | SMT,Serialmaster |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `serialmasterserialmaster` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัส / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | labelTextL | Y |  |
| serialcode | String | (ไม่มีคอลัมน์) |  |  |  | serialcode / serialcode | labelTextL | Y |  |
| serialstatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะของserial / serialstatus | text | Y |  |
| serialbarcode | String | (ไม่มีคอลัมน์) |  |  |  | serialbarcode / serialbarcode | text | Y |  |
| createtime | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่สร้างserial / createtime | textDateTimeHMS |  |  |
| manufacturer | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ผลิต / manufacturer | text |  |  |
| manufactured_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่ผลิตสินค้า / manufactured_date | textDateTimeHMS |  |  |
| expire_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่หมดอายุสินค้า / expire_date | textDateTimeHMS |  |  |
| purchasetime | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่ซื้อสินค้า / purchasetime | textDateTimeHMS |  |  |
| purchasewarranty_startdate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่เริ่มได้รับประกันสินค้า / purchasewarranty_startdate | textDateTimeHMS |  |  |
| purchasewarranty_enddate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่สิ้นสุดได้รับประกันสินค้า / purchasewarranty_enddate | textDateTimeHMS |  |  |
| purchaseinherit_passon | String | (ไม่มีคอลัมน์) |  |  |  | Inherit/Pass-onWarranty / purchaseinherit_passon | text |  |  |
| saledate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่ขายสินค้า / saledate | textDateTimeHMS |  |  |
| customer | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ซื้อ / customer | text |  |  |
| salewarranty_startdate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่เริ่มการให้รับประกันสินค้า / salewarranty_startdate | textDateTimeHMS |  |  |
| salewarranty_enddate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่สิ้นสุดการให้รับประกันสินค้า / salewarranty_enddate | textDateTimeHMS |  |  |
| saleinherit_passon | String | (ไม่มีคอลัมน์) |  |  |  | Inherit/Pass-onWarranty / saleinherit_passon | text |  |  |
| purchasewarrantyprofileID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchasewarrantyprofileCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการได้รับประกันสินค้า / purchasewarrantyprofile | text |  |  |
| purchasewarrantyprofileName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| salewarrantyprofileID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| salewarrantyprofileCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการให้รับประกันสินค้า / salewarrantyprofile | text |  |  |
| salewarrantyprofileName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| outbounddeliveryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| outbounddeliveryCode | String | (ไม่มีคอลัมน์) |  |  |  | เอกสารการขายสินค้า / outbounddelivery | text |  |  |
| outbounddeliveryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| inbounddeliveryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| inbounddeliveryCode | String | (ไม่มีคอลัมน์) |  |  |  | เอกสารการรับสินค้า / inbounddelivery | text |  |  |
| inbounddeliveryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | text | Y |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |
| createbyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createbyCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้จัดทำserial / createby | text |  |  |
| createbyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ขาย / businesspartner | text |  |  |
| businesspartnerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| serialprofileID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |
| serialprofileCode | String | (ไม่มีคอลัมน์) |  |  |  | serialprofile / serialprofile | text | Y |  |
| serialprofileName | String | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |

### PartnerItem — `serialmasterserialmasterpartneritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| partner_name | String | varchar(250) | NO |  |  | ชื่อผู้ซื้อ / partner_name | labelText |  |  |
| partner_code | String | varchar(250) | NO |  |  | รหัสผู้ซื้อ / partner_code | labelText |  |  |
| partner_address | String | varchar(250) | NO |  |  | ที่อยู่ผู้ซื้อ / partner_address | labelText |  |  |
| partner_contact | String | varchar(250) | NO |  |  | ติดต่อผู้ซื้อ / partner_contact | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SERIALMASTERID` decimal(10,0)

index: UNIQUE PRIMARY(SERIALMASTERID
,DETAILORDERNO
) · UNIQUE SERIALMASTER_UIL(SERIALMASTERID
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
business-documents type=Serialmaster
  standard
    states
    task-list
  business-document name=Serialmaster type=Serialmaster version=1
    states
    validation enable=true end-date=unbound start-date=14/07/2017 suspend=false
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
      init-attribute-member data-type=red.inf.serialmaster.serialmaster.SerialmasterModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_SERIALMASTER
  business-document name=SMT type=SMT version=1
    states
    validation enable=true end-date=unbound start-date=14/07/2017 suspend=false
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
      init-attribute-member businessdocument-from=SPF data-type=red.inf.serialmaster.serialmaster.SerialmasterModel documenttype-from=Serialprofile inittype=many2one item-from=Master
        attribute data-to=serialstatus data-type=java.lang.String default-value=1 isGroup=false
        attribute data-from=manufacturer data-to=manufacturer data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerID data-to=businesspartnerID data-type=java.lang.Integer isGroup=false
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=ID data-to=serialprofileID data-type=java.lang.Integer isGroup=false
        attribute data-from=code data-to=serialprofileCode data-type=java.lang.String isGroup=false
        attribute data-from=name data-to=serialprofileName data-type=java.lang.String isGroup=false
        init-attribute-display
          attribute caption=รหัส fieldname=code
          attribute caption=ชื่อ fieldname=name
          attribute caption=ประเภท fieldname=serialprofiletype
          attribute caption=ผู้ผลิต fieldname=manufacturer
          attribute caption=รหัสผู้ขาย fieldname=businesspartnerCode
          attribute caption=สถานะ fieldname=usagestatus
    init-attribute
      init-attribute-member data-type=red.inf.serialmaster.serialmaster.SerialmasterModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_SERIALMASTER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_32_02_16_Create_Serial_By_Mat_List`, `GEN_CR_INITIAL_SERIALMASTER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

