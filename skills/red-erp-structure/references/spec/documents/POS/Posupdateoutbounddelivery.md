# Posupdateoutbounddelivery — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PosupdateoutbounddeliveryFacade |
| โมดูล | POS |
| ตารางหลัก | `posupdateoutbounddeliveryposupdateoutbounddelivery` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `posupdateoutbounddeliveryposupdateoutbounddelivery` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | labelDate |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| shippingpoint_name | String | varchar(64) | YES |  |  | ที่อยู่จัดส่ง / shippingpoint_name | text | Y |  |
| shippingpoint_address | String | varchar(64) | NO |  |  | ที่อยู่ สถานที่ส่ง / shippingpoint_address | text |  |  |
| shippingpoint_city | String | varchar(64) | NO |  |  | จังหวัด สถานที่ส่ง / shippingpoint_city | text |  |  |
| shippingpoint_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ สถานที่ส่ง / shippingpoint_zipcode | text |  |  |
| consigment_stockstatus | String | varchar(64) | NO |  |  | stockstatus ของสินค้าฝากปลายทาง / consigment_stockstatus | text |  |  |
| distribute_profit | String | varchar(64) | NO |  |  | ปันส่วนรายได้ / distribute_profit | select |  | opt: distribute_profit |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / extra_discount_value | textNumber2p |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | textNumber2p |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| sales_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสดจากการขาย (ระบุ) / sales_discount_value | text |  |  |
| sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสดจากการขาย / sales_discount_amount | textNumber2p |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| cur_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / cur_netamount_before_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / cur_vat_amount | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / cur_netamount_after_vat | textNumber2p |  |  |
| marketting_type | Integer | decimal(10,0) | NO | 0 |  | ประเภทรายการส่งเสริมการขาย / marketting_type | select |  | opt: marketting_type |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |
| gain_point | Integer | decimal(10,0) | NO | 0 |  | ยอดคะแนนที่ได้รับ / gain_point | textNumber |  |  |
| expire_date | Date | date | NO |  |  | วันที่หมดอายุ / expire_date | textDate |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / pos_document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขาย / pos_saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / pos_branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / pos_businesspartner | text | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสข้อมูลลูกค้าตามใบกำกับภาษี / pos_vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อข้อมูลลูกค้าตามใบกำกับภาษี / pos_vat_businesspartnerName | labelTextL | Y |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / pos_outlet | text | Y |  |
| outletName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / pos_storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationtoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationtoCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บปลายทาง / pos_storagelocationto | text |  |  |
| storagelocationtoName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / pos_movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / pos_movementtypeName | labelTextL | Y |  |
| rebateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rebateCode | String | varchar(64) | NO |  |  | รูปแบบคำนวณคะแนนสะสม / pos_rebate | text |  |  |
| rebateName | String | varchar(64) | NO |  |  |  |  |  |  |
| memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| memberCode | String | varchar(64) | NO |  |  | ข้อมูลสมาชิก / pos_member | text |  |  |
| memberName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | สถานที่ออกของ / pos_deliveryplace | text | Y |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / pos_createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / pos_createbyName | labelTextL |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  | รายการส่งเสริมการขาย / promotion | eba_labelNumberR |  |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / pos_promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  | รายการส่งเสริมการขาย / promotion | labelText |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / pos_currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มการขาย / pos_salegroup | text |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| campaignID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| campaignCode | String | varchar(64) | NO |  |  | รายการ Campaign / pos_campaign | text |  |  |
| campaignName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE posupdateoutbounddeliveryposupdateoutbounddelivery_UIL(TXNO
)

### MaterialItem — `posupdateoutbounddeliveryposupdateoutbounddeliverymaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่ส่ง / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| is_asset | String | varchar(64) | NO |  |  | เป็นสินทรัพย์หรือไม่ / is_asset | labelText |  |  |
| status_asset | String | varchar(64) | NO |  |  | สถานะการทำทรัพย์สิน / status_asset | labelText |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามนโยบาย / policy_price | eba_labelNumber2pR |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามนโยบาย / policy_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| consign_status | String | varchar(64) | NO |  |  | สถานะสินค้าฝาก / consign_status | labelText |  |  |
| receive_unit | Double | decimal(21,5) | NO | 0.00000 |  | ยอดส่งแล้ว / receive_unit | eba_labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber2pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| settle_status | Integer | decimal(10,0) | NO | 0 |  | สถานะ Settle / settle_status | eba_labelNumberR |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / pos_material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / pos_material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / pos_order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / pos_branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / pos_handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / pos_weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / pos_stockstatus | labelText | Y |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / pos_batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / pos_serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / pos_storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / pos_stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / pos_itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / pos_ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  | รายการส่งเสริมการขาย / promotion | eba_labelNumberR |  |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / pos_promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  | รายการส่งเสริมการขาย / promotion | labelText |  |  |
| specialconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialconditionCode | String | varchar(64) | NO |  |  | รายการ special condition / pos_specialcondition | labelText |  |  |
| specialconditionName | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / pos_base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSUPDATEOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSUPDATEOUTBOUNDDELIVERY_UIL(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### PromotionItem — `posupdateoutbounddeliveryposupdateoutbounddeliverypromotionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  | รายการส่งเสริมการขาย / promotion | eba_labelNumberR |  |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / pos_promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  | รายการส่งเสริมการขาย / promotion | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSUPDATEOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSUPDATEOUTBOUNDDELIVERY_UIL(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### InvoiceItem — `posupdateoutbounddeliveryposupdateoutbounddeliveryinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / pos_taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / pos_customer | labelText | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / pos_movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / pos_movementtypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSUPDATEOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSUPDATEOUTBOUNDDELIVERY_UIL(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### ReferenceTaxInvoiceItem — `posupdateoutbounddeliveryposupdateoutbounddeliveryreferencetaxinvoiceitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| taxinvoice_txno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| quantity | Double | (ไม่มีคอลัมน์) |  |  |  | ปริมาณสินค้าที่ส่ง / quantity | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| cn_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินลดหนี้สะสม / cn_amount | eba_labelNumber2pR |  |  |
| cn_used_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินลดหนี้ครั้งนี้ / cn_used_amount | eba_labelNumber2pR |  |  |
| cn_used_status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะการลดหนี้ / cn_used_status | labelText |  |  |
| cn_balance | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินที่ลดหนี้ได้ / cn_balance | eba_labelNumber2pR |  |  |
| settlement_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหต / Remark | textarea |  |  |
| vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราภาษีมูลค่าเพิ่ม / vat_rate | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| cn_qty | Double | (ไม่มีคอลัมน์) |  |  |  | ปริมาณลดหนี้ครั้งนี้ / cn_qty | eba_labelNumber2pR |  |  |
| cn_qty_status | Integer | (ไม่มีคอลัมน์) |  |  |  | สถานะปริมาณการลดหนี้ / cn_qty_status | eba_labelNumberR |  |  |
| price_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| discount_reference | String | (ไม่มีคอลัมน์) |  |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| discount_value | String | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด / extra_discount_value | textNumber2p |  |  |
| reference_price | Double | (ไม่มีคอลัมน์) |  |  |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| doc_qty | Double | (ไม่มีคอลัมน์) |  |  |  | ปริมาณสินค้าตามเอกสาร / doc_qty | eba_labelNumber2pR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / pos_material | labelText | Y |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| itemcategoryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| itemcategoryCode | String | (ไม่มีคอลัมน์) |  |  |  | itemcategory / pos_itemcategory | labelText | Y |  |
| itemcategoryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| order_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับที่รับ / pos_order_unit | labelText | Y |  |
| order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| batchnumberID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| batchnumberCode | String | (ไม่มีคอลัมน์) |  |  |  | Batch Number / pos_batchnumber | labelText |  |  |
| batchnumberName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| serialnumberID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| serialnumberCode | String | (ไม่มีคอลัมน์) |  |  |  | Serial Number / pos_serialnumber | labelText |  |  |
| serialnumberName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CollectionItem — `posupdateoutbounddeliveryposupdateoutbounddeliverycollectionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| colletion_category | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / colletion_category | labelText |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / pos_itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSUPDATEOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSUPDATEOUTBOUNDDELIVERY_UIL(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### PaymentItem — `posupdateoutbounddeliveryposupdateoutbounddeliverypaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / paymedium_date | labelDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| cash_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดรับ / cash_in | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentcardCode | String | varchar(64) | NO |  |  | ประเภทบัตรเครดิต | labelText |  |  |
| paymentcardName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSUPDATEOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSUPDATEOUTBOUNDDELIVERY_UIL(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### DistributeprofitcenterItem — `posupdateoutbounddeliveryposupdateoutbounddeliverydistributeprofitcenteritem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | (ไม่มีคอลัมน์) |  |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหต / Remark | textarea |  |  |
| profitcenterID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterCode | String | (ไม่มีคอลัมน์) |  |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### AttachItem — `posupdateoutbounddeliveryposupdateoutbounddeliveryattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSUPDATEOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSUPDATEOUTBOUNDDELIVERY_UIL(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSUPDATEOUTBOUNDDELIVERYID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Posupdateoutbounddeliverycur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Posupdateoutbounddeliveryextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Posupdateoutbounddeliverycur_discount_amount(){_setValue_From_Field('cur_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Posupdateoutbounddeliveryvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posupdateoutbounddeliverydiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posupdateoutbounddeliverycur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Posupdateoutbounddeliverycur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Posupdateoutbounddeliverypromotion_discount_amount(){_setValue_From_Field('promotion_discount_amount', _get_Round_Number(_get_Summation_Field('promotion_discount_amount','DeleteItemFormPromotionItem')));}

/*calculate*/function Posupdateoutbounddeliverynetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Posupdateoutbounddeliveryamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posupdateoutbounddeliverycur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Posupdateoutbounddeliveryduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Posupdateoutbounddeliverynetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemquantityconstrain(){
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

/*calculate*/function PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Posupdateoutbounddeliverycur_vat_amount(); }catch(Exception){}try {Posupdateoutbounddeliverycur_discount_amount(); }catch(Exception){}try {Posupdateoutbounddeliverypromotion_discount_amount(); }catch(Exception){}try {Posupdateoutbounddeliverycur_netamount_before_vat(); }catch(Exception){}try {Posupdateoutbounddeliveryduedate(); }catch(Exception){}try {Posupdateoutbounddeliverydiscount_amount(); }catch(Exception){}try {PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat(); }catch(Exception){}try {Posupdateoutbounddeliveryextra_discount_amount(); }catch(Exception){}try {Posupdateoutbounddeliveryvat_amount(); }catch(Exception){}try {Posupdateoutbounddeliverynetamount_before_vat(); }catch(Exception){}try {Posupdateoutbounddeliverycur_amount(); }catch(Exception){}try {PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount(); }catch(Exception){}try {Posupdateoutbounddeliveryamount(); }catch(Exception){}try {Posupdateoutbounddeliverycur_netamount_after_vat(); }catch(Exception){}try {Posupdateoutbounddeliverynetamount_after_vat(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();Posupdateoutbounddeliverynetamount_after_vat();Posupdateoutbounddeliverycur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();Posupdateoutbounddeliverynetamount_after_vat();Posupdateoutbounddeliverycur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Posupdateoutbounddeliverycur_vat_amount();Posupdateoutbounddeliveryvat_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Posupdateoutbounddeliveryextra_discount_amount();Posupdateoutbounddeliverycur_amount();Posupdateoutbounddeliveryamount();}if(field == 'updateMaster.txDate'){Posupdateoutbounddeliveryduedate();}if(field == 'updateMaster.exchange_rate'){Posupdateoutbounddeliverycur_vat_amount();Posupdateoutbounddeliverycur_discount_amount();Posupdateoutbounddeliverycur_amount();Posupdateoutbounddeliverycur_netamount_before_vat();Posupdateoutbounddeliverycur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Posupdateoutbounddeliverycur_discount_amount();Posupdateoutbounddeliverydiscount_amount();}if(field == 'updateMaster.credit_term'){Posupdateoutbounddeliveryduedate();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.quantity'){PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.extra_discount_value'){Posupdateoutbounddeliveryextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Posupdateoutbounddeliverycur_netamount_before_vat();Posupdateoutbounddeliverynetamount_before_vat();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.discount_value'){PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.price_per_unit'){PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount();}if(field == 'DeleteItemFormPromotionItem.promotion_discount_amount'){Posupdateoutbounddeliverypromotion_discount_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();Posupdateoutbounddeliverynetamount_after_vat();Posupdateoutbounddeliverycur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();Posupdateoutbounddeliverynetamount_after_vat();Posupdateoutbounddeliverycur_netamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormPromotionItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReferenceTaxInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPromotionItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReferenceTaxInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.quantity') {
  PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PosupdateoutbounddeliveryMaterialItemPosupdateoutbounddeliveryMaterialItemquantityconstrain();/*validate*/}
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.quantity'){PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.price_per_unit'){PosupdateoutbounddeliveryReferenceTaxInvoiceItemPosupdateoutbounddeliveryReferenceTaxInvoiceItemdiscount_amount();} 
 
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
business-documents type=Posupdateoutbounddelivery
  standard
    states
    task-list
  business-document name=Posupdateoutbounddelivery type=Posupdateoutbounddelivery version=1
    states
    validation enable=true end-date=unbound start-date=06/07/2017 suspend=false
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
```

