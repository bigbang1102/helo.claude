# Shippingmethod — ShippingMethod / ShippingMethod

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ShippingmethodFacade |
| โมดูล | CR |
| ตารางหลัก | `shippingmethodshippingmethod` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `shippingmethodshippingmethod` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  | ID / id | labelText |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสวิธีการจัดส่ง / name | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อวิธีการจัดส่ง / name | labelTextL | Y |  |
| name_en | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อวิธีการจัดส่ง EN / address | text |  |  |
| usagestatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะการใช้งาน / usagestatus | select | Y | opt: usagestatus |
| create_by | String | (ไม่มีคอลัมน์) |  |  |  | สร้างโดย / create_by | text |  |  |
| create_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | สร้างเมื่อ / create_date | textDateTimeHMS |  |  |
| modify_by | String | (ไม่มีคอลัมน์) |  |  |  | แก้ไขโดย / modify_by | text |  |  |
| modify_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | แก้ไขเมื่อ / modify_date | textDateTimeHMS |  |  |
| version | Integer | (ไม่มีคอลัมน์) |  |  |  | Version / version | textNumber |  |  |
| active | String | (ไม่มีคอลัมน์) |  |  |  | Active / active | select |  | opt: active |
| delivery_date | Integer | (ไม่มีคอลัมน์) |  |  |  | จำนวนวันที่จัดส่ง / delivery_date | textNumber |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | textarea |  |  |
| is_default | String | (ไม่มีคอลัมน์) |  |  |  | ค่าเริ่มต้น / is_default | select |  | opt: is_default |
| shippingtype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการจัดส่ง / shippingtype | select |  | opt: shippingtype |
| is_insurance | String | (ไม่มีคอลัมน์) |  |  |  | มีค่าประกันสินค้า / is_insurance | select |  | opt: is_insurance |
| name_l3 | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อวิธีการจัดส่ง L3 / name_l3 | text |  |  |
| name_l4 | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อวิธีการจัดส่ง L4 / name_l4 | text |  |  |
| owner_use_only | String | (ไม่มีคอลัมน์) |  |  |  | ใช้เฉพาะ Owner เท่านั้น / owner_use_only | select |  | opt: owner_use_only |
| businessentityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businessentityCode | String | (ไม่มีคอลัมน์) |  |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| ms_branch_ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| ms_branch_Code | String | (ไม่มีคอลัมน์) |  |  |  | สาขา / ms_branch_ | text |  |  |
| ms_branch_Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| weightunitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| weightunitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับน้ำหนัก / weightunit | text |  |  |
| weightunitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| deliverytypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| deliverytypeCode | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบจัดส่งสินค้า / deliverytype | text |  |  |
| deliverytypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| carrierID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| carrierCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ให้บริการ / carrier | text |  |  |
| carrierName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### ShippingratesItem — `shippingmethodshippingmethodshippingratesitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| weight | Double | (ไม่มีคอลัมน์) |  |  |  | น้ำหนักสูงสุด(กรัม) / weight | eba_labelNumber2pR |  |  |
| shipping_cost | Double | (ไม่มีคอลัมน์) |  |  |  | ค่าจัดส่ง / shipping_cost | eba_labelNumber2pR |  |  |
| shipping_cost_out_region | Double | (ไม่มีคอลัมน์) |  |  |  | ค่าจัดส่ง นอกเขต / shipping_cost_out_region | eba_labelNumber2pR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | textarea |  |  |
| width | Double | (ไม่มีคอลัมน์) |  |  |  | กว้าง / width | eba_labelNumber2pR |  |  |
| length_value | Double | (ไม่มีคอลัมน์) |  |  |  | ยาว / length_value | eba_labelNumber2pR |  |  |
| height | Double | (ไม่มีคอลัมน์) |  |  |  | สูง / height | eba_labelNumber2pR |  |  |
| condition_of_service | String | (ไม่มีคอลัมน์) |  |  |  | เงื่อนไขการให้บริการ / condition_of_service | labelText |  |  |
| id | Long | (ไม่มีคอลัมน์) |  |  |  | ID / id | labelText |  |  |
| create_by | String | (ไม่มีคอลัมน์) |  |  |  | สร้างโดย / create_by | text |  |  |
| create_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | สร้างเมื่อ / create_date | textDateTimeHMS |  |  |
| modify_by | String | (ไม่มีคอลัมน์) |  |  |  | แก้ไขโดย / modify_by | text |  |  |
| modify_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | แก้ไขเมื่อ / modify_date | textDateTimeHMS |  |  |
| version | Integer | (ไม่มีคอลัมน์) |  |  |  | Version / version | textNumber |  |  |
| active | String | (ไม่มีคอลัมน์) |  |  |  | Active / active | select |  | opt: active |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รายการ / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### FeeItem — `shippingmethodshippingmethodfeeitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสินค้า / amount | eba_labelNumber2pR |  |  |
| cost | Double | (ไม่มีคอลัมน์) |  |  |  | ค่าบริการ / cost | eba_labelNumber2pR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รายการ / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### AccountItem — `shippingmethodshippingmethodaccountitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymentmethodID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| paymentmethodCode | String | (ไม่มีคอลัมน์) |  |  |  | วิธีการชำระเงิน / paymentmethod | labelText |  |  |
| paymentmethodName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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

