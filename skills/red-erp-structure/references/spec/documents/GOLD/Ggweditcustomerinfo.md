# Ggweditcustomerinfo — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GgweditcustomerinfoFacade |
| โมดูล | GOLD |
| ตารางหลัก | `ggweditcustomerinfoggweditcustomerinfo` (UAT ~0 แถว) |
| ใช้ใน BP | GEN_GGW_Edit_CustomerInfo |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `ggweditcustomerinfoggweditcustomerinfo` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | text | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | text | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | text | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | text | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | text | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | text | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | text | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | text | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | labelNumberR |  |  |
| name | String | text | YES |  |  | ggweditcustomerinfo / Ggweditcustomerinfo | labelTextL | Y |  |
| usagestatus | String | text | YES |  |  | สถานะการใช้งาน / usagestatus | select | Y | opt: usagestatus |
| business_industry | String | text | NO |  |  | ประเภทธุรกิจ / business_industry | text |  |  |
| business_classification | String | text | NO |  |  | ลักษณะธุรกิจ / business_classification | text |  |  |
| taxid | String | text | YES |  |  | เลขประจำตัวผู้เสียภาษีอากร / taxid | text | Y |  |
| phone | String | text | YES |  |  | เบอร์โทรศัพท์ / phone | labelTextL | Y |  |
| mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | text | NO |  |  | แฟกซ์ / fax | text |  |  |
| email | String | text | YES |  |  | email / email | labelTextL | Y |  |
| branchno | String | text | YES |  |  | ลำดับที่สาขา / branchno | text | Y |  |
| branchname | String | text | NO |  |  | ชื่อสาขา / branchname | text |  |  |
| iscustomer | Boolean | char(1) | NO | N |  | ลูกค้า / iscustomer | boolean |  |  |
| isvendor | Boolean | char(1) | NO | N |  | ผู้ขาย / isvendor | boolean |  |  |
| is_vatregistration | Boolean | char(1) | NO | N |  | จดทะเบียนภาษีมูลค่าเพิ่ม / is_vatregistration | boolean |  |  |
| address | String | text | YES |  |  | ที่อยู่ / address | textarea | Y |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| city | String | text | NO |  |  | จังหวัด / city | text |  |  |
| country | String | text | NO |  |  | ประเทศ / country | text |  |  |
| sale_creditterm | Double | decimal(21,5) | NO | 0.00000 |  | เครดิตเทอม / sale_creditterm | textNumber2p |  |  |
| purchase_creditterm | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / purchase_creditterm | textNumber |  |  |
| tax_prefix | String | text | NO |  |  | คำนำหน้าชื่อ / tax_prefix | text | Y |  |
| tax_firstname | String | text | NO |  |  | ชื่อ / tax_firstname | text | Y |  |
| tax_lastname | String | text | NO |  |  | นามสกุล    / tax_lastname | text | Y |  |
| tax_building | String | text | NO |  |  | อาคาร / tax_building | text |  |  |
| tax_room_number | String | text | NO |  |  | ห้องเลขที่ / tax_room_number | text |  |  |
| tax_room_floor | String | text | NO |  |  | ชั้นที่ / tax_room_floor | text |  |  |
| tax_house_village | String | text | NO |  |  | หมู่บ้าน / tax_house_village | text |  |  |
| tax_house_number | String | text | NO |  |  | เลขที่ / tax_house_number | text |  |  |
| tax_house_moo | String | text | NO |  |  | หมู่ที่ / tax_house_moo | text |  |  |
| tax_alley | String | text | NO |  |  | ตรอก/ซอย | text |  |  |
| tax_alley_intersection | String | text | NO |  |  | แยก / tax_alley_intersection | text |  |  |
| tax_road | String | text | NO |  |  | ถนน / tax_road | text |  |  |
| tax_subdistrict | String | text | NO |  |  | ตำบล/แขวง / tax_subdistrict | text |  |  |
| tax_district | String | text | NO |  |  | อำเภอ/เขต / tax_district | text |  |  |
| tax_city | String | text | NO |  |  | จังหวัด / tax_city | text |  |  |
| tax_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / tax_zipcode | text |  |  |
| tax_district_ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| tax_district_Code | String | varchar(64) | NO |  |  | อำเภอ/เขต (อ้างอิง) / tax_district_ | text | Y |  |
| tax_district_Name | String | text | NO |  |  |  |  | Y |  |
| businesspartnertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnertypeCode | String | varchar(64) | NO |  |  | Business Partner Type / businesspartnertype | text | Y |  |
| businesspartnertypeName | String | text | NO |  |  |  |  | Y |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | text | NO |  |  |  |  |  |  |
| tax_city_ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| tax_city_Code | String | varchar(64) | NO |  |  | จังหวัด (อ้างอิง) / tax_city_ | text | Y |  |
| tax_city_Name | String | text | NO |  |  |  |  | Y |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | text | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | text | NO |  |  | ชื่อลูกค้า / businesspartnerName | labelTextL | Y |  |
| vendortypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendortypeCode | String | varchar(64) | NO |  |  | ประเภทผู้ขาย* / vendortype | text |  |  |
| vendortypeName | String | text | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | text | NO |  |  |  |  |  |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(64) | NO |  |  | กลุ่มผู้ขาย / vendorgroup | text |  |  |
| vendorgroupName | String | text | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | ประเทศ(อ้างอิง) / country | text |  |  |
| countryName | String | text | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | text | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | text | NO |  |  |  |  |  |  |
| tax_subdistrict_ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| tax_subdistrict_Code | String | varchar(64) | NO |  |  | ตำบล/แขวง (อ้างอิง) / tax_subdistrict_ | text | Y |  |
| tax_subdistrict_Name | String | text | NO |  |  |  |  | Y |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(64) | NO |  |  | ประเภทลูกค้า* / customertype | text |  |  |
| customertypeName | String | text | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE ggweditcustomerinfoggweditcustomerinfo_UIL(TXNO
)

### CustomerContactItem — `ggweditcustomerinfoggweditcustomerinfocustomercontactitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| contactname | String | varchar(250) | YES |  |  | ชื่อผู้ติดต่อ / contactname | labelText | Y |  |
| position | String | varchar(250) | NO |  |  | ตำแหน่ง / position | labelText |  |  |
| tel | String | varchar(250) | NO |  |  | เบอร์โทรศัพท์ / tel | labelText |  |  |
| mobile | String | varchar(250) | NO |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | varchar(250) | NO |  |  | แฟกซ์ / fax | text |  |  |
| working_hours | String | varchar(250) | NO |  |  | เวลาทำงาน / working_hours | labelText |  |  |
| email | String | varchar(250) | NO |  |  | email / email | labelTextL | Y |  |
| social_network | String | varchar(250) | NO |  |  | Social_Network / social_network | labelText |  |  |
| address | String | varchar(250) | NO |  |  | ที่อยู่ / address | textarea | Y |  |
| city | String | varchar(250) | NO |  |  | จังหวัด / city | text |  |  |
| zipcode | String | varchar(250) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | varchar(250) | NO |  |  | ประเทศ / country | text |  |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(250) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(250) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(250) | NO |  |  | ประเทศ(อ้างอิง) / country | text |  |  |
| countryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWEDITCUSTOMERINFOID` decimal(10,0)

index: UNIQUE GGWEDITCUSTOMERINFO_UIL(GGWEDITCUSTOMERINFOID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWEDITCUSTOMERINFOID
,DETAILORDERNO
)

### AttachItem — `ggweditcustomerinfoggweditcustomerinfoattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(250) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(250) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(250) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWEDITCUSTOMERINFOID` decimal(10,0)

index: UNIQUE GGWEDITCUSTOMERINFO_UIL(GGWEDITCUSTOMERINFOID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWEDITCUSTOMERINFOID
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

