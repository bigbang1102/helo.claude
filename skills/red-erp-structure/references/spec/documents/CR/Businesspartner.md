# Businesspartner — Business Partner / ลูกค้า/ผู้ขาย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BusinesspartnerFacade |
| โมดูล | CR |
| ตารางหลัก | `businesspartnerbusinesspartner` (UAT ~30 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `businesspartnerbusinesspartner` (UAT ~30 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสบริษัท* / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อบริษัท* / name | labelTextL | Y |  |
| usagestatus | String | varchar(20) | YES |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| reportname | String | varchar(64) | YES |  |  | ชื่อในรายงาน / reportname | text |  |  |
| business_industry | String | varchar(64) | NO |  |  | ประเภทธุรกิจ / business_industry | text |  |  |
| business_classification | String | varchar(64) | NO |  |  | ลักษณะธุรกิจ / business_classification | text | Y |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษีอากร* / taxid | text |  |  |
| phone | String | varchar(50) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| mobile | String | varchar(50) | YES |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | varchar(50) | NO |  |  | แฟกซ์ / fax | text |  |  |
| email | String | varchar(50) | YES |  |  | email / email | text | Y |  |
| address | String | text | YES |  |  | ที่อยู่* / address | textarea |  |  |
| zipcode | String | varchar(50) | YES |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| city | String | varchar(50) | YES |  |  | จังหวัด / city | text |  |  |
| country | String | varchar(50) | YES |  |  | ประเทศ / country | labelTextL |  |  |
| branchno | String | varchar(64) | NO |  |  | ลำดับที่สาขา* / branchno | text |  |  |
| branchname | String | varchar(64) | NO |  |  | ชื่อสาขา / branchname | text |  |  |
| iscustomer | Boolean | varchar(50) | NO |  |  | ลูกค้า / iscustomer | boolean |  |  |
| isvendor | Boolean | varchar(50) | NO |  |  | ผู้ขาย / isvendor | boolean |  |  |
| is_vatregistration | Boolean | char(1) | NO | N |  | จดทะเบียนภาษีมูลค่าเพิ่ม / is_vatregistration | boolean |  |  |
| facebook | String | varchar(64) | NO |  |  | facebook / facebook | text |  |  |
| lineid | String | varchar(64) | NO |  |  | lineid / lineid | text |  |  |
| twitter | String | varchar(64) | NO |  |  | twitter / twitter | text |  |  |
| instagram | String | varchar(64) | NO |  |  | instagram / instagram | text |  |  |
| social1 | String | varchar(64) | NO |  |  | social1 / social1 | text |  |  |
| social2 | String | varchar(64) | NO |  |  | social2 / social2 | text |  |  |
| social3 | String | varchar(64) | NO |  |  | social3 / social3 | text |  |  |
| standard_catalog | Boolean | char(1) | NO | N |  | standard_catalog / standard_catalog | boolean |  |  |
| sale_termofpayment | String | varchar(64) | NO |  |  | เทอมการชำระเงิน / sale_termofpayment | text |  |  |
| sale_creditterm | Double | decimal(21,5) | NO | 0.00000 |  | เครดิตเทอม / sale_creditterm | textNumber2p |  |  |
| begindate | Date | date | NO | 0000-00-00 |  | วันที่เริ่มติดต่อ / begindate | textDate |  |  |
| credit_check | Boolean | char(1) | NO | N |  | ตรวจสอบวงเงิน / credit_check | boolean |  |  |
| creditlimit | Double | varchar(64) | NO |  |  | วงเงินลูกค้า / creditlimit | textNumber2p |  |  |
| credituse_so | Double | varchar(64) | NO |  |  | วงเงินใช้ไป SaleOrder / credituse_so | textNumber2p |  |  |
| credituse_ob | Double | varchar(64) | NO |  |  | วงเงินใช้ไป Outbound / credituse_ob | textNumber2p |  |  |
| credituse_iv | Double | varchar(64) | NO |  |  | วงเงินใช้ไป Invoice / credituse_iv | textNumber2p |  |  |
| credit_balance | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินเครดิต / credit_balance | textNumber2p |  |  |
| purchase_termofpayment | String | varchar(64) | NO |  |  | เทอมการชำระเงิน / purchase_termofpayment | text |  |  |
| purchase_creditterm | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / purchase_creditterm | textNumber |  |  |
| witholdingtax_condition | String | varchar(64) | NO |  |  | การหักภาษีเงินได้หักณ.ที่จ่าย / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| tax_prefix | String | varchar(64) | YES |  |  | คำนำหน้าชื่อ* / tax_prefix | text | Y |  |
| tax_firstname | String | varchar(64) | YES |  |  | ชื่อ* / tax_firstname | text | Y |  |
| tax_lastname | String | varchar(64) | YES |  |  | นามสกุล   * / tax_lastname | text | Y |  |
| tax_building | String | varchar(64) | NO |  |  | อาคาร / tax_building | text |  |  |
| tax_room_number | String | varchar(64) | NO |  |  | ห้องเลขที่ / tax_room_number | text |  |  |
| tax_room_floor | String | varchar(64) | NO |  |  | ชั้นที่ / tax_room_floor | text |  |  |
| tax_house_village | String | varchar(64) | NO |  |  | หมู่บ้าน / tax_house_village | text |  |  |
| tax_house_number | String | varchar(64) | NO |  |  | เลขที่ / tax_house_number | text |  |  |
| tax_house_moo | String | varchar(64) | NO |  |  | หมู่ที่ / tax_house_moo | text |  |  |
| tax_alley | String | varchar(64) | NO |  |  | ตรอก/ซอย | text |  |  |
| tax_alley_intersection | String | varchar(64) | NO |  |  | แยก / tax_alley_intersection | text |  |  |
| tax_road | String | varchar(64) | NO |  |  | ถนน / tax_road | text |  |  |
| tax_subdistrict | String | varchar(64) | NO |  |  | ตำบล/แขวง / tax_subdistrict | text |  |  |
| tax_district | String | varchar(64) | NO |  |  | อำเภอ/เขต / tax_district | text |  |  |
| tax_city | String | varchar(64) | NO |  |  | จังหวัด / tax_city | text |  |  |
| tax_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / tax_zipcode | text |  |  |
| ext_str1 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 1(ตัวอักษร) / ext_str1 | text |  |  |
| ext_str2 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 2(ตัวอักษร) / ext_str2 | text |  |  |
| ext_str3 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 3(ตัวอักษร) / ext_str3 | text |  |  |
| ext_str4 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 4(ตัวอักษร) / ext_str4 | text |  |  |
| createby_salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createby_salepersonCode | String | varchar(64) | NO |  |  | พนักงานขายที่เปิดลูกค้า / createby_saleperson | text |  |  |
| createby_salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขายที่รับผิดชอบ / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| tax_district_ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| tax_district_Code | String | varchar(64) | NO |  |  | อำเภอ/เขต (อ้างอิง)* / tax_district_ | text | Y |  |
| tax_district_Name | String | varchar(64) | NO |  |  |  |  | Y |  |
| businesspartnertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnertypeCode | String | varchar(64) | NO |  |  | Business Partner Type* / businesspartnertype | text | Y |  |
| businesspartnertypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| tax_city_ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| tax_city_Code | String | varchar(64) | NO |  |  | จังหวัด (อ้างอิง)* / tax_city_ | text | Y |  |
| tax_city_Name | String | varchar(64) | NO |  |  |  |  | Y |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendortypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendortypeCode | String | varchar(64) | NO |  |  | รหัสประเภทผู้ขาย* / vendortypeCode | labelTextL |  |  |
| vendortypeName | String | varchar(64) | NO |  |  | ชื่อประเภทผู้ขาย* / vendortypeName | labelTextL |  |  |
| maincustomerkeyID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| maincustomerkeyCode | String | varchar(64) | NO |  |  | maincustomerkey / maincustomerkey | text |  |  |
| maincustomerkeyName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(64) | NO |  |  | รหัสกลุ่มผู้ขาย / vendorgroupCode | labelTextL |  |  |
| vendorgroupName | String | varchar(64) | NO |  |  | ชื่อกลุ่มผู้ขาย / vendorgroupName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| countryCode | String | varchar(64) | NO |  |  | รหัสประเทศ(อ้างอิง) / countryCode | labelTextL | Y |  |
| countryName | String | varchar(64) | NO |  |  | ชื่อประเทศ(อ้างอิง) / countryName | labelTextL | Y |  |
| customer_tolerancegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_tolerancegroupCode | String | varchar(64) | NO |  |  | Customer Tolerance / customer_tolerancegroup | text |  |  |
| customer_tolerancegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendor_tolerancegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendor_tolerancegroupCode | String | varchar(64) | NO |  |  | Vendor Tolerance / vendor_tolerancegroup | text |  |  |
| vendor_tolerancegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| tax_subdistrict_ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| tax_subdistrict_Code | String | varchar(64) | NO |  |  | ตำบล/แขวง (อ้างอิง)* / tax_subdistrict_ | text | Y |  |
| tax_subdistrict_Name | String | varchar(64) | NO |  |  |  |  | Y |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(64) | NO |  |  | รหัสประเภทลูกค้า / customertypeCode | labelTextL |  |  |
| customertypeName | String | varchar(64) | NO |  |  | ชื่อประเภทลูกค้า / customertypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `BUSINESSTYPE` varchar(50), `TAXNO` varchar(50), `SOCIALNO` varchar(50), `PROVIDENTNO` varchar(50), `address_NO` varchar(64), `address_MOO` varchar(64), `address_TROKSOI` varchar(64), `address_ROAD` varchar(64), `address_SUBDISTRICT` varchar(64), `address_DISTRICT` varchar(64), `address_PROVINCE` varchar(64), `address_POSTALCODE` varchar(64), `address_COUNTRY` varchar(64), `CREDITTERM` varchar(50), `DISCOUNTRATE` decimal(21,5), `DESCRIPTION` varchar(50), `TERMOFPAYMENT` decimal(10,0), `SALEMANID` decimal(10,0), `TXTYPE` varchar(50), `ROAD` varchar(50), `SUBTISTRICT` varchar(50), `DISTRICT` varchar(50), `SUBDISTRICT` varchar(64), `vendorsale` varchar(64), `SALEMANNAME` varchar(64), `REMOVESTATUS` varchar(64), `SALEMANCODE` varchar(64), `TXTYPE2` varchar(64), `ISHEADQUARTER` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `MAINCUSTOMERKEY` varchar(64)

index: UNIQUE PRIMARY(id
) · UNIQUE businesspartnerbusinesspartner_UIL(CODE
)

### CustomerContactItem — `businesspartnerbusinesspartnercustomercontactitem` (UAT ~18 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| contactname | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contactname | labelText |  |  |
| position | String | varchar(64) | NO |  |  | ตำแหน่ง / address | labelText |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel | labelText |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | varchar(64) | NO |  |  | แฟกซ์ / fax | text |  |  |
| working_hours | String | varchar(64) | NO |  |  | เวลาทำงาน / description | labelText |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text | Y |  |
| social_network | String | varchar(64) | NO |  |  | Social_Network / social_network | labelText |  |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่* / address | textarea |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | labelTextL |  |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | รหัสประเทศ(อ้างอิง) / countryCode | labelTextL | Y |  |
| countryName | String | varchar(64) | NO |  |  | ชื่อประเทศ(อ้างอิง) / countryName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `DESCRIPTION` varchar(64), `CUSTOMERCONTACTADDRESSID` decimal(10,0), `CUSTOMERCONTACTADDRESSCODE` varchar(64), `CUSTOMERCONTACTADDRESSNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### VendorContactItem — `businesspartnerbusinesspartnervendorcontactitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| contactname | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contactname | labelText |  |  |
| position | String | varchar(64) | NO |  |  | ตำแหน่ง / address | labelText |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel | labelText |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | varchar(64) | NO |  |  | แฟกซ์ / fax | text |  |  |
| working_hours | String | varchar(64) | NO |  |  | เวลาทำงาน / description | labelText |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text | Y |  |
| social_network | String | varchar(64) | NO |  |  | Social_Network / social_network | labelText |  |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่* / address | textarea |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | labelTextL |  |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | รหัสประเทศ(อ้างอิง) / countryCode | labelTextL | Y |  |
| countryName | String | varchar(64) | NO |  |  | ชื่อประเทศ(อ้างอิง) / countryName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `DESCRIPTION` varchar(64), `VENDORCONTACTADDRESSID` decimal(10,0), `VENDORCONTACTADDRESSCODE` varchar(64), `VENDORCONTACTADDRESSNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### BusinessplaceItem — `businesspartnerbusinesspartnerbusinessplaceitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vatbranch_code | String | varchar(64) | NO |  |  | สาขาที่* / vatbranch_code | labelText | Y |  |
| vatbranch_name | String | varchar(64) | NO |  |  | ชื่อสาขา* / vatbranch_name | labelText | Y |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่* / address | textarea |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | labelTextL |  |  |
| phone | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | varchar(64) | NO |  |  | แฟกซ์ / fax | text |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text | Y |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | รหัสประเทศ(อ้างอิง) / countryCode | labelTextL | Y |  |
| countryName | String | varchar(64) | NO |  |  | ชื่อประเทศ(อ้างอิง) / countryName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### ShiptoItem — `businesspartnerbusinesspartnershiptoitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| shiptoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| shiptoCode | String | varchar(64) | NO |  |  | ผู้รับสินค้า / shipto | labelText |  |  |
| shiptoName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### ShippingpointItem — `businesspartnerbusinesspartnershippingpointitem` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่* / address | textarea |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| good_receiving_hours | String | varchar(64) | NO |  |  | เวลารับสินค้า | labelText |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel | labelText |  |  |
| customershippingID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customershippingCode | String | varchar(64) | NO |  |  | สถานที่ส่งสินค้า / customershipping | labelText |  |  |
| customershippingName | String | varchar(64) | NO |  |  |  |  |  |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `SHIPPINGPOINT_NAME` varchar(64), `SHIPPINGPOINT_CITY` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### BilltoItem — `businesspartnerbusinesspartnerbilltoitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| billtoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| billtoCode | String | varchar(64) | NO |  |  | ออกใบกำกับภาษีในนาม / billto | labelText |  |  |
| billtoName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### PayerItem — `businesspartnerbusinesspartnerpayeritem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| payerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payerCode | String | varchar(64) | NO |  |  | ผู้ชำระเงิน* / payer | labelText | Y |  |
| payerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### PayeeItem — `businesspartnerbusinesspartnerpayeeitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | ผู้รับชำระเงิน / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### BankItem — `businesspartnerbusinesspartnerbankitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| bookno | String | varchar(64) | NO |  |  | เลขที่บัญชีธนาคาร* / bookno | labelText | Y |  |
| bookname | String | varchar(64) | NO |  |  | ชื่อบัญชีธนาคาร / bookname | labelText |  |  |
| booktype | String | varchar(64) | NO |  |  | ประเภทบัญชี / booktype | labelText |  |  |
| branch | String | varchar(64) | NO |  |  | สาขา / branch | labelText |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | ธนาคาร / bank | labelText |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### ReceiveItem — `businesspartnerbusinesspartnerreceiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| receive_method | String | varchar(64) | NO |  |  | วิธีการรับเงินของบริษัท / receive_method | select |  | opt: receive_method |
| account_number | String | varchar(64) | NO |  |  | เลขที่บัญชี / account_number | labelText |  |  |
| bank_brach | String | varchar(64) | NO |  |  | สาขาธนาคาร / bank_brach | labelText |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | ธนาคาร / bank | labelText |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### PaymentItem — `businesspartnerbusinesspartnerpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| payment_method | String | varchar(64) | NO |  |  | วิธีการจ่ายเงินของบริษัท / payment_method | select |  | opt: payment_method |
| account_number | String | varchar(64) | NO |  |  | เลขที่บัญชี / account_number | labelText |  |  |
| bank_brach | String | varchar(64) | NO |  |  | สาขาธนาคาร / bank_brach | labelText |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | ธนาคาร / bank | labelText |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
,DETAILORDERNO
)

### AttachItem — `businesspartnerbusinesspartnerattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUSINESSPARTNER_UIL(BUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUSINESSPARTNERID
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
business-documents type=Businesspartner
  standard
    states
    task-list
  business-document name=Businesspartner type=Businesspartner version=1
    validation enable=true end-date=unbound start-date=01/11/2013 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.businesspartner.businesspartner.BusinesspartnerModel
        attribute hiddentype=hide name=sale_termofpayment
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerCustomerContactItemModel name=CustomerContactItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerVendorContactItemModel name=VendorContactItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerBusinessplaceItemModel name=BusinessplaceItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerShiptoItemModel name=ShiptoItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerShippingpointItemModel name=ShippingpointItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerBilltoItemModel name=BilltoItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerPayerItemModel name=PayerItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerPayeeItemModel name=PayeeItem
        attributes class-name=red.inf.businesspartner.businesspartner.BusinesspartnerBankItemModel name=BankItem
    init-attribute
      init-attribute-member data-type=red.inf.businesspartner.businesspartner.BusinesspartnerModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_BUSINESSPARTNER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_BUSINESSPARTNER`, `GEN_GGW_002_CreateBusinesspartner`, `GEN_GGW_KYC_003_CreateBusinesspartner`, `GEN_GGW_P_Edit_CustomerInfo_updateBusinesspartner`, `GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate`, `GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo`, `SD_Autocreate_Businesspartner_from_RoomRequest`, `autocreate_businesspartner`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartner_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  businesspartnerbusinesspartner A , businesspartnertypebusinesspartnertype B, vendorgroupvendorgroup E, customergroupcustomergroup C, salemansaleman D WHERE  A.SALEMANID = D.ID AND  A.CUSTOMERGROUPID = C.ID AND  A.BUSINESSPARTNERTYPEID = B.ID AND  A.VENDORGROUPID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartner_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartner_L.jrxml`

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneraddressbookitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.businesspartnerID  FROM  businesspartnerbusinesspartneraddressbookitem A  WHERE BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneraddressbookitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneraddressbookitem_L.jrxml`

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeeitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.businesspartnerID  FROM  businesspartnerbusinesspartneralternativepayeeitem A , businesspartnerbusinesspartner B WHERE  A.ALTERNATIVEPAYEEID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeeitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeeitem_L.jrxml`

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.businesspartnerID  FROM  businesspartnerbusinesspartneralternativepayeritem A , businesspartnerbusinesspartner B WHERE  A.ALTERNATIVEPAYERID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeritem_L.jrxml`

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartnerbankbookitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.businesspartnerID  FROM  businesspartnerbusinesspartnerbankbookitem A , booktypebooktype C, bankbank B WHERE  A.BOOKTYPEID = C.ID AND  A.BANKID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartnerbankbookitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartnerbankbookitem_L.jrxml`

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartnercontactitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.businesspartnerID  FROM  businesspartnerbusinesspartnercontactitem A , positionposition B WHERE  A.POSITIONID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartnercontactitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartnercontactitem_L.jrxml`

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartner_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartner_L.jrxml`

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartner_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/businesspartner/form/businesspartner/businesspartner/businesspartnerbusinesspartner_L.jrxml`

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneraddressbookitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BUSINESSPARTNERID  FROM  businesspartnerbusinesspartneraddressbookitem A  WHERE BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneraddressbookitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneraddressbookitem_L.jrxml`

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeeitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BUSINESSPARTNERID  FROM  businesspartnerbusinesspartneralternativepayeeitem A , businesspartnerbusinesspartner B WHERE  A.ALTERNATIVEPAYEEID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeeitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeeitem_L.jrxml`

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BUSINESSPARTNERID  FROM  businesspartnerbusinesspartneralternativepayeritem A , businesspartnerbusinesspartner B WHERE  A.ALTERNATIVEPAYERID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartneralternativepayeritem_L.jrxml`

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartnerbankbookitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BUSINESSPARTNERID  FROM  businesspartnerbusinesspartnerbankbookitem A , booktypebooktype C, bankbank B WHERE  A.BOOKTYPEID = C.ID AND  A.BANKID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartnerbankbookitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartnerbankbookitem_L.jrxml`

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartnercontactitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BUSINESSPARTNERID  FROM  businesspartnerbusinesspartnercontactitem A , positionposition B WHERE  A.POSITIONID = B.ID AND BUSINESSPARTNERID=$P{masterid}
```

### `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartnercontactitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/businesspartner/report/businesspartner/businesspartner/businesspartnerbusinesspartnercontactitem_L.jrxml`

