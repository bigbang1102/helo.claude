# Outbounddelivery — outbounddelivery / ใบส่งสินค้า (OUTBOUNDDELIVERY)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | OutbounddeliveryFacade |
| โมดูล | SD |
| ตารางหลัก | `outbounddeliveryoutbounddelivery` (UAT ~44 แถว) |
| รุ่นย่อย (businessdocumentextend) | OB,OB5,OTBD205,OTBD206,OTBD207,OTBD405,OTBD406,OTBD407,Outbounddelivery |
| ใช้ใน BP | API_PC_001_INB, API_PC_002_INB2, API_PC_002_INB2_2, API_PC_002_INB2_2_NEW, API_PC_002_INB2_NEW, API_SD_002_SaleOrder, API_SD_003_OUB, API_SD_003_OUB2, API_SD_003_OUB2_NEW, API_SD_003_OUB_Deposit, API_SD_003_OUB_Deposit_NEW, API_SD_003_OUB_Deposit_dealer, API_SD_003_OUB_Deposit_dealer_NEW, API_SD_004_OUB_Return, API_SD_005_OUB_SELLIN, API_SD_006_OB5, API_SD_006_OB5_NEW, GEN_POS_002_Outbound, GEN_POS_002_Outbound_UPDATE, GEN_SD_002, GEN_SD_002_Outbound, GEN_SD_006, POS_002_Outbound, POS_002_Outbound_UPDATE |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `outbounddeliveryoutbounddelivery` (UAT ~44 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(25) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | YES |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | YES |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| araptype | String | varchar(64) | NO |  |  | ประเภทการตั้งหนี้ / paymenttype | select |  | opt: araptype |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล / extra_discount_value | text |  |  |
| sales_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสดจากการขาย (ระบุ) / sales_discount_value | text |  |  |
| point_discount_value | String | varchar(64) | NO |  |  | ส่วนลดจากการใช้คะแนน (ระบุ) / point_discount_value | text |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  | MUL | วันที่ครบกำหนด / duedate | textDate |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | labelNumber2pR |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_profit | String | varchar(64) | NO |  |  | ปันส่วนรายได้ / distribute_profit | select |  | opt: distribute_profit |
| internal_refdoctype | String | varchar(20) | YES |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(50) | YES |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | labelTextL | Y |  |
| businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text | Y |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| shippingpoint_name | String | varchar(64) | NO |  |  | ชื่อสถานที่ส่งสินค้า / shippingpoint_name | text |  |  |
| shippingpoint_address | String | varchar(64) | NO |  |  | ที่อยู่สถานที่ส่งสินค้า / shippingpoint_address | textarea |  |  |
| shippingpoint_city | String | varchar(64) | NO |  |  | จังหวัดสถานที่ส่งสินค้า / shippingpoint_city | text |  |  |
| shippingpoint_country | String | varchar(80) | NO |  |  | ประเทศสถานที่ส่งสินค้า / shippingpoint_zipcode | text |  |  |
| shippingpoint_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์สถานที่ส่งสินค้า / shippingpoint_zipcode | text |  |  |
| customer_address | String | text | NO |  |  | ที่อยู่จัดส่งคู่ค้า / customer_shipping | textarea |  |  |
| customer_city | String | varchar(80) | NO |  |  | จังหวัด จัดส่งคู่ค้า / customer_shipping | text |  |  |
| customer_country | String | varchar(80) | NO |  |  | ประเทศ จัดส่งคุ่ค้า / customer_shipping | text |  |  |
| customer_zipcode | String | varchar(80) | NO |  |  | รหัสไปรษณีย์ จัดส่งคู่ค้า / customer_shipping | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสดจากการขาย / sales_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | labelNumber2pR | Y |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | textNumber2p |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงิน / amount | textNumber2p |  |  |
| cur_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามสกุลเงิน / discount_amount | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษีตามสกุลเงิน / cur_netamount_before_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_vat_amount | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_netamount_after_vat | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP | MUL | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| all_point | Integer | decimal(10,0) | NO | 0 |  | คะแนนทั้งหมดก่อนหน้า / all_point | textNumber |  |  |
| point_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดจากการใช้คะแนน / point_discount | textNumber2p |  |  |
| use_point | Integer | decimal(10,0) | NO | 0 |  | คะแนนที่ใช้ครั้งนี้ / use_point | textNumber |  |  |
| points_this_bill | Integer | decimal(10,0) | NO | 0 |  | คะแนนจาก Bill นี้ / points_this_bill | textNumber |  |  |
| marketting_type | Integer | decimal(10,0) | NO | 0 |  | ประเภทรายการส่งเสริมการขาย / marketting_type | select |  | opt: marketting_type |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |
| rebate_list | String | varchar(64) | NO |  |  | รายการ Rebate / rebate_list | text |  |  |
| gain_point | Integer | decimal(10,0) | NO | 0 |  | ยอดคะแนนที่ได้รับ / gain_point | textNumber |  |  |
| expire_date | Date | date | NO |  |  | วันที่หมดอายุ / expire_date | textDate |  |  |
| pos_variablegroupsave | String | varchar(64) | YES |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(64) | YES |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| dayend_status | String | varchar(64) | NO |  |  | สถานะการสร้างPOSDayend / dayend_status | text |  |  |
| taxinvoice_txno | String | varchar(40) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(20) | YES |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | YES |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทคู่ค้า / businesspartner_type | text |  |  |
| check_reserve | String | varchar(64) | NO |  |  | ตรวจสอบการจอง / check_reserve | select |  | opt: check_reserve |
| consigment_stockstatus | String | varchar(64) | NO |  |  | stockstatus ของสินค้าฝากปลายทาง / consigment_stockstatus | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| extra_field | String | varchar(64) | YES |  |  | ข้อมูลเพิ่มเติม / extra_field | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| salepersonCode | String | varchar(50) | NO |  |  | รหัสพนักงานขาย / salepersonCode | labelTextL | Y |  |
| salepersonName | String | varchar(64) | NO |  |  | ชื่อพนักงานขาย / salepersonName | labelTextL | Y |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | YES |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| customer_shippingID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_shippingCode | String | varchar(64) | NO |  |  | ชื่อสถานที่ลูกค้ารับของ / customer_shipping | text |  |  |
| customer_shippingName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotion_pointID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotion_pointCode | String | varchar(64) | NO |  |  | Promotion ใช้คะแนน / promotion_point | text |  |  |
| promotion_pointName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(50) | NO |  |  | รายการ Promotion / promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotion_receive_pointID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotion_receive_pointCode | String | varchar(64) | NO |  |  | Promotion สะสมคะแนน / promotion_receive_point | text |  |  |
| promotion_receive_pointName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | YES |  |  | รหัสคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | YES |  |  | ข้อมูลคู่ค้าตามใบกำกับภาษี / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| memberCode | String | varchar(64) | NO |  |  | ข้อมูลสมาชิก / member | text |  |  |
| memberName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | YES |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(50) | YES |  | MUL | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL | Y |  |
| storagelocationtoID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationtoCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บปลายทาง / storagelocationto | text |  |  |
| storagelocationtoName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(50) | YES |  |  | จุดจ่ายสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoiceinfoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoiceinfoCode | String | varchar(64) | NO |  |  | ข้อมูลคู่ค้า / taxinvoiceinfo | text |  |  |
| taxinvoiceinfoName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| outletCode | String | varchar(50) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL | Y |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL | Y |  |
| rebateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rebateCode | String | varchar(64) | NO |  |  | รูปแบบคำนวณคะแนนสะสม / rebate | text |  |  |
| rebateName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(50) | YES |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | YES |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| campaignID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| campaignCode | String | varchar(64) | NO |  |  | รายการ Campaign / campaign | text |  |  |
| campaignName | String | varchar(64) | NO |  |  |  |  |  |  |
| marketingchanelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketingchanelCode | String | varchar(64) | NO |  |  | ช่องทางการตลาด / marketingchanel | text |  |  |
| marketingchanelName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | รหัสกลุ่มการขาย / salegroupCode | labelTextL |  |  |
| salegroupName | String | varchar(64) | NO |  |  | ชื่อกลุ่มการขาย / salegroupName | labelTextL |  |  |
| posidID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| posidCode | String | varchar(64) | YES |  |  | หมายเลขเครื่องPOS / posid | text |  |  |
| posidName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(10), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COST_ASSIGNMENT` varchar(64), `DISTRIBUTE_COST` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `SHIPMENT_TYPE` varchar(64), `PLAN_DELIVERY_DATE` date, `REQUEST_PERSONCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `REQUEST_PERSONNAME` varchar(64), `DEPARTMENTCODE` varchar(50), `DEPARTMENTID` decimal(10,0), `PURCHASEGROUPID` decimal(10,0), `PURCHASEGROUPCODE` varchar(50), `REQUEST_PERSONID` decimal(10,0), `PURCHASEGROUPNAME` varchar(64), `PROFIT_ASSIGNMENT` varchar(64), `DOCUMENTTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `EXPORT_STATUS` char(2), `EXPORT_TIMESTAMP` timestamp, `SEND_STATUS` char(1), `REFERENCECODE` varchar(64), `REFERENCENAME` varchar(64), `REFERENCEID` decimal(10,0), `import_status` char(1), `IMPORT_TIMESTAMP` timestamp, `REBATE_LISTID` decimal(10,0), `REBATE_LISTCODE` varchar(64), `REBATE_LISTNAME` varchar(64), `task_status` char(1), `PROMOTION_DISCOUNT_VALUE` varchar(64), `TXDATETIME` timestamp, `COMPANY_BUYPRICE` decimal(21,5), `COMPANY_SELLPRICE` decimal(21,5)

index: UNIQUE PRIMARY(id
) · outbounddelivery_CREATETIME_idx(CREATETIME
) · outbounddelivery_DUEDATE_idx(DUEDATE
) · outbounddelivery_export_status_idx(EXPORT_STATUS
) · outbounddelivery_flowrefdocno(FLOW_REFDOCNO
) · outbounddelivery_index_branchname(BRANCHNAME
) · outbounddelivery_index_createbyname(CREATEBYNAME
) · outbounddelivery_index_duedate(DUEDATE
) · outbounddelivery_index_flow_refdoctype(FLOW_REFDOCTYPE
) · outbounddelivery_index_flow_refdoctype_flow_refdocno(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · outbounddelivery_index_movementtypeid(MOVEMENTTYPEID
) · outbounddelivery_index_partner(BUSINESSPARTNERNAME
) · outbounddelivery_index_refdocno(REFDOCNO
) · outbounddelivery_index_status(STATUS
) · outbounddelivery_index_storagelocationcode(STORAGELOCATIONCODE
) · outbounddelivery_index_storagelocationid(STORAGELOCATIONTOID
) · outbounddelivery_index_txdate(TXDATE
) · outbounddelivery_index_txtype(TXTYPE
) · outbounddelivery_index_txtype_txdate(TXTYPE
,TXDATE
) · outbounddelivery_index_txtype_txdate_txno(TXTYPE
,TXDATE
,TXNO
) · outbounddelivery_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · outbounddelivery_modifiedtimestamp_idx(MODIFIEDTIMESTAMP
) · outbounddelivery_movementtype_tdx(MOVEMENTTYPECODE
) · outbounddelivery_txdate_idx(TXDATE
) · UNIQUE outbounddeliveryoutbounddelivery_UIL(TXNO
)

### MaterialItem — `outbounddeliveryoutbounddeliverymaterialitem` (UAT ~52 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | labelNumber2pR | Y |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / extra_discount_value | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามนโยบาย / policy_price | eba_labelNumber2pR |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามนโยบาย / policy_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | varchar(64) | NO |  |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,10) | NO | 0.0000000000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,10) | NO | 0.0000000000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| redemption_base_price | Double | decimal(21,5) | NO |  |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / purchase_base_price | eba_labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย SO / so_cost_per_unit | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR | Y |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber2pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| receive_unit | Double | decimal(21,5) | NO | 0.00000 |  | ยอดส่งแล้ว / receive_unit | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| is_asset | String | varchar(64) | NO |  |  | เป็นสินทรัพย์หรือไม่ / is_asset | labelText |  |  |
| status_asset | String | varchar(64) | NO |  |  | สถานะการทำทรัพย์สิน / status_asset | labelText |  |  |
| consign_status | String | varchar(64) | NO | 1 |  | สถานะสินค้าฝาก / consign_status | labelText |  |  |
| settle_status | Integer | decimal(10,0) | NO | 1 |  | สถานะ Settle / settle_status | eba_labelNumberR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| line_item_refdetailorderno | Integer | decimal(10,0) | YES | 0 |  | ลำดับที่อ้างอิงสินค้าหลัก / line_item_refdetailorderno | eba_labelNumberR |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | YES |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(50) | YES |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(50) | YES |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | YES |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(50) | YES |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(50) | YES |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| stockstatusCode | String | varchar(50) | YES |  | MUL | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(50) | YES |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(50) | NO |  |  | กลุ่มสินค้า / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialsubgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialsubgroupCode | String | varchar(64) | NO |  |  | กลุ่มวัสดุย่อย / materialsubgroup | labelText |  |  |
| materialsubgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialconditionCode | String | varchar(50) | NO |  |  | รายการ special condition / specialcondition | labelText |  |  |
| specialconditionName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(50) | NO |  |  | รายการ Promotion / promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(50) | YES |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | YES |  | MUL | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(50) | YES |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(50) | YES |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(50) | YES |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | YES |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `VAT_BUSINESSPARTNER_NAME` varchar(64), `REQUEST_PERSONID` decimal(10,0), `REQUEST_PERSONCODE` varchar(50), `REQUEST_PERSONNAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(50), `BUSINESSPARTNERNAME` varchar(64), `REQUEST_DEPARTMENTID` decimal(10,0), `REQUEST_DEPARTMENTCODE` varchar(50), `REQUEST_DEPARTMENTNAME` varchar(64), `ENDUSER_NETAMOUNT_BEFORE_VAT` decimal(21,5), `BASE_GP_PRICE` decimal(21,5), `DEPARTMENTCODE` varchar(50), `DEPARTMENTID` decimal(10,0), `DEPARTMENTNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · outbounddeliverymaterialitem_detailorderno_idx(DETAILORDERNO
) · outbounddeliverymaterialitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · outbounddeliverymaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · outbounddeliverymaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · outbounddeliverymaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · outbounddeliverymaterialitem_index_odid_matid_detail(OUTBOUNDDELIVERYID
,MATERIALID
,DETAILORDERNO
) · outbounddeliverymaterialitem_index_odid_unit(OUTBOUNDDELIVERYID
,ORDER_UNITID
) · outbounddeliverymaterialitem_materialcode_idx(MATERIALCODE
) · outbounddeliverymaterialitem_materialid_idx(MATERIALID
) · outbounddeliverymaterialitem_outbounddeliveryid_idx(OUTBOUNDDELIVERYID
) · outbounddeliverymaterialitem_stockstatuscode_idx(STOCKSTATUSCODE
) · outbounddeliverymaterialitem_stockstatusid_idx(STOCKSTATUSID
) · outbounddeliverymaterialitem_storagelocationcode_idx(STORAGELOCATIONCODE
) · outbounddeliverymaterialitem_storagelocationid_idx(STORAGELOCATIONID
)

### PromotionItem — `outbounddeliveryoutbounddeliverypromotionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### InvoiceItem — `outbounddeliveryoutbounddeliveryinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | labelNumber2pR | Y |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### SerialNumberItem — `outbounddeliveryoutbounddeliveryserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `SERIALNUMBERCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · outbounddeliverymaterialitem_detailorderno_idx(DETAILORDERNO
) · outbounddeliverymaterialitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · outbounddeliverymaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · outbounddeliverymaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · outbounddeliverymaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · outbounddeliverymaterialitem_mat_serial(MATERIALCODE
,SERIALNUMBER
) · outbounddeliverymaterialitem_materialcode_idx(MATERIALCODE
) · outbounddeliverymaterialitem_materialid_idx(MATERIALID
) · outbounddeliverymaterialitem_outbounddeliveryid_idx(OUTBOUNDDELIVERYID
) · outbounddeliveryserialnumberitem_index_odid_matid_ref(OUTBOUNDDELIVERYID
,MATERIALID
,REF_ORDERKEY
)

### ReferenceTaxInvoiceItem — `outbounddeliveryoutbounddeliveryreferencetaxinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| cn_balance | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ลดหนี้ได้ / cn_balance | eba_labelNumber2pR |  |  |
| cn_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณลดหนี้ครั้งนี้ / cn_qty | eba_labelNumber2pR |  |  |
| cn_used_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินลดหนี้ครั้งนี้ / cn_used_amount | eba_labelNumber2pR |  |  |
| cn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินลดหนี้สะสม / cn_amount | eba_labelNumber2pR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / extra_discount_value | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | labelNumber2pR | Y |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_base | Double | decimal(21,5) | NO |  |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม / vat_rate | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR | Y |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| cn_qty_status | Integer | decimal(10,0) | NO | 0 |  | สถานะปริมาณการลดหนี้ / cn_qty_status | eba_labelNumberR |  |  |
| cn_used_status | String | varchar(64) | NO |  |  | สถานะการลดหนี้ / cn_used_status | labelText |  |  |
| doc_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าตามเอกสาร / doc_qty | eba_labelNumber2pR |  |  |
| check_reserve | Integer | decimal(10,0) | NO | 0 |  | ตรวจสอบการจอง / check_reserve | select |  | opt: check_reserve |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ข้อมูลคู่ค้าตามใบกำกับภาษี / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · outbounddeliveryreferencetaxinvoiceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · outbounddeliveryreferencetaxinvoiceitem_outbounddeliveryid_idx(OUTBOUNDDELIVERYID
) · outbounddeliveryreferencetaxinvoiceitem_refdetailorderno_idx(REFDETAILORDERNO
)

### SkuItem — `outbounddeliveryoutbounddeliveryskuitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | labelNumber2pR | Y |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามนโยบาย / policy_price | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(250) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(250) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### MaterialPackageItem — `outbounddeliveryoutbounddeliverymaterialpackageitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | labelNumber2pR | Y |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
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
| redemption_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / purchase_base_price | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| receive_unit | Double | decimal(21,5) | NO | 0.00000 |  | ยอดส่งแล้ว / receive_unit | eba_labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย SO / so_cost_per_unit | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR | Y |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber2pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| is_asset | String | varchar(64) | NO |  |  | เป็นสินทรัพย์หรือไม่ / is_asset | labelText |  |  |
| status_asset | String | varchar(64) | NO |  |  | สถานะการทำทรัพย์สิน / status_asset | labelText |  |  |
| consign_status | String | varchar(64) | NO |  |  | สถานะสินค้าฝาก / consign_status | labelText |  |  |
| settle_status | Integer | decimal(10,0) | NO | 0 |  | สถานะ Settle / settle_status | eba_labelNumberR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| line_item_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงสินค้าหลัก / line_item_refdetailorderno | eba_labelNumberR |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialsubgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialsubgroupCode | String | varchar(64) | NO |  |  | กลุ่มวัสดุย่อย / materialsubgroup | labelText |  |  |
| materialsubgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialconditionCode | String | varchar(64) | NO |  |  | รายการ special condition / specialcondition | labelText |  |  |
| specialconditionName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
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
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0)

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### AssetItem — `outbounddeliveryoutbounddeliveryassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | labelNumber2pR | Y |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| book_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปัจจุบัน / book_value | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### CollectionItem — `outbounddeliveryoutbounddeliverycollectionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| colletion_category | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / colletion_category | labelText |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### PaymentItem — `outbounddeliveryoutbounddeliverypaymentitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่รับเงิน / paymedium_date | labelDate | Y |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText | Y |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย SO / so_cost_per_unit | eba_labelNumber2pR |  |  |
| cash_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดรับ / cash_in | eba_labelNumber2pR |  |  |
| creditcardno | String | varchar(64) | NO |  |  | เลขที่บัตรเครดิต / creditcardno | labelText |  |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `INSTALMENT` decimal(10,0), `DUEDATE` date, `DESCRIPTION` varchar(64), `COLLETION_CATEGORY` varchar(64), `ITEMCATEGORYID` decimal(10,0), `ITEMCATEGORYCODE` varchar(64), `ITEMCATEGORYNAME` varchar(64), `PAYMENTMETHODID` decimal(10,0), `PAYMENTMETHODNAME` varchar(64), `PAYMENTMETHODCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · outbounddeliverypaymentitem_outbounddeliveryid(OUTBOUNDDELIVERYID
)

### ReturnPaymentItem — `outbounddeliveryoutbounddeliveryreturnpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_date | Date | date | YES |  |  | วันที่เช็ค / วันที่รับเงิน / paymedium_date | labelDate | Y |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select | Y | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText | Y |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ชำระโดย / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymedium_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymedium_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / paymedium_bookno | labelText |  |  |
| paymedium_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### DistributeprofitcenterItem — `outbounddeliveryoutbounddeliverydistributeprofitcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

### AttachItem — `outbounddeliveryoutbounddeliveryattachitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTBOUNDDELIVERY_UIL(OUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTBOUNDDELIVERYID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Outbounddeliverycur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Outbounddeliveryextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Outbounddeliverycur_discount_amount(){_setValue_From_Field('cur_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Outbounddeliveryvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Outbounddeliverydiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Outbounddeliveryprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Outbounddeliverycur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Outbounddeliverycur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Outbounddeliverynetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Outbounddeliveryamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Outbounddeliverycur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Outbounddeliveryduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Outbounddeliverynetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Name(){_setValue_From_Field('order_unit2Name', FURMULA);}

/*calculate*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2ID(){_setValue_From_Field('order_unit2ID', FURMULA);}

/*calculate*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Code(){_setValue_From_Field('order_unit2Code', FURMULA);}

/*calculate*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Nameconstrain(){
try {
 if(CONSTRAIN){
  removeConstrainError('MaterialItem.order_unit2Name','CONSTRAIN');
 }else{
  addConstrainError('MaterialItem.order_unit2Name','CONSTRAIN');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*constrain*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2IDconstrain(){
try {
 if(CONSTRAIN){
  removeConstrainError('MaterialItem.order_unit2ID','CONSTRAIN');
 }else{
  addConstrainError('MaterialItem.order_unit2ID','CONSTRAIN');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*constrain*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Codeconstrain(){
try {
 if(CONSTRAIN){
  removeConstrainError('MaterialItem.order_unit2Code','CONSTRAIN');
 }else{
  addConstrainError('MaterialItem.order_unit2Code','CONSTRAIN');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*constrain*/function OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('MaterialItem.quantity','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('MaterialItem.quantity','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "SkuItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset(){_setValue_From_Field('is_asset', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-(_getValue_From_Field('discount_amount')*1.0)));}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount(){_setValue_From_Field('cost_amount', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryCode(){_setValue_From_Field('itemcategoryCode', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?(_getValue_From_Field('netamount_before_vat')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0))));}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unit(){_setValue_From_Field('so_cost_per_unit', FURMULA);}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryName(){_setValue_From_Field('itemcategoryName', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?(_getValue_From_Field('netamount_before_vat')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0))));}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemstatus_asset(){_setValue_From_Field('status_asset', _get_Round_Number((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryID(){_setValue_From_Field('itemcategoryID', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?(_getValue_From_Field('netamount_before_vat')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0))));}

/*calculate*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemsettle_status(){_setValue_From_Field('settle_status', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0)):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*constrain*/function OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unitconstrain(){
try {
 if(CONSTRAIN){
  removeConstrainError('MaterialPackageItem.so_cost_per_unit','CONSTRAIN');
 }else{
  addConstrainError('MaterialPackageItem.so_cost_per_unit','CONSTRAIN');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)));}

/*calculate*/function OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Outbounddeliverycur_netamount_before_vat(); }catch(Exception){}try {Outbounddeliverynetamount_before_vat(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryName(); }catch(Exception){}try {OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat(); }catch(Exception){}try {Outbounddeliverycur_vat_amount(); }catch(Exception){}try {Outbounddeliveryprevoius_discount_amount(); }catch(Exception){}try {Outbounddeliveryvat_amount(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemsettle_status(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryID(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemstatus_asset(); }catch(Exception){}try {Outbounddeliverycur_netamount_after_vat(); }catch(Exception){}try {Outbounddeliveryamount(); }catch(Exception){}try {Outbounddeliveryduedate(); }catch(Exception){}try {Outbounddeliverydiscount_amount(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount(); }catch(Exception){}try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Code(); }catch(Exception){}try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2ID(); }catch(Exception){}try {Outbounddeliverynetamount_after_vat(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryCode(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unit(); }catch(Exception){}try {Outbounddeliverycur_amount(); }catch(Exception){}try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount(); }catch(Exception){}try {Outbounddeliveryextra_discount_amount(); }catch(Exception){}try {Outbounddeliverycur_discount_amount(); }catch(Exception){}try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Name(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.amount'){Outbounddeliverycur_amount();Outbounddeliveryamount();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Outbounddeliverycur_vat_amount();Outbounddeliveryvat_amount();}if(field == 'updateMaster.txDate'){Outbounddeliveryduedate();}if(field == 'DeleteItemFormMaterialPackageItem.extra_discount_amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemstatus_asset();}if(field == 'DeleteItemFormSkuItem.price_per_unit'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialPackageItem.amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemstatus_asset();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Outbounddeliverycur_discount_amount();Outbounddeliverydiscount_amount();}if(field == 'DeleteItemFormMaterialPackageItem.vat_value'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemsettle_status();}if(field == 'DeleteItemFormSkuItem.discount_value'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialPackageItem.discount_amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset();}if(field == 'DeleteItemFormSkuItem.quantity'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Outbounddeliveryextra_discount_amount();}if(field == 'DeleteItemFormAssetItem.discount_value'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_after_vat'){Outbounddeliverynetamount_after_vat();Outbounddeliverycur_netamount_after_vat();}if(field == 'DeleteItemFormAssetItem.quantity'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialPackageItem.quantity'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount();}if(field == 'DeleteItemFormMaterialItem.vat_value'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();Outbounddeliverycur_netamount_before_vat();Outbounddeliverynetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();Outbounddeliverycur_netamount_before_vat();Outbounddeliverynetamount_before_vat();}if(field == 'DeleteItemFormAssetItem.vat_value'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'updateMaster.exchange_rate'){Outbounddeliverycur_vat_amount();Outbounddeliverycur_discount_amount();Outbounddeliverycur_amount();Outbounddeliverycur_netamount_before_vat();Outbounddeliverycur_netamount_after_vat();}if(field == 'updateMaster.credit_term'){Outbounddeliveryduedate();}if(field == 'DeleteItemFormAssetItem.extra_discount_amount'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormAssetItem.price_per_unit'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Outbounddeliveryprevoius_discount_amount();}if(field == 'DeleteItemFormSkuItem.vat_value'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialPackageItem.price_per_unit'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();Outbounddeliverycur_netamount_before_vat();Outbounddeliverynetamount_before_vat();}if(field == 'DeleteItemFormMaterialPackageItem.discount_value'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount();}if(field == 'DeleteItemFormMaterialPackageItem.netamount_before_vat'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryCode();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryName();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryID();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemsettle_status();}if(field == 'DeleteItemFormMaterialItem.discount_value'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();Outbounddeliverycur_netamount_before_vat();Outbounddeliverynetamount_before_vat();}if(field == 'DeleteItemFormMaterialPackageItem.vat_amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryCode();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryName();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryID();} 
 
 try { flushAllField('DeleteItemFormSkuItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialPackageItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormSkuItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialPackageItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.order_unit2Name') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Nameconstrain();
}if(field == 'DeleteItemFormMaterialItem.order_unit2ID') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2IDconstrain();
}if(field == 'DeleteItemFormMaterialItem.order_unit2Code') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Codeconstrain();
}if(field == 'DeleteItemFormMaterialItem.quantity') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemquantityconstrain();
}if(field == 'DeleteItemFormMaterialPackageItem.so_cost_per_unit') {
  OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unitconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Nameconstrain();/*validate*/OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2IDconstrain();/*validate*/OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Codeconstrain();/*validate*/OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemquantityconstrain();/*validate*/OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unitconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Code(); }catch(Exception){}try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Name(); }catch(Exception){}try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2ID(); }catch(Exception){}try {OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();}if(field == 'updateMaster.quantity'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();}if(field == 'updateMaster.price_per_unit'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();}if(field == 'updateMaster.vat_value'){OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.order_unit2Name') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Nameconstrain();
}if(field == 'updateMaster.order_unit2ID') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2IDconstrain();
}if(field == 'updateMaster.order_unit2Code') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Codeconstrain();
}if(field == 'updateMaster.quantity') {
  OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Nameconstrain();/*validate*/OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2IDconstrain();/*validate*/OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemorder_unit2Codeconstrain();/*validate*/OutbounddeliveryMaterialItemOutbounddeliveryMaterialItemquantityconstrain();/*validate*/}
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){OutbounddeliverySkuItemOutbounddeliverySkuItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryCode(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryName(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unit(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemsettle_status(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryID(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset(); }catch(Exception){}try {OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemstatus_asset(); }catch(Exception){}}if(field == 'updateMaster.discount_amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset();}if(field == 'updateMaster.amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemstatus_asset();}if(field == 'updateMaster.discount_value'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount();}if(field == 'updateMaster.quantity'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount();}if(field == 'updateMaster.price_per_unit'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemis_asset();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemcost_amount();}if(field == 'updateMaster.vat_amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryCode();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryName();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryID();}if(field == 'updateMaster.vat_value'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemsettle_status();}if(field == 'updateMaster.netamount_before_vat'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryCode();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryName();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemitemcategoryID();OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemsettle_status();}if(field == 'updateMaster.extra_discount_amount'){OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemstatus_asset();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.so_cost_per_unit') {
  OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unitconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
OutbounddeliveryMaterialPackageItemOutbounddeliveryMaterialPackageItemso_cost_per_unitconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat(); }catch(Exception){}try {OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemamount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemdiscount_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){OutbounddeliveryAssetItemOutbounddeliveryAssetItemvat_amount();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_before_vat();OutbounddeliveryAssetItemOutbounddeliveryAssetItemnetamount_after_vat();} 
 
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
business-documents type=Outbounddelivery
  standard
    states
    task-list
  business-document name=Outbounddelivery type=Outbounddelivery version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_OUTBOUNDDELIVERY
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=approve_group
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryCollectionItemModel name=CollectionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAttachItemModel name=AttachItem
  business-document name=OTBD406 type=OTBD406 version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=movementtypeCode process-expression=008
          attribute data-type=java.lang.String name=stocktypeCode process-expression=008
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=autoclose
        attribute hiddentype=hide name=incoterm
        attribute hiddentype=hide name=invoice_receipt
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=flow_refdocdate
        attribute hiddentype=hide name=customer_name
        attribute hiddentype=hide name=customer_taxno
        attribute hiddentype=hide name=customer_address
        attribute hiddentype=hide name=customer_road
        attribute hiddentype=hide name=customer_subtistrict
        attribute hiddentype=hide name=customer_district
        attribute hiddentype=hide name=customer_city
        attribute hiddentype=hide name=customer_zipcode
        attribute hiddentype=hide name=customer_country
        attribute hiddentype=hide name=contact_name
        attribute hiddentype=hide name=contact_address
        attribute hiddentype=hide name=contract_road
        attribute hiddentype=hide name=contract_subtistrict
        attribute hiddentype=hide name=contract_district
        attribute hiddentype=hide name=contract_city
        attribute hiddentype=hide name=contract_zipcode
        attribute hiddentype=hide name=contract_country
        attribute hiddentype=hide name=payer_name
        attribute hiddentype=hide name=payer_taxno
        attribute hiddentype=hide name=payer_address
        attribute hiddentype=hide name=payer_road
        attribute hiddentype=hide name=payer_subtistrict
        attribute hiddentype=hide name=payer_district
        attribute hiddentype=hide name=payer_city
        attribute hiddentype=hide name=payer_zipcode
        attribute hiddentype=hide name=payer_country
        attribute hiddentype=hide name=cost_amount
        attribute hiddentype=hide name=exchangerate
        attribute hiddentype=hide name=fixrate
        attribute hiddentype=hide name=after_exchange_amount
        attribute hiddentype=hide name=discount_amount
        attribute hiddentype=hide name=after_exchange_discount
        attribute hiddentype=hide name=extra_discount_rate
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=after_exchange_extra_discount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=after_exchange_netamount_before_vat
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=after_exchange_vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=after_exchange_netamount_after_vat
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=currencyID
        attribute hiddentype=hide name=currencyCode
        attribute hiddentype=hide name=currencyName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=batchno
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=price
          attribute hiddentype=hide name=amount
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=fixrate
          attribute hiddentype=hide name=after_exchange_amount
          attribute hiddentype=hide name=discount_rate
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=after_exchange_discount
          attribute hiddentype=hide name=discount_cash
          attribute hiddentype=hide name=after_exchange_discount_cash
          attribute hiddentype=hide name=discount_unit
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=after_exchange_discount_value
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=after_exchange_netamount_before_vat
          attribute hiddentype=hide name=vat_rate
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=after_exchange_vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=after_exchange_netamount_after_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=cost_per_unit
          attribute hiddentype=hide name=cost_amount
          attribute hiddentype=hide name=cost_per_unit_after_adjust
          attribute hiddentype=hide name=cost_amount_after_adjust
          attribute hiddentype=hide name=secondprice
          attribute hiddentype=hide name=materialtypeID
          attribute hiddentype=hide name=materialtypeCode
          attribute hiddentype=hide name=materialtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
          attribute hiddentype=hide name=stocktypeID
          attribute hiddentype=hide name=stocktypeCode
          attribute hiddentype=hide name=stocktypeName
          attribute hiddentype=hide name=salegroupID
          attribute hiddentype=hide name=salegroupCode
          attribute hiddentype=hide name=salegroupName
          attribute hiddentype=hide name=salepersonID
          attribute hiddentype=hide name=salepersonCode
          attribute hiddentype=hide name=salepersonName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
          attribute hiddentype=hide name=valuationclassID
          attribute hiddentype=hide name=valuationclassCode
          attribute hiddentype=hide name=valuationclassName
          attribute hiddentype=hide name=valuationareaID
          attribute hiddentype=hide name=valuationareaCode
          attribute hiddentype=hide name=valuationareaName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
  business-document name=OTBD407 type=OTBD407 version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=movementtypeCode process-expression=007
          attribute data-type=java.lang.String name=stocktypeCode process-expression=007
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=autoclose
        attribute hiddentype=hide name=incoterm
        attribute hiddentype=hide name=invoice_receipt
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=flow_refdocdate
        attribute hiddentype=hide name=customer_name
        attribute hiddentype=hide name=customer_taxno
        attribute hiddentype=hide name=customer_address
        attribute hiddentype=hide name=customer_road
        attribute hiddentype=hide name=customer_subtistrict
        attribute hiddentype=hide name=customer_district
        attribute hiddentype=hide name=customer_city
        attribute hiddentype=hide name=customer_zipcode
        attribute hiddentype=hide name=customer_country
        attribute hiddentype=hide name=contact_name
        attribute hiddentype=hide name=contact_address
        attribute hiddentype=hide name=contract_road
        attribute hiddentype=hide name=contract_subtistrict
        attribute hiddentype=hide name=contract_district
        attribute hiddentype=hide name=contract_city
        attribute hiddentype=hide name=contract_zipcode
        attribute hiddentype=hide name=contract_country
        attribute hiddentype=hide name=payer_name
        attribute hiddentype=hide name=payer_taxno
        attribute hiddentype=hide name=payer_address
        attribute hiddentype=hide name=payer_road
        attribute hiddentype=hide name=payer_subtistrict
        attribute hiddentype=hide name=payer_district
        attribute hiddentype=hide name=payer_city
        attribute hiddentype=hide name=payer_zipcode
        attribute hiddentype=hide name=payer_country
        attribute hiddentype=hide name=cost_amount
        attribute hiddentype=hide name=exchangerate
        attribute hiddentype=hide name=fixrate
        attribute hiddentype=hide name=after_exchange_amount
        attribute hiddentype=hide name=discount_amount
        attribute hiddentype=hide name=after_exchange_discount
        attribute hiddentype=hide name=extra_discount_rate
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=after_exchange_extra_discount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=after_exchange_netamount_before_vat
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=after_exchange_vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=after_exchange_netamount_after_vat
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=currencyID
        attribute hiddentype=hide name=currencyCode
        attribute hiddentype=hide name=currencyName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=batchno
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=price
          attribute hiddentype=hide name=amount
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=fixrate
          attribute hiddentype=hide name=after_exchange_amount
          attribute hiddentype=hide name=discount_rate
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=after_exchange_discount
          attribute hiddentype=hide name=discount_cash
          attribute hiddentype=hide name=after_exchange_discount_cash
          attribute hiddentype=hide name=discount_unit
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=after_exchange_discount_value
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=after_exchange_netamount_before_vat
          attribute hiddentype=hide name=vat_rate
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=after_exchange_vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=after_exchange_netamount_after_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=cost_per_unit
          attribute hiddentype=hide name=cost_amount
          attribute hiddentype=hide name=cost_per_unit_after_adjust
          attribute hiddentype=hide name=cost_amount_after_adjust
          attribute hiddentype=hide name=secondprice
          attribute hiddentype=hide name=materialtypeID
          attribute hiddentype=hide name=materialtypeCode
          attribute hiddentype=hide name=materialtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
          attribute hiddentype=hide name=stocktypeID
          attribute hiddentype=hide name=stocktypeCode
          attribute hiddentype=hide name=stocktypeName
          attribute hiddentype=hide name=salegroupID
          attribute hiddentype=hide name=salegroupCode
          attribute hiddentype=hide name=salegroupName
          attribute hiddentype=hide name=salepersonID
          attribute hiddentype=hide name=salepersonCode
          attribute hiddentype=hide name=salepersonName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
          attribute hiddentype=hide name=valuationclassID
          attribute hiddentype=hide name=valuationclassCode
          attribute hiddentype=hide name=valuationclassName
          attribute hiddentype=hide name=valuationareaID
          attribute hiddentype=hide name=valuationareaCode
          attribute hiddentype=hide name=valuationareaName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
  business-document name=OTBD405 type=OTBD405 version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=movementtypeCode process-expression=009
          attribute data-type=java.lang.String name=stocktypeCode process-expression=009
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=after_exchange_amount
        attribute hiddentype=hide name=after_exchange_discount
        attribute hiddentype=hide name=after_exchange_extra_discount
        attribute hiddentype=hide name=after_exchange_netamount_before_vat
        attribute hiddentype=hide name=after_exchange_vat_amount
        attribute hiddentype=hide name=after_exchange_netamount_after_vat
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=currencyID
        attribute hiddentype=hide name=currencyCode
        attribute hiddentype=hide name=currencyName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=after_exchange_amount
          attribute hiddentype=hide name=after_exchange_discount
          attribute hiddentype=hide name=after_exchange_discount_cash
          attribute hiddentype=hide name=after_exchange_discount_value
          attribute hiddentype=hide name=after_exchange_netamount_before_vat
          attribute hiddentype=hide name=after_exchange_vat_amount
          attribute hiddentype=hide name=after_exchange_netamount_after_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=secondprice
          attribute hiddentype=hide name=second_quantity
          attribute hiddentype=hide name=salegroupID
          attribute hiddentype=hide name=salegroupCode
          attribute hiddentype=hide name=salegroupName
          attribute hiddentype=hide name=salepersonID
          attribute hiddentype=hide name=salepersonCode
          attribute hiddentype=hide name=salepersonName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
          attribute hiddentype=hide name=second_unitID
          attribute hiddentype=hide name=second_unitCode
          attribute hiddentype=hide name=second_unitName
          attribute hiddentype=hide name=valuationclassID
          attribute hiddentype=hide name=valuationclassCode
          attribute hiddentype=hide name=valuationclassName
          attribute hiddentype=hide name=valuationareaID
          attribute hiddentype=hide name=valuationareaCode
          attribute hiddentype=hide name=valuationareaName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
  business-document name=OTBD205 type=OTBD205 version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=movementtypeCode process-expression=009
          attribute data-type=java.lang.String name=stocktypeCode process-expression=009
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=after_exchange_amount
        attribute hiddentype=hide name=after_exchange_discount
        attribute hiddentype=hide name=after_exchange_extra_discount
        attribute hiddentype=hide name=after_exchange_netamount_before_vat
        attribute hiddentype=hide name=after_exchange_vat_amount
        attribute hiddentype=hide name=after_exchange_netamount_after_vat
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=currencyID
        attribute hiddentype=hide name=currencyCode
        attribute hiddentype=hide name=currencyName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=after_exchange_amount
          attribute hiddentype=hide name=after_exchange_discount
          attribute hiddentype=hide name=after_exchange_discount_cash
          attribute hiddentype=hide name=after_exchange_discount_value
          attribute hiddentype=hide name=after_exchange_netamount_before_vat
          attribute hiddentype=hide name=after_exchange_vat_amount
          attribute hiddentype=hide name=after_exchange_netamount_after_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=secondprice
          attribute hiddentype=hide name=second_quantity
          attribute hiddentype=hide name=salegroupID
          attribute hiddentype=hide name=salegroupCode
          attribute hiddentype=hide name=salegroupName
          attribute hiddentype=hide name=salepersonID
          attribute hiddentype=hide name=salepersonCode
          attribute hiddentype=hide name=salepersonName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
          attribute hiddentype=hide name=second_unitID
          attribute hiddentype=hide name=second_unitCode
          attribute hiddentype=hide name=second_unitName
          attribute hiddentype=hide name=valuationclassID
          attribute hiddentype=hide name=valuationclassCode
          attribute hiddentype=hide name=valuationclassName
          attribute hiddentype=hide name=valuationareaID
          attribute hiddentype=hide name=valuationareaCode
          attribute hiddentype=hide name=valuationareaName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
  business-document name=OTBD206 type=OTBD206 version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=movementtypeCode process-expression=008
          attribute data-type=java.lang.String name=stocktypeCode process-expression=008
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=autoclose
        attribute hiddentype=hide name=incoterm
        attribute hiddentype=hide name=invoice_receipt
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=flow_refdocdate
        attribute hiddentype=hide name=customer_name
        attribute hiddentype=hide name=customer_taxno
        attribute hiddentype=hide name=customer_address
        attribute hiddentype=hide name=customer_road
        attribute hiddentype=hide name=customer_subtistrict
        attribute hiddentype=hide name=customer_district
        attribute hiddentype=hide name=customer_city
        attribute hiddentype=hide name=customer_zipcode
        attribute hiddentype=hide name=customer_country
        attribute hiddentype=hide name=contact_name
        attribute hiddentype=hide name=contact_address
        attribute hiddentype=hide name=contract_road
        attribute hiddentype=hide name=contract_subtistrict
        attribute hiddentype=hide name=contract_district
        attribute hiddentype=hide name=contract_city
        attribute hiddentype=hide name=contract_zipcode
        attribute hiddentype=hide name=contract_country
        attribute hiddentype=hide name=payer_name
        attribute hiddentype=hide name=payer_taxno
        attribute hiddentype=hide name=payer_address
        attribute hiddentype=hide name=payer_road
        attribute hiddentype=hide name=payer_subtistrict
        attribute hiddentype=hide name=payer_district
        attribute hiddentype=hide name=payer_city
        attribute hiddentype=hide name=payer_zipcode
        attribute hiddentype=hide name=payer_country
        attribute hiddentype=hide name=cost_amount
        attribute hiddentype=hide name=exchangerate
        attribute hiddentype=hide name=fixrate
        attribute hiddentype=hide name=after_exchange_amount
        attribute hiddentype=hide name=discount_amount
        attribute hiddentype=hide name=after_exchange_discount
        attribute hiddentype=hide name=extra_discount_rate
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=after_exchange_extra_discount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=after_exchange_netamount_before_vat
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=after_exchange_vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=after_exchange_netamount_after_vat
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=currencyID
        attribute hiddentype=hide name=currencyCode
        attribute hiddentype=hide name=currencyName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=batchno
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=price
          attribute hiddentype=hide name=amount
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=fixrate
          attribute hiddentype=hide name=after_exchange_amount
          attribute hiddentype=hide name=discount_rate
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=after_exchange_discount
          attribute hiddentype=hide name=discount_cash
          attribute hiddentype=hide name=after_exchange_discount_cash
          attribute hiddentype=hide name=discount_unit
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=after_exchange_discount_value
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=after_exchange_netamount_before_vat
          attribute hiddentype=hide name=vat_rate
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=after_exchange_vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=after_exchange_netamount_after_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=cost_per_unit
          attribute hiddentype=hide name=cost_amount
          attribute hiddentype=hide name=cost_per_unit_after_adjust
          attribute hiddentype=hide name=cost_amount_after_adjust
          attribute hiddentype=hide name=secondprice
          attribute hiddentype=hide name=materialtypeID
          attribute hiddentype=hide name=materialtypeCode
          attribute hiddentype=hide name=materialtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
          attribute hiddentype=hide name=stocktypeID
          attribute hiddentype=hide name=stocktypeCode
          attribute hiddentype=hide name=stocktypeName
          attribute hiddentype=hide name=salegroupID
          attribute hiddentype=hide name=salegroupCode
          attribute hiddentype=hide name=salegroupName
          attribute hiddentype=hide name=salepersonID
          attribute hiddentype=hide name=salepersonCode
          attribute hiddentype=hide name=salepersonName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
          attribute hiddentype=hide name=valuationclassID
          attribute hiddentype=hide name=valuationclassCode
          attribute hiddentype=hide name=valuationclassName
          attribute hiddentype=hide name=valuationareaID
          attribute hiddentype=hide name=valuationareaCode
          attribute hiddentype=hide name=valuationareaName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
  business-document name=OTBD207 type=OTBD207 version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=movementtypeCode process-expression=007
          attribute data-type=java.lang.String name=stocktypeCode process-expression=007
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=autoclose
        attribute hiddentype=hide name=incoterm
        attribute hiddentype=hide name=invoice_receipt
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=flow_refdocdate
        attribute hiddentype=hide name=customer_name
        attribute hiddentype=hide name=customer_taxno
        attribute hiddentype=hide name=customer_address
        attribute hiddentype=hide name=customer_road
        attribute hiddentype=hide name=customer_subtistrict
        attribute hiddentype=hide name=customer_district
        attribute hiddentype=hide name=customer_city
        attribute hiddentype=hide name=customer_zipcode
        attribute hiddentype=hide name=customer_country
        attribute hiddentype=hide name=contact_name
        attribute hiddentype=hide name=contact_address
        attribute hiddentype=hide name=contract_road
        attribute hiddentype=hide name=contract_subtistrict
        attribute hiddentype=hide name=contract_district
        attribute hiddentype=hide name=contract_city
        attribute hiddentype=hide name=contract_zipcode
        attribute hiddentype=hide name=contract_country
        attribute hiddentype=hide name=payer_name
        attribute hiddentype=hide name=payer_taxno
        attribute hiddentype=hide name=payer_address
        attribute hiddentype=hide name=payer_road
        attribute hiddentype=hide name=payer_subtistrict
        attribute hiddentype=hide name=payer_district
        attribute hiddentype=hide name=payer_city
        attribute hiddentype=hide name=payer_zipcode
        attribute hiddentype=hide name=payer_country
        attribute hiddentype=hide name=cost_amount
        attribute hiddentype=hide name=exchangerate
        attribute hiddentype=hide name=fixrate
        attribute hiddentype=hide name=after_exchange_amount
        attribute hiddentype=hide name=discount_amount
        attribute hiddentype=hide name=after_exchange_discount
        attribute hiddentype=hide name=extra_discount_rate
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=after_exchange_extra_discount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=after_exchange_netamount_before_vat
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=after_exchange_vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=after_exchange_netamount_after_vat
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=currencyID
        attribute hiddentype=hide name=currencyCode
        attribute hiddentype=hide name=currencyName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=batchno
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=price
          attribute hiddentype=hide name=amount
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=fixrate
          attribute hiddentype=hide name=after_exchange_amount
          attribute hiddentype=hide name=discount_rate
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=after_exchange_discount
          attribute hiddentype=hide name=discount_cash
          attribute hiddentype=hide name=after_exchange_discount_cash
          attribute hiddentype=hide name=discount_unit
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=after_exchange_discount_value
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=after_exchange_netamount_before_vat
          attribute hiddentype=hide name=vat_rate
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=after_exchange_vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=after_exchange_netamount_after_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=cost_per_unit
          attribute hiddentype=hide name=cost_amount
          attribute hiddentype=hide name=cost_per_unit_after_adjust
          attribute hiddentype=hide name=cost_amount_after_adjust
          attribute hiddentype=hide name=secondprice
          attribute hiddentype=hide name=materialtypeID
          attribute hiddentype=hide name=materialtypeCode
          attribute hiddentype=hide name=materialtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
          attribute hiddentype=hide name=stocktypeID
          attribute hiddentype=hide name=stocktypeCode
          attribute hiddentype=hide name=stocktypeName
          attribute hiddentype=hide name=salegroupID
          attribute hiddentype=hide name=salegroupCode
          attribute hiddentype=hide name=salegroupName
          attribute hiddentype=hide name=salepersonID
          attribute hiddentype=hide name=salepersonCode
          attribute hiddentype=hide name=salepersonName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
          attribute hiddentype=hide name=valuationclassID
          attribute hiddentype=hide name=valuationclassCode
          attribute hiddentype=hide name=valuationclassName
          attribute hiddentype=hide name=valuationareaID
          attribute hiddentype=hide name=valuationareaCode
          attribute hiddentype=hide name=valuationareaName
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPrintItemModel name=PrintItem
  business-document name=OB type=OB version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=shippingpoint_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("shippingpoint_name"):""
        attribute data-to=shippingpoint_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("address"):""
        attribute data-to=shippingpoint_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("city"):""
        attribute data-to=shippingpoint_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("zipcode"):""
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").get(0)).getString("vatbranch_name"):""
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").get(0)).getString("vatbranch_name"):""
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=contact_addressbook_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("contactname"):""
        attribute data-to=contact_position data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("position"):""
        attribute data-to=contact_addressbook_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("address"):""
        attribute data-to=contact_addressbook_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("tel"):""
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
        attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
        attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=document_categoryCode data-to=document_categoryCode data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "OB" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_OUTBOUNDDELIVERY
        init-attribute-display
          attributes filter-field=cn_status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ปริมาณ fieldname=quantity
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=(($ITEM.{"vat_amount"}*100)/$ITEM.{"netamount_before_vat"})+"%"
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=((($ITEM.{"vat_amount"}*100)/$ITEM.{"netamount_before_vat"})*$ITEM.{"netamount_before_vat"})/100
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_OUTBOUNDDELIVERY
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=status_asset process-expression=1
          attribute data-type=java.lang.String name=consign_status process-expression=1
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliverySerialNumberItemModel name=SerialNumberItem
          attribute data-type=java.lang.String name=status_SerialNumber process-expression=1
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryCollectionItemModel name=CollectionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "OB" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "OB" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "OB" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "OB" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "OB" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "OB" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_OUTBOUNDDELIVERY
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=ราคา/หน่วย fieldname=price_per_unit
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-to=quantity data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"quantity"}-$ITEM.{"delivery_unit"}
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"price_per_unit"}
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=netamount_before_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"delivery_unit"}))
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})))*0.07
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"delivery_unit"}))+(($ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})))*0.07)
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=delivery_unit data-to=receive_unit data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=vat_base data-to=vat_base data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
          attribute data-to=ref_materialCode data-type=java.lang.String isGroup=false process-expression=$F.{ "MaterialFacade", $ITEM.getString("materialCode") }.getString("materialgroupCode")
        attributes data-from=AssetItem data-to=AssetItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAssetItemModel
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliverySerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliverySkuItemModel name=SkuItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialPackageItemModel name=MaterialPackageItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAssetItemModel name=AssetItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryCollectionItemModel name=CollectionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryReturnPaymentItemModel name=ReturnPaymentItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAttachItemModel name=AttachItem
  business-document name=OB5 type=OB5 version=1
    validation enable=true end-date=unbound start-date=04/02/2010 suspend=false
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
      init-attribute-member businessdocument-from=Outlineagreement data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Outlineagreement item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=OutlineagreementItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=lotno data-to=batchno data-type=java.lang.String isGroup=false
          attribute data-from=price data-to=price data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=1
          attribute data-from=discountrate data-to=discount_rate data-type=java.lang.Double isGroup=false
          attribute data-from=discountamount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discountunit data-to=discount_unit data-type=java.lang.Double isGroup=false
          attribute data-from=vatrate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=vatamount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=shippingpoint_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("shippingpoint_name"):""
        attribute data-to=shippingpoint_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("address"):""
        attribute data-to=shippingpoint_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("city"):""
        attribute data-to=shippingpoint_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("ShippingpointItem").get(0)).getString("zipcode"):""
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").get(0)).getString("vatbranch_name"):""
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("BusinessplaceItem").get(0)).getString("vatbranch_name"):""
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=contact_addressbook_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("contactname"):""
        attribute data-to=contact_position data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("position"):""
        attribute data-to=contact_addressbook_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("address"):""
        attribute data-to=contact_addressbook_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getProperty("VendorContactItem").get(0)).getString("tel"):""
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
        attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
        attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=document_categoryCode data-to=document_categoryCode data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "OB" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_OUTBOUNDDELIVERY
        init-attribute-display
          attributes filter-field=cn_status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ปริมาณ fieldname=quantity
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=(($ITEM.{"vat_amount"}*100)/$ITEM.{"netamount_before_vat"})+"%"
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=((($ITEM.{"vat_amount"}*100)/$ITEM.{"netamount_before_vat"})*$ITEM.{"netamount_before_vat"})/100
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_OUTBOUNDDELIVERY
    init-value
      init-attribute-member
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=status_asset process-expression=1
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliverySerialNumberItemModel name=SerialNumberItem
          attribute data-type=java.lang.String name=status_SerialNumber process-expression=1
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryCollectionItemModel name=CollectionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double isGroup=false process-expression=0
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "OB5" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "OB5" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "OB5" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_OB5_deleteRow
          predefine-mapping ⇒ GEN_SD_INITIAL_OUTBOUNDDELIVERY
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=return_status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=ราคา/หน่วย fieldname=price_per_unit
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel
          attribute data-from=delivery_unit data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.getDouble("delivery_unit"))*$ITEM.{"price_per_unit"}
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-to=extra_discount_amount data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-to=netamount_before_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*(($ITEM.getDouble("delivery_unit"))*$ITEM.{"price_per_unit"}))
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*(($ITEM.getDouble("delivery_unit"))*$ITEM.{"price_per_unit"})))*0.07
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*(($ITEM.getDouble("delivery_unit"))*$ITEM.{"price_per_unit"}))+(($ITEM.{"amount"}-(($ITEM.{"extra_discount_amount"}/$ITEM.{"quantity"})*(($ITEM.getDouble("delivery_unit"))*$ITEM.{"price_per_unit"})))*0.07)
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=delivery_unit data-to=receive_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-from=netamount_before_vat data-to=netamount_before_extra_discount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
          attribute data-to=stockstatusCode data-type=java.lang.String default-value=QI isGroup=false
          attribute data-to=ref_materialCode data-type=java.lang.String isGroup=false process-expression=$F.{ "MaterialFacade", $ITEM.getString("materialCode") }.getString("materialgroupCode")
    states
    hidden
      attribute-member data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliverySerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliverySkuItemModel name=SkuItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryMaterialPackageItemModel name=MaterialPackageItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAssetItemModel name=AssetItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryCollectionItemModel name=CollectionItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryReturnPaymentItemModel name=ReturnPaymentItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AA_P_003_Update_Status_Assets_Outbound`, `AA_P_006_Update_Outbounddelivery_Is_Asset`, `BTNC_01_01_01_Create_OB_From_IB`, `BTNC_01_03_01_Load_OB_From_API_OUB`, `BTNC_01_03_02_Create_OB_From_SO`, `F_17_09_Update_Outbound_Stocktype_Stockstatus`, `F_30_01_Update_OB5_AfterCreate`, `F_30_01_Update_OB_AfterCreate`, `F_65_02_CreateOB5_From_TSR`, `F_65_02_CreateOB_From_TSR`, `F_65_03_Update_Price_Outbound`, `F_65_03_Update_Price_Outbound5`, `F_65_04_Update_Price_per_unit_Outbound`, `F_65_05_Update_discount_value_Outbound`, `F_65_06_Update_MaterialItem_Amount_Outbound`, `F_65_07_Update_Header_Amount_Outbound`, `F_65_08_Update_AdjustVat_OB`, `GE N_SD_AfterCreate_OB5`, `GEN_FI_P_STATUS2_OB5_auto_AR5`, `GEN_FI_P_STATUS2_OB_AR345`, `GEN_FI_P_STATUS2_OB_AR345_UNDO`, `GEN_FI_UPDATE_OB5_from_POSDayend`, `GEN_FI_UPDATE_OB5_from_POSDayend_undo`, `GEN_GGW_NETTING_018_CREATE_OB`, `GEN_GGW_SellStock_P_003_createOBGoldpaid`, `GEN_GGW_WEBHOOK_OB`, `GEN_MM_OB_Update_stockType`, `GEN_MM_P_Inb_002_Update_Inb_Status_By_Sinv_Undo`, `GEN_MM_P_Outb_001_Update_Outb_Status_By_Invoice`, `GEN_PC_INITIAL_OB5_deleteRow`, `GEN_PC_P_OB_notAR3`, `GEN_PC_P_OB_notAR3_revert`, `GEN_SD_006_Update_getCN_newSTX`, `GEN_SD_INITIAL_OUTBOUNDDELIVERY`, `GEN_SD_OB_AfterCreate`, `GEN_SD_OB_Update_PricePerUnit`, `GEN_SD_P_006_getMaterialItem_byOB5`, `GEN_SD_P_006_groupMaterialItem_byOB5`, `GEN_SD_P_UpdateCost_OB5`, `GEN_SD_P_Update_OB_status`, `GEN_SD_P_Update_OB_status_UNDO`, `GEN_SD_UPDATE_OUTBOUNDDELIVERY`, `GOLDX_TRADE_OB_INIT_SKUITEM`, `GoldTrade_API_Netting_OB_Sumvalue`, `GoldTrade_API_P_Netting_createOB`, `Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY`, `LoadPage_OB`, `Load_Data_OB`, `Not_Used_F_17_08_Update_Outbound_Cost_GI`, `UPDATE_OB5_FOR_TSR2`, `Update_OB_By_Consigment_Undo`, `Update_OB_Cost_From_GR_GI`, `Update_OB_Cost_From_GR_GI_SKU`, `Update_Outbounddelivery_Stockstatus_By_Movement`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddelivery_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  outbounddeliveryoutbounddelivery A , businesspartnerbusinesspartner C, currencycurrency E, branchbranch B, businesspartnerbusinesspartner D WHERE  A.PAYERID = D.ID AND  A.CUSTOMERID = C.ID AND  A.BRANCHID = B.ID AND  A.CURRENCYID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddelivery_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddelivery_L.jrxml`

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverychangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.outbounddeliveryID  FROM  outbounddeliveryoutbounddeliverychangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND OUTBOUNDDELIVERYID=$P{masterid}
```

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverychangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverychangestateitem_L.jrxml`

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverymaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.outbounddeliveryID  FROM  outbounddeliveryoutbounddeliverymaterialitem A , salegroupsalegroup H, employeeemployee K, warehousewarehouse F, sale_personsale_person I, materialmaterial B, batchprofilebatchprofile L, valuationareavaluationarea S, materialtypematerialtype D, stocktypestocktype G, serialprofileserialprofile M, currencycurrency P, valuationclassvaluationclass R, unitofmeasureunitofmeasure C, movementtypemovementtype E, departmentdepartment J, unitofmeasureunitofmeasure O, unitofmeasureunitofmeasure Q, unitofmeasureunitofmeasure N WHERE  A.VALUATIONAREAID = S.ID AND  A.MATERIALTYPEID = D.ID AND  A.HANDLING_UNITID = O.ID AND  A.VALUATIONCLASSID = R.ID AND  A.REQUISITIONERID = K.ID AND  A.SALEGROUPID = H.ID AND  A.ORDER_UNITID = C.ID AND  A.CURRENCYID = P.ID AND  A.MATERIALID = B.ID AND  A.SECOND_UNITID = Q.ID AND  A.BATCHPROFILEID = L.ID AND  A.STOCKTYPEID = G.ID AND  A.SALEPERSONID = I.ID AND  A.SERIALPROFILEID = M.ID AND  A.WAREHOUSEID = F.ID AND  A.REQUISITION_DEPARTMENTID = J.ID AND  A.WEIGHT_UNITID = N.ID AND  A.MOVEMENTTYPEID = E.ID AND OUTBOUNDDELIVERYID=$P{masterid}
```

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverymaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverymaterialitem_L.jrxml`

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliveryprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.outbounddeliveryID  FROM  outbounddeliveryoutbounddeliveryprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND OUTBOUNDDELIVERYID=$P{masterid}
```

### `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliveryprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliveryprintitem_L.jrxml`

### `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddelivery_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddelivery_L.jrxml`

### `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddelivery_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/outbounddelivery/form/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddelivery_L.jrxml`

### `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverychangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.OUTBOUNDDELIVERYID  FROM  outbounddeliveryoutbounddeliverychangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND OUTBOUNDDELIVERYID=$P{masterid}
```

### `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverychangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliverychangestateitem_L.jrxml`

### `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliveryprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.OUTBOUNDDELIVERYID  FROM  outbounddeliveryoutbounddeliveryprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND OUTBOUNDDELIVERYID=$P{masterid}
```

### `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliveryprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/outbounddelivery/report/outbounddelivery/outbounddelivery/outbounddeliveryoutbounddeliveryprintitem_L.jrxml`

