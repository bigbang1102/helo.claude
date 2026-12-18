# Saleorder — saleorder / ใบสั่งขาย (SO)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SaleorderFacade |
| โมดูล | SD |
| ตารางหลัก | `saleordersaleorder` (UAT ~26 แถว) |
| รุ่นย่อย (businessdocumentextend) | QSO,SO,Saleorder |
| ใช้ใน BP | API_CAPP_VENDOR_SO_AR1_RV, API_CAPP_VENDOR_SO_AR1_RV_NEW, API_GOLDX_CUSTOMER_SO_AR1, API_GOLDX_CUSTOMER_SO_AR1_RV_NEW, API_GoldTrade_SO_AR1, API_GoldTrade_SO_AR1_NEW, API_GoldTrade_SO_AR7, API_GoldTrade_SO_AR7_NEW, API_MatchOrder_SO_AR1, API_MatchOrder_SO_AR1_NEW, API_SD_002_SaleOrder, API_SD_002_SaleOrder_Deposit, API_SD_002_SaleOrder_Deposit_NEW, API_SD_002_SaleOrder_Deposit_dealer, API_SD_002_SaleOrder_Deposit_dealer_NEW, GEN_SD_001, QUICK_SD_002_SALEORDER |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `saleordersaleorder` (UAT ~26 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(25) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  | MUL | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| user_define_status | String | varchar(20) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(20) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  | MUL | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล / extra_discount_value | text |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | textarea |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_profit | String | varchar(64) | NO |  |  | ปันส่วนรายได้ / distribute_profit | select |  | opt: distribute_profit |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้าตามใบกำกับภาษี / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้าตามใบกำกับภาษี / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| shipment_type | String | varchar(64) | NO |  |  | วิธีการส่งของ / shipment_type | select |  | opt: shipment_type |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| shippingpoint_name | String | varchar(64) | NO |  |  | ชื่อสถานที่บริษัทออกของ / shippingpoint_name | text |  |  |
| shippingpoint_address | String | varchar(64) | NO |  |  | ที่อยู่สถานที่ส่งสินค้า / shippingpoint_address | textarea |  |  |
| shippingpoint_city | String | varchar(64) | NO |  |  | จังหวัดสถานที่ส่งสินค้า / shippingpoint_city | text |  |  |
| shippingpoint_country | String | varchar(80) | NO |  |  | ประเทศสถานที่ส่งสินค้า / shippingpoint_country | text |  |  |
| shippingpoint_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์สถานที่ส่งสินค้า / shippingpoint_zipcode | text |  |  |
| customer_address | String | text | NO |  |  | ที่อยู่จัดส่งคู่ค้า / customer_address | textarea |  |  |
| customer_city | String | varchar(80) | NO |  |  | จังหวัดจัดส่งคู่ค้า / customer_city | text |  |  |
| customer_country | String | varchar(80) | NO |  |  | ประเทศ จัดส่งคู่ค้า / customer_country | text |  |  |
| customer_zipcode | String | varchar(80) | NO |  |  | รหัสไปรษณ์ จัดส่งคู่ค้า / customer_zipcode | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงิน / cur_amount | textNumber2p |  |  |
| cur_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามสกุลเงิน / cur_discount_amount | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษีตามสกุลเงิน / cur_netamount_before_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_vat_amount | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / cur_netamount_after_vat | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| txdatetime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่เวลาเอกสาร / txdatetime | textDateTimeHMS |  |  |
| point_discount | Double | decimal(21,5) | YES |  |  | ส่วนลดคะแนน / point_discount | textNumber2p |  |  |
| all_point | Integer | decimal(10,0) | YES |  |  | คะแนนทั้งหมดก่อนหน้า / all_point | textNumber |  |  |
| use_point | Integer | decimal(10,0) | YES |  |  | คะแนนใช้ครั้งนี้ / use_point | textNumber |  |  |
| marketting_type | Integer | decimal(10,0) | NO | 0 |  | ประเภทรายการส่งเสริมการขาย / marketting_type | select |  | opt: marketting_type |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |
| promotion_discount_value | String | varchar(64) | NO |  |  | ส่วนลดรายการส่งเสริมการขาย (ระบุ) / promotion_discount_value | text |  |  |
| gain_point | Integer | decimal(10,0) | NO | 0 |  | ยอดคะแนนที่ได้รับ / gain_point | textNumber |  |  |
| expire_date | Date | date | NO |  |  | วันที่หมดอายุ / expire_date | textDate |  |  |
| point_discount_value | String | varchar(64) | NO |  |  | ส่วนลดจากการใช้คะแนน (ระบุ) / point_discount_value | text |  |  |
| pos_variablegroupsave | String | varchar(64) | YES |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(64) | YES |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| company_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองแท่งขายออก 96.5 / company_sellprice | textNumber2p |  |  |
| company_buyprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองรูปพรรณรับซื้อคืน 96.5 / company_buyprice | textNumber2p |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(25) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(25) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทคู่ค้า / businesspartner_type | text |  |  |
| open_contract_fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียมเปิดสัญญา / open_contract_fee | textNumber2p |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  | MUL | รหัสพนักงานขาย / salepersonCode | labelTextL |  |  |
| salepersonName | String | varchar(64) | NO |  | MUL | ชื่อพนักงานขาย / salepersonName | labelTextL |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| customer_shippingID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_shippingCode | String | varchar(64) | NO |  |  | ชื่อสถานที่ลูกค้ารับของ / customer_shipping | text |  |  |
| customer_shippingName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotion_pointID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| promotion_pointCode | String | varchar(64) | NO |  |  | Promotion ใช้คะแนน / promotion_point | text |  |  |
| promotion_pointName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / promotion | text | Y |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotion_receive_pointID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| promotion_receive_pointCode | String | varchar(64) | NO |  |  | Promotion สะสมคะแนน / promotion_receive_point | text |  |  |
| promotion_receive_pointName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  | MUL | รหัสคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  | MUL | ลูกค้าตามใบกำกับภาษี / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| maincustomerkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| maincustomerkeyCode | String | varchar(250) | NO |  |  | ลูกค้าหลัก / maincustomerkey | text |  |  |
| maincustomerkeyName | String | varchar(250) | NO |  |  |  |  |  |  |
| memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| memberCode | String | varchar(64) | NO |  |  | ข้อมูลสมาชิก / member | text |  |  |
| memberName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| taxinvoiceinfoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoiceinfoCode | String | varchar(64) | NO |  |  | ข้อมูลลูกค้า / taxinvoiceinfo | text |  |  |
| taxinvoiceinfoName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | รหัสนิติบุคคล / businessentityCode | labelTextL |  |  |
| businessentityName | String | varchar(255) | YES |  |  | ชื่อนิติบุคคล / businessentityName | labelTextL |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| rebateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rebateCode | String | varchar(64) | NO |  |  | รูปแบบคำนวณคะแนนสะสม / rebate | text |  |  |
| rebateName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(25) | NO |  | MUL | ประเภทรายการ / movementtype | text | Y |  |
| movementtypeName | String | varchar(64) | NO |  | MUL |  |  | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  | MUL | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  | MUL |  |  | Y |  |
| campaignID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| campaignCode | String | varchar(64) | NO |  |  | รายการ Campaign / campaign | text |  |  |
| campaignName | String | varchar(64) | NO |  |  |  |  |  |  |
| marketingchanelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketingchanelCode | String | varchar(64) | NO |  |  | ช่องทางการตลาด / marketingchanel | text |  |  |
| marketingchanelName | String | varchar(64) | NO |  |  |  |  |  |  |
| present_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| present_toCode | String | varchar(64) | NO |  |  | เสนอ / present_to | text |  |  |
| present_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / costcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มการขาย / salegroup | text | Y |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `PROFIT_ASSIGNMENT` varchar(64), `DOCUMENTTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `DELIVERY_UNIT_AMOUNT` decimal(21,5), `import_status` char(1), `IMPORT_TIMESTAMP` timestamp, `dayend_status` char(1), `check_ob_order` char(1), `SEND_STATUS` char(1), `NOTI_STATUS` char(1)

index: UNIQUE PRIMARY(id
) · saleorder_branchcode_idx(BRANCHCODE
) · saleorder_branchname_idx(BRANCHNAME
) · saleorder_businesspartnercode_idx(BUSINESSPARTNERCODE
) · saleorder_flow_refdocno_idx(FLOW_REFDOCNO
) · saleorder_index_branchname(BRANCHNAME
) · saleorder_index_createbyname(CREATEBYNAME
) · saleorder_index_duedate(DUEDATE
) · saleorder_index_partner(BUSINESSPARTNERNAME
) · saleorder_index_status(STATUS
) · saleorder_index_txdate(TXDATE
) · saleorder_index_txtype(TXTYPE
) · saleorder_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · saleorder_movementtypecode_idx(MOVEMENTTYPECODE
) · saleorder_movementtypename_idx(MOVEMENTTYPENAME
) · saleorder_refdocdate_idx(REFDOCDATE
) · saleorder_refdocno_idx(REFDOCNO
) · saleorder_salepersonCode_idx(SALEPERSONCODE
) · saleorder_salepersonname_idx(SALEPERSONNAME
) · saleorder_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · UNIQUE saleordersaleorder_UIL(TXNO
)

### MaterialItem — `saleordersaleordermaterialitem` (UAT ~34 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| delivery_document_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยเอกสาร / delivery_document_unit | eba_labelNumber2pR |  |  |
| delivery_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับตามหน่วยเอกสาร / delivery_value | eba_labelNumber2pR |  |  |
| delivery_unit_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับตามหน่วยstock / delivery_unit_amount | eba_labelNumber2pR |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามนโยบาย / policy_price | eba_labelNumber2pR |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามนโยบาย / policy_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | varchar(64) | NO |  |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| selling_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสำหรับคำนวณภาษี / selling_base_price | eba_labelNumber2pR |  |  |
| redemption_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / redemption_base_price | eba_labelNumber2pR |  |  |
| reference_base_price | String | varchar(64) | NO |  |  | เลขที่อ้างอิงราคาสำหรับคำนวณภาษี / reference_base_price | labelText |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  | หน่วยนับต้นทุน / base_cost_unit | eba_labelNumberR |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย SO / so_cost_per_unit | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber2pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| delivery_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยstock / delivery_unit | eba_labelNumber2pR |  |  |
| delivery_unit2 | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยstock2 / delivery_unit2 | eba_labelNumber2pR |  |  |
| delivery_document_unit2 | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยเอกสาร(หน่วยนับรอง) / delivery_document_unit2 | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการส่งสินค้า / delivery_status | labelText |  | opt: delivery_status |
| return_status | String | varchar(64) | NO |  |  | สถานะการคืนสินค้า / return_status | labelText |  |  |
| billing_status | String | varchar(64) | NO |  |  | สถานะตั้งเจ้าหนี้ / billing_status | labelText |  |  |
| billing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตั้งหนี้ / billing_amount | eba_labelNumber2pR |  |  |
| deposit_status | String | varchar(64) | NO |  |  | สถานะการจ่ายเงินล่วงหน้า/เงินมัดจำ / deposit_status | labelText |  |  |
| deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินจ่ายล่วงหน้า/เงินมัดจำ / deposit_amount | eba_labelNumber2pR |  |  |
| is_asset | String | varchar(64) | NO |  |  | เป็นสินทรัพย์หรือไม่ / is_asset | labelText |  |  |
| status_asset | String | varchar(64) | NO |  |  | สถานะการทำทรัพย์สิน / status_asset | labelText |  |  |
| ref_orderkey | Integer | decimal(10,0) | YES |  |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| check_tolerance | String | varchar(64) | NO |  |  | ตรวสอบ tolerance / check_tolerance | select |  | opt: check_tolerance |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่ส่ง / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `VAT_BUSINESSPARTNER_NAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(64), `BUSINESSPARTNERNAME` varchar(64), `ENDUSER_NETAMOUNT_BEFORE_VAT` decimal(21,5), `BASE_GP_PRICE` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
) · idx_saleorder_materialid(MATERIALID
)

### PaymentItem — `saleordersaleorderpaymentitem` (UAT ~15 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(เปอร์เซนต์) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| is_settlement | String | varchar(64) | NO |  |  | settlement / is_settlement | labelText |  |  |
| arap_status | String | varchar(64) | NO |  |  | สถานะ / arap_status | labelText |  |  |
| arap_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตั้งหนี้ / arap_amount | eba_labelNumber2pR |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย SO / so_cost_per_unit | eba_labelNumber2pR |  |  |
| colletion_category | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / colletion_category | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `VAT_VALUE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `AR2_STATUS` char(1), `VOUCHERCODE` varchar(250), `THIRDPARTY_BUSINESSPARTNERID` decimal(10,0), `VOUCHERNAME` varchar(250), `RECEIVEMETHODID` decimal(10,0), `RECEIVABLEID` decimal(10,0), `SERIAL_VOUCHER` varchar(50), `ISSUEBANKID` decimal(10,0), `RECEIVABLENAME` varchar(250), `RECEIVEMETHODNAME` varchar(250), `PAYMEDIUM_TYPE` varchar(250), `CREDITCARDTYPECODE` varchar(250), `RECEIVABLECODE` varchar(250), `CREDITCARDTYPENAME` varchar(250), `PAYMEDIUM_CODE` varchar(50), `THIRDPARTY_BUSINESSPARTNERNAME` varchar(250), `ISSUEBANKCODE` varchar(250), `ISSUEBANKNAME` varchar(250), `PROMOTION` varchar(50), `PAYMEDIUM_DATE` date, `PAYMENTCARDCODE` varchar(250), `CREDITCARDTYPEID` decimal(10,0), `PAYMENTCARDNAME` varchar(250), `THIRDPARTY_BUSINESSPARTNERCODE` varchar(250), `RECEIVEMETHODCODE` varchar(250), `CASH_IN` decimal(21,5), `PAYMENTCARDID` decimal(10,0), `VOUCHERID` decimal(10,0)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### ReceiveItem — `saleordersaleorderreceiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่รับเงิน / วันที่เช็ค / paymedium_date | labelDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| cash_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดรับ / cash_in | eba_labelNumber2pR |  |  |
| creditcardno | String | varchar(50) | NO |  |  | เลขที่บัตรเครดิต / creditcardno | labelText |  |  |
| promotion | String | varchar(64) | NO |  |  | โปรโมชั่นบัตรเครดิต / promotion | labelText |  |  |
| serial_voucher | String | varchar(64) | NO |  |  | เลขที่บัตรกำนัล / serial_voucher | labelText |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivableID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivableCode | String | varchar(64) | NO |  |  | ลูกหนี้การค้า / receivable | labelText |  |  |
| receivableName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentcardCode | String | varchar(64) | NO |  |  | ประเภทบัตรเครดิต | labelText |  |  |
| paymentcardName | String | varchar(64) | NO |  |  |  |  |  |  |
| creditcardtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| creditcardtypeCode | String | varchar(64) | NO |  |  | ชนิดบัตรเครดิต / creditcardtype | labelText |  |  |
| creditcardtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| issuebankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| issuebankCode | String | varchar(64) | NO |  |  | ธนาคารผู้ออกบัตร / issuebank | labelText |  |  |
| issuebankName | String | varchar(64) | NO |  |  |  |  |  |  |
| voucherID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| voucherCode | String | varchar(64) | NO |  |  | ชนิดบัตรกำนัล / voucher_type | labelText |  |  |
| voucherName | String | varchar(64) | NO |  |  |  |  |  |  |
| thirdparty_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| thirdparty_businesspartnerCode | String | varchar(64) | NO |  |  | บริษัทผู้รับชำระเงินแทน / thirdparty_businesspartner | labelText |  |  |
| thirdparty_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `PROFITCENTERID` decimal(10,0), `PROFITCENTERNAME` varchar(250), `DISTRIBUTE_VALUE` varchar(80), `DISTRIBUTE_AMOUNT` decimal(21,5), `PROFITCENTERCODE` varchar(250)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### MaterialPackageItem — `saleordersaleordermaterialpackageitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| delivery_document_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยเอกสาร / delivery_document_unit | eba_labelNumber2pR |  |  |
| delivery_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับตามหน่วยเอกสาร / delivery_value | eba_labelNumber2pR |  |  |
| delivery_unit_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับตามหน่วยstock / delivery_unit_amount | eba_labelNumber2pR |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามนโยบาย / policy_price | eba_labelNumber2pR |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามนโยบาย / policy_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| selling_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสำหรับคำนวณภาษี / selling_base_price | eba_labelNumber2pR |  |  |
| redemption_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / redemption_base_price | eba_labelNumber2pR |  |  |
| reference_base_price | String | varchar(64) | NO |  |  | เลขที่อ้างอิงราคาสำหรับคำนวณภาษี / reference_base_price | labelText |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| delivery_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยstock / delivery_unit | eba_labelNumber2pR |  |  |
| delivery_unit2 | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยstock2 / delivery_unit2 | eba_labelNumber2pR |  |  |
| delivery_document_unit2 | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยเอกสาร(หน่วยนับรอง) / delivery_document_unit2 | eba_labelNumber2pR |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  | หน่วยนับต้นทุน / base_cost_unit | eba_labelNumberR |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย SO / so_cost_per_unit | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber2pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการส่งสินค้า / delivery_status | labelText |  | opt: delivery_status |
| return_status | String | varchar(64) | NO |  |  | สถานะการคืนสินค้า / return_status | labelText |  |  |
| billing_status | String | varchar(64) | NO |  |  | สถานะตั้งเจ้าหนี้ / billing_status | labelText |  |  |
| billing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตั้งหนี้ / billing_amount | eba_labelNumber2pR |  |  |
| deposit_status | String | varchar(64) | NO |  |  | สถานะการจ่ายเงินล่วงหน้า/เงินมัดจำ / deposit_status | labelText |  |  |
| deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินจ่ายล่วงหน้า/เงินมัดจำ / deposit_amount | eba_labelNumber2pR |  |  |
| is_asset | String | varchar(64) | NO |  |  | เป็นสินทรัพย์หรือไม่ / is_asset | labelText |  |  |
| status_asset | String | varchar(64) | NO |  |  | สถานะการทำทรัพย์สิน / status_asset | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| check_tolerance | String | varchar(64) | NO |  |  | ตรวสอบ tolerance / check_tolerance | select |  | opt: check_tolerance |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่ส่ง / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `REF_ORDERKEY` decimal(10,0), `REMAIN_QUANTITY` decimal(21,5), `PLAN_DELIVERY_DATE` date, `DELIVERY_PLACE` varchar(80), `PLAN_QUANTITY` decimal(21,5)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### DeliveryItem — `saleordersaleorderdeliveryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plan_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้า / plan_quantity | eba_labelNumber2pR |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| delivery_place | String | varchar(64) | NO |  |  | สถานที่ส่งสินค้า / delivery_place | labelText |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการส่งสินค้า / delivery_status | labelText |  | opt: delivery_status |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | สินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่ส่ง / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `VAT_RATE` decimal(21,5), `VAT_AMOUNT` decimal(21,5), `ARAP_AMOUNT` decimal(21,5), `SO_COST_PER_UNIT` decimal(21,5), `REMARK` varchar(250), `AMOUNT` decimal(21,5), `ARAP_STATUS` varchar(80), `DUEDATE` date, `DESCRIPTION` varchar(250), `COLLETION_CATEGORY` varchar(80), `INSTALMENT` decimal(10,0), `NETAMOUNT_BEFORE_VAT` decimal(21,5), `IS_SETTLEMENT` varchar(80)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### PromotionItem — `saleordersaleorderpromotionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / promotion | text | Y |  |
| promotionName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MATERIALID` decimal(10,0), `SERIALNUMBER` varchar(50), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250), `STATUS_SERIALNUMBER` varchar(80)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### SerialNumberItem — `saleordersaleorderserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `SERIALNUMBERCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `VAT_AMOUNT` decimal(21,5), `STORAGELOCATIONID` decimal(10,0), `ASSETSNAME` varchar(250), `FLOW_REFDETAILORDERNO` varchar(80), `ASSETSID` decimal(10,0), `PRICE_PER_UNIT` decimal(21,5), `STORAGELOCATIONCODE` varchar(250), `NETAMOUNT_BEFORE_VAT` decimal(21,5), `QUANTITY` decimal(21,5), `EXTRA_DISCOUNT_AMOUNT` decimal(21,5), `ITEMCATEGORYID` decimal(10,0), `VAT_VALUE` varchar(80), `FLOW_REFDOCNO` varchar(50), `STORAGELOCATIONNAME` varchar(250), `DISCOUNT_AMOUNT` decimal(21,5), `STATUS` varchar(80), `ITEMCATEGORYCODE` varchar(250), `BOOK_VALUE` decimal(21,5), `REMARK` varchar(250), `FLOW_REFDOCTYPE` varchar(30), `NETAMOUNT_AFTER_VAT` decimal(21,5), `ITEMCATEGORYNAME` varchar(250), `AMOUNT` decimal(21,5), `DISCOUNT_VALUE` varchar(80), `ASSETSCODE` varchar(250)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### AssetItem — `saleordersaleorderassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| book_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปัจจุบัน / book_value | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `BATCHNUMBERNAME` varchar(250), `STOCKSTATUSID` decimal(10,0), `DEPOSIT_STATUS` varchar(80), `PREVOIUS_DISCOUNT_AMOUNT` decimal(21,5), `ORDER_UNIT2NAME` varchar(250), `DELIVERY_VALUE` decimal(21,5), `BILLING_AMOUNT` decimal(21,5), `PRICE_REFERENCE` varchar(80), `FIFO_COST_PER_UNIT` decimal(21,5), `TOLERANCE_QUANTITY_GAIN_UNIT` decimal(21,5), `STATUS_ASSET` varchar(80), `SELLING_BASE_PRICE` decimal(21,5), `TOLERANCE_QUANTITY_LOSS_PERCENT` decimal(21,5), `BRANCHCODE` varchar(250), `RETURN_STATUS` varchar(80), `STOCKTYPENAME` varchar(250), `HANDLING_QUANTITY` decimal(21,5), `TOLERANCE_QUANTITY_GAIN_PERCENT` decimal(21,5), `PREVIOUS_DISCOUNT_VALUE_PER_UNIT` decimal(21,5), `DELIVERY_UNIT` decimal(21,5), `TAG_PRICE` decimal(21,5), `TOLERANCE_QUANTITY_LOSS_UNIT` decimal(21,5), `LIFO_COST_PER_UNIT` decimal(21,5), `BATCHNUMBERCODE` varchar(250), `BATCHNUMBERID` decimal(10,0), `BRANCHID` decimal(10,0), `DEPARTMENTNAME` varchar(250), `NETAMOUNT_BEFORE_EXTRA_DISCOUNT` decimal(21,5), `REFERENCE_BASE_PRICE` varchar(50), `TAG_PRICE_REFERENCE` varchar(80), `POLICY_PRICE` decimal(21,5), `MATERIAL_CATEGORYCODE` varchar(250), `DISCOUNT_REFERENCE` varchar(80), `BILLING_STATUS` varchar(80), `ADJUST_AFTER_VAT` decimal(21,5), `ORDER_UNITCODE` varchar(250), `SO_COST_PER_UNIT` decimal(21,5), `POLICY_DISCOUNT` decimal(21,5), `MA_COST_PER_UNIT` decimal(21,5), `STOCKSTATUSNAME` varchar(250), `BRANCHNAME` varchar(250), `CHECK_TOLERANCE` varchar(250), `HANDLING_UNITID` decimal(10,0), `COST_PER_UNIT` decimal(21,5), `STOCKTYPEID` decimal(10,0), `DELIVERY_DOCUMENT_UNIT2` decimal(21,5), `MATERIAL_CATEGORYID` decimal(10,0), `DEPARTMENTCODE` varchar(250), `WEIGHT_UNITCODE` varchar(250), `REFERENCE_PRICE_REFERENCE` varchar(80), `DEPARTMENTID` decimal(10,0), `MATERIAL_CATEGORYNAME` varchar(250), `ADJUST_VAT` decimal(21,5), `BASE_COST_PRICE` decimal(21,5), `BASE_COST_UNITCODE` varchar(250), `WEIGHT_UNITNAME` varchar(250), `BASE_COST_UNITNAME` varchar(250), `DELIVERY_UNIT2` decimal(21,5), `HANDLING_UNITNAME` varchar(250), `VAT_BASE` decimal(21,5), `DELIVERY_UNIT_AMOUNT` decimal(21,5), `QUANTITY2` decimal(21,5), `ORDER_UNIT2CODE` varchar(250), `ORDER_UNITNAME` varchar(250), `WEIGHT` decimal(21,5), `BASE_COST_UNITID` decimal(10,0), `ORDER_UNITID` decimal(10,0), `IS_ASSET` varchar(80), `ORDER_UNIT2ID` decimal(10,0), `TOTAL_DISCOUNT_PER_UNIT` decimal(21,5), `DEPOSIT_AMOUNT` decimal(21,5), `ADJUST_BEFORE_VAT` decimal(21,5), `REFERENCE_PRICE` decimal(21,5), `ST_COST_PER_UNIT` decimal(21,5), `BASE_COST_QUANTITY` decimal(21,5), `DISCOUNT_VALUE_PER_UNIT` decimal(21,5), `WEIGHT_UNITID` decimal(10,0), `DELIVERY_STATUS` varchar(80), `DELIVERY_DOCUMENT_UNIT` decimal(21,5), `REDEMPTION_BASE_PRICE` decimal(21,5), `HANDLING_UNITCODE` varchar(250), `COST_AMOUNT` decimal(21,5), `EXTRA_DISCOUNT_PER_UNIT` decimal(21,5), `STOCKSTATUSCODE` varchar(250), `STOCKTYPECODE` varchar(250)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### DistributeprofitcenterItem — `saleordersaleorderdistributeprofitcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / costcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `ATTACHFILETYPECODE` varchar(250), `ATTACHFILETYPEID` decimal(10,0), `ATTACHFILETYPENAME` varchar(250), `DESCRIPTION` varchar(250), `ATTACHFILE` varchar(250)

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

### AttachItem — `saleordersaleorderattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALEORDERID
,DETAILORDERNO
) · UNIQUE SALEORDER_UIL(SALEORDERID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Saleordercur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Saleorderextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Saleordercur_discount_amount(){_setValue_From_Field('cur_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Saleordervat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Saleorderdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Saleorderprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Saleordercur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Saleordercur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Saleordernetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Saleorderamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Saleordercur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Saleorderduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Saleordernetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*calculate*/function SaleorderPaymentItemSaleorderPaymentItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number((getValueMAT('updateMaster', 'vat_type')=="0")?0:(((_getValue_From_Field('amount')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0)))));}

/*calculate*/function SaleorderPaymentItemSaleorderPaymentItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('amount')*1.0)-((_get_Round_Number((getValueMAT('updateMaster', 'vat_type')=="0")?0:(((_getValue_From_Field('amount')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0)))))*1.0)));}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitID(){_setValue_From_Field('base_cost_unitID', FURMULA);}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItemextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number((_getValue_From_Field('amount')*1.0)-((_get_Round_Number((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)));}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_value(){_setValue_From_Field('discount_value', _get_Round_Number(((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))).indexOf("%")<0?((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))):((((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))).substr(0,((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-(_getValue_From_Field('discount_amount')*1.0)))*1.0)));}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitCode(){_setValue_From_Field('base_cost_unitCode', FURMULA);}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitName(){_setValue_From_Field('base_cost_unitName', FURMULA);}

/*calculate*/function SaleorderMaterialPackageItemSaleorderMaterialPackageItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?(_getValue_From_Field('netamount_before_vat')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*calculate*/function SaleorderAssetItemSaleorderAssetItemamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)));}

/*calculate*/function SaleorderAssetItemSaleorderAssetItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function SaleorderAssetItemSaleorderAssetItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function SaleorderAssetItemSaleorderAssetItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function SaleorderAssetItemSaleorderAssetItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*calculate*/function SaleorderDistributeprofitcenterItemSaleorderDistributeprofitcenterItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Saleordernetamount_after_vat(); }catch(Exception){}try {Saleordercur_netamount_after_vat(); }catch(Exception){}try {Saleorderdiscount_amount(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitName(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemdiscount_amount(); }catch(Exception){}try {Saleordercur_discount_amount(); }catch(Exception){}try {SaleorderDistributeprofitcenterItemSaleorderDistributeprofitcenterItemdistribute_amount(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemvat_amount(); }catch(Exception){}try {SaleorderPaymentItemSaleorderPaymentItemnetamount_before_vat(); }catch(Exception){}try {Saleordernetamount_before_vat(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitID(); }catch(Exception){}try {SaleorderPaymentItemSaleorderPaymentItemvat_amount(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemvat_amount(); }catch(Exception){}try {Saleordercur_amount(); }catch(Exception){}try {Saleorderprevoius_discount_amount(); }catch(Exception){}try {Saleorderduedate(); }catch(Exception){}try {Saleorderamount(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemnetamount_after_vat(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_value(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemnetamount_after_vat(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemnetamount_before_vat(); }catch(Exception){}try {Saleordercur_netamount_before_vat(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitCode(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemamount(); }catch(Exception){}try {Saleorderextra_discount_amount(); }catch(Exception){}try {Saleordercur_vat_amount(); }catch(Exception){}try {SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemextra_discount_amount(); }catch(Exception){}try {Saleordervat_amount(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.amount'){Saleordercur_amount();Saleorderamount();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Saleordercur_vat_amount();Saleordervat_amount();}if(field == 'updateMaster.txDate'){Saleorderduedate();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Saleordercur_discount_amount();Saleorderdiscount_amount();}if(field == 'DeleteItemFormMaterialPackageItem.amount'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemextra_discount_amount();}if(field == 'DeleteItemFormMaterialPackageItem.vat_value'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemvat_amount();SaleorderMaterialPackageItemSaleorderMaterialPackageItemnetamount_after_vat();}if(field == 'DeleteItemFormDistributeprofitcenterItem.distribute_value'){SaleorderDistributeprofitcenterItemSaleorderDistributeprofitcenterItemdistribute_amount();}if(field == 'DeleteItemFormPaymentItem.vat_rate'){SaleorderPaymentItemSaleorderPaymentItemvat_amount();SaleorderPaymentItemSaleorderPaymentItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Saleorderextra_discount_amount();}if(field == 'DeleteItemFormAssetItem.discount_value'){SaleorderAssetItemSaleorderAssetItemamount();SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemdiscount_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormAssetItem.quantity'){SaleorderAssetItemSaleorderAssetItemamount();SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemdiscount_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialPackageItem.quantity'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_value();SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_amount();}if(field == 'DeleteItemFormPaymentItem.amount'){SaleorderPaymentItemSaleorderPaymentItemvat_amount();SaleorderPaymentItemSaleorderPaymentItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();Saleordernetamount_after_vat();Saleordercur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();Saleordernetamount_after_vat();Saleordercur_netamount_after_vat();}if(field == 'DeleteItemFormAssetItem.vat_value'){SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'updateMaster.exchange_rate'){Saleordercur_vat_amount();Saleordercur_discount_amount();Saleordercur_amount();Saleordercur_netamount_before_vat();Saleordercur_netamount_after_vat();}if(field == 'updateMaster.credit_term'){Saleorderduedate();}if(field == 'DeleteItemFormAssetItem.extra_discount_amount'){SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormAssetItem.price_per_unit'){SaleorderAssetItemSaleorderAssetItemamount();SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemdiscount_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Saleordercur_netamount_before_vat();Saleordernetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Saleorderprevoius_discount_amount();}if(field == 'DeleteItemFormMaterialPackageItem.price_per_unit'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_value();SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();Saleordernetamount_after_vat();Saleordercur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialPackageItem.netamount_before_vat'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemvat_amount();SaleorderMaterialPackageItemSaleorderMaterialPackageItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_value'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();Saleordernetamount_after_vat();Saleordercur_netamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialPackageItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDistributeprofitcenterItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialPackageItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributeprofitcenterItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){SaleorderMaterialItemSaleorderMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SaleorderPaymentItemSaleorderPaymentItemnetamount_before_vat(); }catch(Exception){}try {SaleorderPaymentItemSaleorderPaymentItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){SaleorderPaymentItemSaleorderPaymentItemvat_amount();SaleorderPaymentItemSaleorderPaymentItemnetamount_before_vat();}if(field == 'updateMaster.amount'){SaleorderPaymentItemSaleorderPaymentItemvat_amount();SaleorderPaymentItemSaleorderPaymentItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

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

/*RecalMaster*/function recal(field) {if(field=='all'){try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemvat_amount(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemextra_discount_amount(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_value(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitName(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemnetamount_after_vat(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitCode(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItembase_cost_unitID(); }catch(Exception){}try {SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.amount'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemextra_discount_amount();}if(field == 'updateMaster.quantity'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_value();SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_amount();}if(field == 'updateMaster.price_per_unit'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_value();SaleorderMaterialPackageItemSaleorderMaterialPackageItemdiscount_amount();}if(field == 'updateMaster.vat_value'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemvat_amount();SaleorderMaterialPackageItemSaleorderMaterialPackageItemnetamount_after_vat();}if(field == 'updateMaster.netamount_before_vat'){SaleorderMaterialPackageItemSaleorderMaterialPackageItemvat_amount();SaleorderMaterialPackageItemSaleorderMaterialPackageItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SaleorderAssetItemSaleorderAssetItemdiscount_amount(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemvat_amount(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemnetamount_after_vat(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemnetamount_before_vat(); }catch(Exception){}try {SaleorderAssetItemSaleorderAssetItemamount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){SaleorderAssetItemSaleorderAssetItemamount();SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemdiscount_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SaleorderAssetItemSaleorderAssetItemamount();SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemdiscount_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SaleorderAssetItemSaleorderAssetItemamount();SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemdiscount_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){SaleorderAssetItemSaleorderAssetItemvat_amount();SaleorderAssetItemSaleorderAssetItemnetamount_before_vat();SaleorderAssetItemSaleorderAssetItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SaleorderDistributeprofitcenterItemSaleorderDistributeprofitcenterItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){SaleorderDistributeprofitcenterItemSaleorderDistributeprofitcenterItemdistribute_amount();} 
 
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
business-documents type=Saleorder
  standard
    states
    task-list
  business-document name=Saleorder type=Saleorder version=1
    validation enable=true end-date=unbound start-date=01/11/2010 suspend=false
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
      init-attribute-member data-type=red.inf.saleorder.saleorder.SaleorderModel inittype=one2one
        attribute data-to=officerCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
    states
    hidden
      attribute-member data-type=red.inf.saleorder.saleorder.SaleorderModel
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attribute hiddentype=hide name=external_refdocno
        attribute hiddentype=hide name=external_refdocdate
        attributes class-name=red.inf.saleorder.saleorder.SaleorderMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAttachItemModel name=AttachItem
  business-document comment=active2ARC name=SO type=SO version=1
    validation enable=true end-date=unbound start-date=01/11/2010 suspend=false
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
      init-attribute-member data-type=red.inf.saleorder.saleorder.SaleorderModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_SALEORDER
    init-value
      init-attribute-member
        attributes class-name=red.inf.saleorder.saleorder.SaleorderMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=delivery_status process-expression=1
          attribute data-type=java.lang.String name=billing_status process-expression=1
          attribute data-type=java.lang.String name=deposit_status process-expression=1
          attribute data-type=java.lang.String name=status_asset process-expression=1
          attribute data-type=java.lang.String name=return_status process-expression=0
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDeliveryItemModel name=DeliveryItem
          attribute data-type=java.lang.String name=delivery_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_010
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=arap_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_012
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.saleorder.saleorder.SaleorderModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.saleorder.saleorder.SaleorderMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAssetItemModel name=AssetItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderReceiveItemModel name=ReceiveItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAttachItemModel name=AttachItem
  business-document name=QSO type=QSO version=1
    validation enable=true end-date=unbound start-date=01/11/2010 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.saleorder.saleorder.SaleorderMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=delivery_status process-expression=1
          attribute data-type=java.lang.String name=billing_status process-expression=1
          attribute data-type=java.lang.String name=deposit_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderReceiveItemModel name=ReceiveItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderMaterialPackageItemModel name=MaterialPackageItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAssetItemModel name=AssetItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.saleorder.saleorder.SaleorderModel inittype=one2one
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QSO-01"
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QSO-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ QSO_P_001_InitialSaleorder
    init-attribute
      init-attribute-member businessdocument-from=QQT data-type=red.inf.saleorder.saleorder.SaleorderModel documenttype-from=Quotationquick inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String isGroup=false process-expression="n"
        attribute data-to=tracking_status data-type=java.lang.String isGroup=false process-expression="create"
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=businesspartner_taxid data-to=businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_branch data-to=businesspartner_vatbranch data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_tel data-to=businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_address data-to=businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_city data-to=businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_country data-to=businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_zipcode data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_city data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_taxid data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_branch data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_address data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_city data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_country data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_zipcode data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_tel data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-from=contact_addressbook_name data-to=contact_addressbook_name data-type=java.lang.String isGroup=false
        attribute data-from=contact_position data-to=contact_position data-type=java.lang.String isGroup=false
        attribute data-from=contact_addressbook_tel data-to=contact_addressbook_tel data-type=java.lang.String isGroup=false
        attribute data-from=contact_addressbook_address data-to=contact_addressbook_address data-type=java.lang.String isGroup=false
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="Y"
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-SO-01"
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QSO-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ QSO_P_001_InitialSaleorder
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attribute caption=ชื่อลูกค้า fieldname=businesspartnerName
          attribute caption=เลขที่คุมเอกสาร fieldname=doc_control_no
          attribute caption=ถึงลูกค้า fieldname=tocustomer_remark
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ชื่อสินค้า fieldname=material_description
            attribute caption=จำนวน fieldname=quantity
            attribute caption=มูลค่า fieldname=netamount_after_vat
            attribute caption=มูลค่าที่ใช้ไป fieldname=used_amount
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.saleorder.saleorder.SaleorderMaterialItemModel
          attribute data-to=quantity data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"quantity"}-$ITEM.{"used_quantity"}
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"used_quantity"})*$ITEM.{"price_per_unit"}
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-to=netamount_before_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"used_quantity"}))
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"used_quantity"})))*0.07
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"used_quantity"}))+(($ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"used_quantity"})))*0.07)
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=vat_base data-to=vat_base data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=return_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=billing_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=deposit_status data-type=java.lang.String isGroup=false process-expression=1
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.getString("branchCode")==null?"":$M.getString("branchCode")
          attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$M.getString("departmentCode")==null?"":$M.getString("departmentCode")
          attribute data-from=stocktypeCode data-to=stocktypeCode data-type=java.lang.String isGroup=false
          attribute data-to=storagelocationCode data-type=java.lang.String isGroup=false process-expression=$M.getString("storagelocationCode")==null?"":$M.getString("storagelocationCode")
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.saleorder.saleorder.SaleorderModel
        attributes class-name=red.inf.saleorder.saleorder.SaleorderMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderReceiveItemModel name=ReceiveItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderMaterialPackageItemModel name=MaterialPackageItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAssetItemModel name=AssetItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.saleorder.saleorder.SaleorderAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`API_MatchOrder_LOAD_SO_UNDO`, `BTNC_01_03_03_Load_SO_From_IB`, `F_11_01_So_Update_Receive_unit`, `F_11_01_So_Update_Receive_unit_PO`, `F_11_01_So_Update_Receive_unit_PO_Undo`, `F_11_02_So_Update_RevertReceive_unit`, `F_11_02_So_Update_RevertReceive_unit_UNDO`, `F_19_12_01_GX_CREATE_GPS`, `GEN_FI_P_STATUS2_SO_AR2`, `GEN_FI_P_STATUS2_SO_AR2_UNDO`, `GEN_FI_P_STATUS2_SO_AR7`, `GEN_FI_P_STATUS2_SO_AR7_UNDO`, `GEN_GGW_NETTING_002_CREATESO`, `GEN_PC_P_Update_SO_MaterialItem_from_AR1`, `GEN_PC_P_Update_SO_MaterialItem_from_AR1_UNDO`, `GEN_PC_P_Update_SO_MaterialItem_from_AR2`, `GEN_PC_P_Update_SO_MaterialItem_from_AR2_UNDO`, `GEN_PC_P_Update_SO_PaymentItem_from_AR2`, `GEN_PC_P_Update_SO_PaymentItem_from_AR2_UNDO`, `GEN_SD_INITIAL_SALEORDER`, `GEN_SD_P_Update_SO_MaterialItem_from_AR2`, `GEN_SD_SO_AfterCreate`, `GEN_SD_UPDATE_SO_DeliveryStatus`, `GEN_SD_UPDATE_SO_Settlement`, `GoldTrade_LOAD_SO_AR7`, `Load_SO_From_API_SO`, `QAR_P_004_UpdateSO`, `QAR_P_005_RevertSO`, `QSO_P_001_InitialSaleorder`, `QSO_P_001_Initial_SO`, `QSO_P_003_setTolerance`, `QSTX_P_005_RevertSO`, `SS_Delete_ItemSaleorder_From_Soupchangetable`, `SS_Undo_Update_Saleorder_By_Posrv`, `SS_Update_AfterCreate_Saleorder`, `SS_Update_Amount_Saleorder_From_Saleorderupdate`, `SS_Update_Append_Saleorder_From_Saleorderupdate`, `SS_Update_Append_Saleorder_From_Soupchangetable`, `SS_Update_Cancel_Saleorder_From_Saleorderupdate`, `SS_Update_Saleorder_By_Posrv`, `SS_Update_Saleorder_By_RV`, `SS_Update_Saleorder_From_Rvvoid`, `SS_Update_Saleorder_From_Saleorderupdate`, `SS_Update_Saleorder_PaymentStatus_From_Rv`, `undo_SaleOrder_importstatus`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

