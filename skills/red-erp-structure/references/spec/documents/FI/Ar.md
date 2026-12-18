# Ar —  ใบตั้งลูกหนี้ขายสินค้า (AR4) / ใบเพิ่มหนี้จากการขาย (AR6)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ArFacade |
| โมดูล | FI |
| ตารางหลัก | `arar` (UAT ~57 แถว) |
| รุ่นย่อย (businessdocumentextend) | AR,AR1,AR2,AR3,AR4,AR5,AR6,AR7,AR7_DRAFT,ARC,ARD,ARS,Ar,QAR |
| ใช้ใน BP | AR7_DRAFT, GEN_FI_005_AR, GEN_FI_005_AR1, GEN_FI_005_AR2, GEN_FI_005_AR3, GEN_FI_005_AR4, GEN_FI_005_AR4_copy, GEN_FI_005_AR5, GEN_FI_005_AR6, GEN_FI_005_AR7, GEN_FI_020_CREATE_STX, QUICK_SD_003_AR, Test_GL_AR, Test_GL_AR2 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `arar` (UAT ~57 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | NO | 0000-00-00 | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | NO | 0000-00-00 |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | NO | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | NO | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| paymenttype | String | varchar(64) | NO |  |  | ประเภทการรับชำระเงิน / paymenttype | select |  | opt: paymenttype |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(250) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | labelNumberR |  |  |
| duedate | Date | date | NO |  | MUL | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล (ระบุ) / extra_discount_value | text |  |  |
| sales_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสด (ระบุ) / sales_discount_value | text |  |  |
| post_remark | String | varchar(64) | NO |  |  | คำอธิบายการลงบัญชี / post_remark | labelTextL |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_profit | String | varchar(64) | NO |  |  | ปันส่วนรายได้ / distribute_profit | select |  | opt: distribute_profit |
| negative_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดหนี้การค้า / negative_adjust | textNumber2p |  |  |
| negative_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดหนี้อัตราแลกเปลี่ยน / negative_adjust_from_exchangerate | textNumber2p |  |  |
| negative_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงลดหนี้อื่นๆ / negative_adjust_from_other | textNumber2p |  |  |
| positive_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มหนี้การค้า / positive_adjust | textNumber2p |  |  |
| positive_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มหนี้อัตราแลกเปลี่ยน / positive_adjust_from_exchangerate | textNumber2p |  |  |
| positive_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงเพิ่มหนี้อื่นๆ / positive_adjust_from_other | textNumber2p |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีชำระก่อนหน้า / deposit_after_vat | textNumber2p |  |  |
| prepaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินทดรองชำระก่อนหน้าครั้งนี้ / prepaid_amount | textNumber2p |  |  |
| outstanding | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / outstanding | labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีชำระก่อนหน้า / deposit_before_vat | textNumber2p |  |  |
| deposit_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้างsettlementเงินมัดจำ / deposit_remain_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| deposit_vat | Double | varchar(64) | NO |  |  | ภาษีมูลค่าเพิ่มชำระก่อนหน้า / deposit_vat | textNumber2p |  |  |
| prepaid_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินทดรองชำระก่อนหน้าทั้งหมด / prepaid_remain_amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด / sales_discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / arap_netamount_before_vat | textNumber2p |  |  |
| arap_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / arap_vat | textNumber2p |  |  |
| arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / arap_netamount_after_vat | textNumber2p |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงิน / cur_amount | textNumber2p |  |  |
| cur_deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีชำระก่อนหน้าตามสกุลเงิน / cur_deposit_before_vat | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิตามสกุลเงิน / cur_netamount_before_vat | textNumber2p |  |  |
| cur_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามสกุลเงิน / cur_discount_amount | textNumber2p |  |  |
| cur_deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มชำระก่อนหน้าตามสกุลเงิน / cur_deposit_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิตามสกุลเงิน / cur_vat_amount | textNumber2p |  |  |
| cur_arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_arap_netamount_before_vat | textNumber2p |  |  |
| cur_deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีชำระก่อนหน้าตามสกุลเงิน / cur_deposit_after_vat | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิตามสกุลเงิน / cur_netamount_after_vat | textNumber2p |  |  |
| cur_arap_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_arap_vat | textNumber2p |  |  |
| cur_arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_arap_netamount_after_vat | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / remain_amount | textNumber2p |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| deduct_type | String | varchar(64) | NO | all |  | หักหนี้หรือไม่ / deduct_type | select |  | opt: deduct_type |
| businesspartner_type | String | varchar(64) | NO |  |  | ชนิดลูกหนี้/เจ้าหนี้ / businesspartner_type | text |  |  |
| extra_field | String | varchar(64) | YES |  |  | ข้อมูลเพิ่มเติม / extra_field | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| deposittype | String | varchar(250) | NO |  |  | รูปแบบการกระจายเงินมัดจำ / deposittype | select |  | opt: deposittype |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(50) | NO |  | MUL | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| main_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| main_currencyCode | String | varchar(250) | NO |  |  | สกุลเงิน / main_currency | text |  |  |
| main_currencyName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| payer_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payer_businesspartnerCode | String | varchar(50) | NO |  | MUL | รหัสชื่อผู้ชำระเงิน / payer_businesspartnerCode | labelTextL |  |  |
| payer_businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อชื่อผู้ชำระเงิน / payer_businesspartnerName | labelTextL |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  | MUL | รหัสคู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(50) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationtoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationtoCode | String | varchar(50) | NO |  |  | สถานที่จัดเก็บปลายทาง / storagelocationto | text |  |  |
| storagelocationtoName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| outletCode | String | varchar(64) | NO |  | MUL | จุดขาย / outlet | text | Y |  |
| outletName | String | varchar(64) | NO |  | MUL |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  | MUL | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  | MUL | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(50) | NO |  |  | ProfitCenter / costcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| businessplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessplaceCode | String | varchar(64) | NO |  |  | รหัสสาขาที่จดทะเบียน / businessplaceCode | labelTextL |  |  |
| businessplaceName | String | varchar(64) | NO |  |  | ชื่อสาขาที่จดทะเบียน / businessplaceName | labelTextL |  |  |
| posidID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| posidCode | String | varchar(64) | YES |  |  | หมายเลขเครื่องPOS / posid | text |  |  |
| posidName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COLLECTION_TYPE` varchar(64), `PROFIT_ASSIGNMENT` varchar(64), `VAT_VALUE` varchar(64), `MATERIAL_CATEGORYID` decimal(10,0), `MATERIAL_CATEGORYCODE` varchar(50), `MATERIAL_CATEGORYNAME` varchar(64), `REQUEST_PERSONCODE` varchar(50), `REQUEST_PERSONNAME` varchar(64), `REQUEST_PERSONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `EXPORT_STATUS` varchar(50), `EXPORT_TIMESTAMP` timestamp, `check_status` varchar(50), `POSTGLTYPE` varchar(250)

index: UNIQUE PRIMARY(id
) · ar_branchcode_idx(BRANCHCODE
) · ar_duedate_idx(DUEDATE
) · ar_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · ar_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · ar_index_branchname(BRANCHNAME
) · ar_index_createbyname(CREATEBYNAME
) · ar_index_parent_refdocno(PARENT_REFDOCNO
) · ar_index_partner(BUSINESSPARTNERNAME
) · ar_index_status(STATUS
) · ar_index_txdate(TXDATE
) · ar_index_txtype(TXTYPE
) · ar_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · ar_movementtypecode_idx(MOVEMENTTYPECODE
) · ar_movementtypename_idx(MOVEMENTTYPENAME
) · ar_outletcode_idx(OUTLETCODE
) · ar_outletname_idx(OUTLETNAME
) · ar_payer_businesspartnercode_idx(PAYER_BUSINESSPARTNERCODE
) · ar_payer_businesspartnername_idx(PAYER_BUSINESSPARTNERNAME
) · ar_salepersoncode_idx(SALEPERSONCODE
) · ar_salepersonname_idx(SALEPERSONNAME
) · ar_ui_flow_refdocno(FLOW_REFDOCNO
) · ar_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · UNIQUE arar_UIL(TXNO
)

### MaterialItem — `ararmaterialitem` (UAT ~69 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปรับปรุงหนี้ / adjust_amount | eba_labelNumber2pR |  |  |
| netamount_before_adjust | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนปรับปรุงหนี้ / netamount_before_adjust | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / vat_amount | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| vat_base_per_unit | Double | decimal(21,5) | NO |  |  | มูลค่าคำนวณภาษีต่อหน่วย / vat_base_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| so_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน SO / so_cost_amount | eba_labelNumber2pR |  |  |
| so_cost_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน SO ตัดชำระแล้ว / so_cost_pay_amount | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| settlement_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน settlement / settlement_quantity | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| reference_detailorderno | String | varchar(64) | NO |  |  | ลำดับอ้างอิงในข้อมูลอ้างอิง / material_detailorderno | labelText |  |  |
| check_tolerance | String | varchar(64) | NO |  |  | ตรวสอบ tolerance / check_tolerance | select |  | opt: check_tolerance |
| tolerance_value_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้ยอดรับชำระต่ำกว่าได้ / tolerance_value_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_value_loss_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้รับชำระต่ำกว่าได้ / tolerance_value_loss_amount | eba_labelNumber2pR |  |  |
| tolerance_value_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้ยอดรับชำระสูงกว่าได้ / tolerance_value_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_value_gain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้รับชำระสูงกว่าได้ / tolerance_value_gain_amount | eba_labelNumber2pR |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีชำระก่อนหน้า / deposit_before_vat | textNumber2p |  |  |
| deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มชำระก่อนหน้า / deposit_vat | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีชำระก่อนหน้า / deposit_after_vat | textNumber2p |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(64) | NO |  |  | สินค้าอ้างอิง / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialsubgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialsubgroupCode | String | varchar(64) | NO |  |  | กลุ่มวัสดุย่อย / materialsubgroup | labelText |  |  |
| materialsubgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `FLOW_REFDOCDATE` date, `TOLERANCE_QUANTITY_LOSS_PERCENT` decimal(21,5), `TOLERANCE_QUANTITY_LOSS_UNIT` decimal(21,5), `TOLERANCE_QUANTITY_GAIN_PERCENT` decimal(21,5), `TOLERANCE_QUANTITY_GAIN_UNIT` decimal(21,5), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(64), `DEPARTMENTNAME` varchar(64), `TOLERANCE_VALUE_LOSS_UNIT` decimal(21,5), `TOLERANCE_VALUE_GAIN_UNIT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp, `DRAMOUNT` decimal(18,2), `GLACCOUNTCODE` varchar(255), `DESCRIPTION` varchar(255), `GLACCOUNTID` varchar(255), `GLACCOUNTNAME` varchar(255), `CRAMOUNT` varchar(255)

index: AR_MATERIAL(MATERIALID
) · UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
) · ararmaterialitem_arid_idx(ARID
) · ararmaterialitem_status_idx(STATUS
) · armaterialitem_arid_idx(ARID
) · armaterialitem_detailorderno_idx(DETAILORDERNO
) · armaterialitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · armaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · armaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · armaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · armaterialitem_materialcode_idx(MATERIALCODE
)

### ReferenceTaxInvoiceItem — `ararreferencetaxinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | อ้างอิงราคามาตรฐาน / reference_price | eba_labelNumber2pR |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| cn_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณลด/เพิ่มหนี้ครั้งนี้ / cn_qty | eba_labelNumber2pR |  |  |
| cn_qty_status | Integer | decimal(10,0) | NO | 0 |  | สถานะปริมาณการลด/เพิ่มหนี้ / cn_qty_status | eba_labelNumberR |  |  |
| cn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินลด/เพิ่มหนี้สะสม / cn_amount | eba_labelNumber2pR |  |  |
| cn_used_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินลด/เพิ่มหนี้ครั้งนี้ / cn_used_amount | eba_labelNumber2pR |  |  |
| cn_used_status | String | varchar(64) | NO |  |  | สถานะการลด/เพิ่มหนี้ / cn_used_status | labelText |  |  |
| cn_balance | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ลด/เพิ่มหนี้ได้ / cn_balance | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| doc_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าตามเอกสาร / doc_qty | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `USED_AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp, `CHECK_RESERVE` decimal(10,0), `ATTACHFILETYPECODE` varchar(255), `ATTACHFILETYPEID` varchar(255), `ATTACHFILETYPENAME` varchar(255), `DESCRIPTION` varchar(255), `ATTACHFILE` varchar(255)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
) · arreferencetaxinvoiceitem_detailorderno_idx(DETAILORDERNO
) · arreferencetaxinvoiceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · arreferencetaxinvoiceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · arreferencetaxinvoiceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### PrepaidItem — `ararprepaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / remain_amount | textNumber2p |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
) · arprepaiditem_detailorderno_idx(DETAILORDERNO
) · arprepaiditem_flow_refdocno_idx(FLOW_REFDOCNO
) · arprepaiditem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · arprepaiditem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### DepositItem — `arardeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / remain_amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### InvoiceItem — `ararinvoiceitem` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะการชำระเงิน / pay_status | labelText |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| POS_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับPOS / POS_txno | labelText |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `VAT_RATE` decimal(21,5), `REMARK` varchar(250), `SETTLEMENT_STATUS` varchar(250), `SETTLEMENT_AMOUNT` decimal(21,5), `REMAIN_AMOUNT` decimal(21,5), `REFDETAILORDERNO` decimal(10,0), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250), `ATTACHFILETYPECODE` varchar(255), `ATTACHFILETYPEID` varchar(255), `ATTACHFILETYPENAME` varchar(255), `DESCRIPTION` varchar(255), `ATTACHFILE` varchar(255)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
) · arinvoiceitem_detailorderno_idx(DETAILORDERNO
) · arinvoiceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · arinvoiceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · arinvoiceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### BillingItem — `ararbillingitem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(64) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### PaymentItem — `ararpaymentitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| cheque_lotno | String | varchar(64) | NO |  |  | เล่มที่เช็ค / cheque_lotno | labelText |  |  |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | รับชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `FLOW_REFDOCNO` varchar(250), `NETAMOUNT_BEFORE_VAT` decimal(21,5), `VAT_RATE` decimal(21,5), `VAT_AMOUNT` decimal(21,5), `NETAMOUNT_AFTER_VAT` decimal(21,5), `SETTLEMENT_STATUS` varchar(250), `SETTLEMENT_AMOUNT` decimal(21,5), `REMAIN_AMOUNT` decimal(21,5), `FLOW_REFDOCTYPE` varchar(250), `PARENT_REFDOCTYPE` varchar(250), `PARENT_REFDOCNO` varchar(250), `REFDETAILORDERNO` decimal(10,0), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(250), `BUSINESSPARTNERNAME` varchar(250), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### WitholdingTaxItem — `ararwitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | YES |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | labelText |  |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| witholdingtax_customer | Double | decimal(21,5) | YES | 0.00000 |  | ผู้มีหน้าที่หัก / witholdingtax_customer | eba_labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีที่หักไว้ / witholdingtax_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_vendorCode | String | varchar(64) | NO |  |  | ผู้ถูกหัก / witholdingtax_vendor | labelText |  |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### CreditNoteItem — `ararcreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText |  |  |
| creditnote_txdate | Date | date | NO |  |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / remain_amount | textNumber2p |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีที่หักไว้ / witholdingtax_amount | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `TAXINVOICE_TXNO` varchar(250), `TAXINVOICE_TXDATE` date, `QUANTITY` decimal(21,5), `PRICE_PER_UNIT` decimal(21,5), `AMOUNT` decimal(21,5), `DISCOUNT_VALUE` varchar(250), `REMARK` varchar(250), `CN_QTY` decimal(21,5), `CN_QTY_STATUS` decimal(10,0), `CN_AMOUNT` decimal(21,5), `CN_USED_AMOUNT` decimal(21,5), `CN_USED_STATUS` varchar(250), `CN_BALANCE` decimal(21,5), `PREVIOUS_DISCOUNT_VALUE_PER_UNIT` decimal(21,5), `REFERENCE_PRICE` decimal(21,5), `DISCOUNT_REFERENCE` varchar(250), `SETTLEMENT_STATUS` varchar(250), `SETTLEMENT_AMOUNT` decimal(21,5), `COST_PER_UNIT` decimal(21,5), `COST_AMOUNT` decimal(21,5), `ST_COST_PER_UNIT` decimal(21,5), `MA_COST_PER_UNIT` decimal(21,5), `REF_ORDERKEY` decimal(10,0), `DOC_QTY` decimal(21,5), `VAT_RATE` decimal(21,5), `DISCOUNT_AMOUNT` decimal(21,5), `VAT_BASE` decimal(21,5), `ORDER_UNITID` decimal(10,0), `ORDER_UNITCODE` varchar(250), `ORDER_UNITNAME` varchar(250), `BATCHNUMBERID` decimal(10,0), `BATCHNUMBERCODE` varchar(250), `BATCHNUMBERNAME` varchar(250), `SERIALNUMBERID` decimal(10,0), `SERIALNUMBERCODE` varchar(250), `SERIALNUMBERNAME` varchar(250)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### ReturnPaymentItem — `ararreturnpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ชำระโดย / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymedium_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymedium_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / paymedium_bookno | labelText |  |  |
| paymedium_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `TAXINVOICE_TXNO` varchar(250), `TAXINVOICE_TXDATE` date, `NETAMOUNT_BEFORE_VAT` decimal(21,5), `VAT_AMOUNT` decimal(21,5), `NETAMOUNT_AFTER_VAT` decimal(21,5), `PAY_AMOUNT` decimal(21,5), `PAY_STATUS` varchar(250), `VAT_YEAR` decimal(10,0), `VAT_MONTH` decimal(10,0), `FLOW_REFDOCTYPE` varchar(250), `FLOW_REFDOCNO` varchar(250), `FLOW_REFDETAILORDERNO` decimal(10,0), `POS_TXNO` varchar(250), `TAXINVOICE_VENDORID` decimal(10,0), `TAXINVOICE_VENDORCODE` varchar(250), `TAXINVOICE_VENDORNAME` varchar(250), `CUSTOMERID` decimal(10,0), `CUSTOMERCODE` varchar(250), `CUSTOMERNAME` varchar(250)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### ReferenceItem — `ararreferenceitem` (UAT ~68 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | อ้างอิงราคามาตรฐาน / reference_price | eba_labelNumber2pR |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปรับปรุงหนี้ / adjust_amount | eba_labelNumber2pR |  |  |
| netamount_before_adjust | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนปรับปรุงหนี้ / netamount_before_adjust | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / vat_amount | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| so_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน SO / so_cost_amount | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| material_property | String | varchar(64) | NO |  |  | คุณสมบัติสินค้า / material_property | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| material_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับอ้างอิงในข้อมูลรายการ / material_detailorderno | eba_labelNumberR |  |  |
| ext_str1 | String | varchar(64) | YES |  |  | ext_str1 / ext_str1 | labelText |  |  |
| ext_str2 | String | varchar(64) | YES |  |  | ext_str2 / ext_str2 | labelText |  |  |
| ext_str3 | String | varchar(64) | YES |  |  | ext_str3 / ext_str3 | labelText |  |  |
| ext_str4 | String | varchar(64) | YES |  |  | ext_str4 / ext_str4 | labelText |  |  |
| ext_str5 | String | varchar(64) | YES |  |  | ext_str5 / ext_str5 | labelText |  |  |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าขาดได้  / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าขาดได้  / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าเกินได้  / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าเกินได้  / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| check_tolerance | String | varchar(64) | NO |  |  | ตรวสอบ tolerance / check_tolerance | select |  | opt: check_tolerance |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(250) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(64) | NO |  |  | สินค้าอ้างอิง / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialsubgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialsubgroupCode | String | varchar(64) | NO |  |  | กลุ่มวัสดุย่อย / materialsubgroup | labelText |  |  |
| materialsubgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text | Y |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | labelText |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มการขาย / salegroup | labelText |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | labelText |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | หน่วยงานขาย / saleorganization | labelText |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| divisionCode | String | varchar(64) | NO |  |  | แผนกการขาย / division | labelText |  |  |
| divisionName | String | varchar(64) | NO |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มคู่ค้า / customergroup | labelText |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสคู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MATERIAL_DESCRIPTION` varchar(250)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
) · ararreferenceitem_arid_idx(ARID
) · ararreferenceitem_materialid_idx(MATERIALID
) · arreferenceitem_detailorderno_idx(DETAILORDERNO
) · arreferenceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · arreferenceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · arreferenceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · arreferenceitem_ui2(FLOW_REFDOCNO
,FLOW_REFDETAILORDERNO
) · arreferencetaxinvoiceitem_detailorderno_idx(DETAILORDERNO
)

### DistributeprofitcenterItem — `arardistributeprofitcenteritem` (UAT ~32 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| profit_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Profit Ratio / profit_ratio | eba_labelNumber2pR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / costcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(64) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(64) | NO |  |  | profitcenter 1 / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `REFITEM_DETAILORDERNO` decimal(10,0), `PROFITCENTERHIERARCHY11ID` decimal(10,0), `PROFITCENTERHIERARCHY11CODE` varchar(64), `PROFITCENTERHIERARCHY11NAME` varchar(64), `PROFITCENTERHIERARCHY13ID` decimal(10,0), `PROFITCENTERHIERARCHY13CODE` varchar(64), `PROFITCENTERHIERARCHY13NAME` varchar(64), `PROFITCENTERHIERARCHY14ID` decimal(10,0), `PROFITCENTERHIERARCHY14CODE` varchar(64), `PROFITCENTERHIERARCHY14NAME` varchar(64), `PROFITCENTERHIERARCHY12ID` decimal(10,0), `PROFITCENTERHIERARCHY12CODE` varchar(64), `PROFITCENTERHIERARCHY12NAME` varchar(64), `PROFITCENTERHIERARCHY9ID` decimal(10,0), `PROFITCENTERHIERARCHY9CODE` varchar(64), `PROFITCENTERHIERARCHY9NAME` varchar(64), `PROFICENTERVIEWID` decimal(10,0), `PROFICENTERVIEWCODE` varchar(64), `PROFICENTERVIEWNAME` varchar(64), `PROFITCENTERHIERARCHY4ID` decimal(10,0), `PROFITCENTERHIERARCHY4CODE` varchar(64), `PROFITCENTERHIERARCHY4NAME` varchar(64), `PROFITCENTERHIERARCHY6ID` decimal(10,0), `PROFITCENTERHIERARCHY6CODE` varchar(64), `PROFITCENTERHIERARCHY6NAME` varchar(64), `PROFITCENTERHIERARCHY2ID` decimal(10,0), `PROFITCENTERHIERARCHY2CODE` varchar(64), `PROFITCENTERHIERARCHY2NAME` varchar(64), `PROFITCENTERHIERARCHY3ID` decimal(10,0), `PROFITCENTERHIERARCHY3CODE` varchar(64), `PROFITCENTERHIERARCHY3NAME` varchar(64), `PROFITCENTERHIERARCHY15ID` decimal(10,0), `PROFITCENTERHIERARCHY15CODE` varchar(64), `PROFITCENTERHIERARCHY15NAME` varchar(64), `PROFITCENTERHIERARCHY10ID` decimal(10,0), `PROFITCENTERHIERARCHY10CODE` varchar(64), `PROFITCENTERHIERARCHY10NAME` varchar(64), `PROFITCENTERHIERARCHY5ID` decimal(10,0), `PROFITCENTERHIERARCHY5CODE` varchar(64), `PROFITCENTERHIERARCHY5NAME` varchar(64), `PROFITCENTERHIERARCHY8ID` decimal(10,0), `PROFITCENTERHIERARCHY8CODE` varchar(64), `PROFITCENTERHIERARCHY8NAME` varchar(64), `PROFITCENTERHIERARCHY7ID` decimal(10,0), `PROFITCENTERHIERARCHY7CODE` varchar(64), `PROFITCENTERHIERARCHY7NAME` varchar(64), `REFITEMDETAILORDERNO` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### SubLedgerItem — `ararsubledgeritem` (UAT ~11 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสคู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `PAYMEDIUM_DATE` date, `MEDIUM_AMOUNT` decimal(21,5), `PAYMEDIUM_TYPE` varchar(250), `CHEQUE_LOTNO` varchar(250), `PAYMEDIUM_CODE` varchar(250), `REFNO1` varchar(250), `REFNO2` varchar(250), `PAYEEID` decimal(10,0), `PAYEECODE` varchar(250), `PAYEENAME` varchar(250), `RECEIVEMETHODID` decimal(10,0), `RECEIVEMETHODCODE` varchar(250), `RECEIVEMETHODNAME` varchar(250), `ITEMCATEGORYID` decimal(10,0), `ITEMCATEGORYCODE` varchar(250), `ITEMCATEGORYNAME` varchar(250)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### SpecialLedgerItem — `ararspecialledgeritem` (UAT ~23 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(64) | NO |  |  | DR / dr | labelText |  |  |
| cr | String | varchar(64) | NO |  |  | CR / cr | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| specialledgerview | String | varchar(64) | NO |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(64) | NO |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `WITHOLDINGTAX_BOOK_NO` varchar(250), `WITHOLDINGTAX_DATE` date, `WITHOLDINGTAX_CUSTOMER` decimal(21,5), `WITHOLDINGTAX_AMOUNT` decimal(21,5), `REMARK` varchar(250), `WITHOLDINGTAX_DEPARTMENTID` decimal(10,0), `WITHOLDINGTAX_DEPARTMENTCODE` varchar(250), `WITHOLDINGTAX_DEPARTMENTNAME` varchar(250), `ITEMCATEGORYID` decimal(10,0), `ITEMCATEGORYCODE` varchar(250), `ITEMCATEGORYNAME` varchar(250), `WITHOLDINGTAX_VENDORID` decimal(10,0), `WITHOLDINGTAX_VENDORCODE` varchar(250), `WITHOLDINGTAX_VENDORNAME` varchar(250)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### ProfitCenterGLItem — `ararprofitcenterglitem` (UAT ~36 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(64) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(64) | NO |  |  | profitcenter 1 / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / costcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `CREDITNOTE_TXNO` varchar(250), `CREDITNOTE_TXDATE` date, `NETAMOUNT_BEFORE_VAT` decimal(21,5), `VAT_VALUE` varchar(250), `VAT_AMOUNT` decimal(21,5), `NETAMOUNT_AFTER_VAT` decimal(21,5), `REMAIN_AMOUNT` decimal(21,5), `WITHOLDINGTAX_AMOUNT` decimal(21,5), `FLOW_REFDOCTYPE` varchar(250), `FLOW_REFDOCNO` varchar(250), `REFDETAILORDERNO` decimal(10,0), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250)

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### CostCenterGLItem — `ararcostcenterglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(64) | NO |  |  | CostCenter ระดับสุดท้าย / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### GLAccountItem — `ararglaccountitem` (UAT ~135 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

### AttachItem — `ararattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARID` decimal(10,0), `ATTACH_FILE` varchar(64), `ATTACH_DATE` date, `MODIFIEDTIMESTAMP` timestamp, `I83` varchar(250), `I73` varchar(250), `I41` varchar(250), `I37` varchar(250), `I72` varchar(250), `I86` varchar(250), `I61` varchar(250), `I50` varchar(250), `I31` varchar(250), `I29` varchar(250), `I64` varchar(250), `I85` varchar(250), `I32` varchar(250), `I10` varchar(250), `I78` varchar(250), `I28` varchar(250), `I49` varchar(250), `I38` varchar(250), `I40` varchar(250), `I90` varchar(250), `I16` varchar(250), `I13` varchar(250), `I26` varchar(250), `I9` varchar(250), `I77` varchar(250), `I76` varchar(250), `I55` varchar(250), `I82` varchar(250), `I87` varchar(250), `I42` varchar(250), `I81` varchar(250), `I48` varchar(250), `I43` varchar(250), `I52` varchar(250), `I74` varchar(250), `I80` varchar(250), `I19` varchar(250), `I79` varchar(250), `I14` varchar(250), `I5` varchar(250), `I27` varchar(250), `I68` varchar(250), `I51` varchar(250), `I30` varchar(250), `I46` varchar(250), `I4` varchar(250), `I24` varchar(250), `I69` varchar(250), `I58` varchar(250), `I15` varchar(250), `I66` varchar(250), `I75` varchar(250), `I56` varchar(250), `I53` varchar(250), `I18` varchar(250), `I6` varchar(250), `I84` varchar(250), `I39` varchar(250), `I47` varchar(250), `I63` varchar(250), `I17` varchar(250), `I70` varchar(250), `I25` varchar(250), `I62` varchar(250), `I35` text, `I20` text, `I65` text, `I54` text, `I7` text, `I45` text, `I23` text, `I8` text, `I34` text

index: UNIQUE AR_UIL(ARID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Arcur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Arcur_discount_amount(){_setValue_From_Field('cur_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Arcur_deposit_before_vat(){_setValue_From_Field('cur_deposit_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Ararap_netamount_after_vat(){_setValue_From_Field('arap_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Arvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')));}

/*calculate*/function Arsales_discount_amount(){_setValue_From_Field('sales_discount_amount', _get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('netamount_after_vat')))));}

/*calculate*/function Ardeposit_remain_amount(){_setValue_From_Field('deposit_remain_amount', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormDepositItem')));}

/*calculate*/function Arcur_deposit_after_vat(){_setValue_From_Field('cur_deposit_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Arprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Arcur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Arcur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * _getValue_From_Field('netamount_after_vat')) ) ;}

/*calculate*/function Arduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Ardeposit_after_vat(){_setValue_From_Field('deposit_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Ardeposit_vat(){_setValue_From_Field('deposit_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')));}

/*calculate*/function Arnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Arcur_arap_vat(){_setValue_From_Field('cur_arap_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Arextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Ararap_vat(){_setValue_From_Field('arap_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Ardiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Arprepaid_amount(){_setValue_From_Field('prepaid_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')));}

/*calculate*/function Arcur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Aramount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Aroutstanding(){_setValue_From_Field('outstanding', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)));}

/*calculate*/function Arcur_arap_netamount_after_vat(){_setValue_From_Field('cur_arap_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Ardeposit_before_vat(){_setValue_From_Field('deposit_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Arcur_deposit_vat(){_setValue_From_Field('cur_deposit_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Arcur_arap_netamount_before_vat(){_setValue_From_Field('cur_arap_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Arvat_type(){_setValue_From_Field('vat_type', (((_getValue_From_Field('movementtypeCode'))=="AR-16") || ((_getValue_From_Field('movementtypeCode'))=="AR-12")|| ((_getValue_From_Field('movementtypeCode'))=="AR-11"))?0:(((((_getValue_From_Field('movementtypeCode'))=="AR-16") || ((_getValue_From_Field('movementtypeCode'))=="AR-12")|| ((_getValue_From_Field('movementtypeCode'))=="AR-11"))?0:(_getValue_From_Field('vat_type')))));}

/*calculate*/function Arprepaid_remain_amount(){_setValue_From_Field('prepaid_remain_amount', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormPrepaidItem')));}

/*calculate*/function Ararap_netamount_before_vat(){_setValue_From_Field('arap_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function ArMaterialItemArMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM2( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*calculate*/function ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function ArPrepaidItemArPrepaidItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function ArDepositItemArDepositItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0)),2));}

/*calculate*/function ArDepositItemArDepositItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0)),2))*1.0),2));}

/*calculate*/function ArInvoiceItemArInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function ArBillingItemArBillingItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function ArBillingItemArBillingItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))));}

/*calculate*/function ArBillingItemArBillingItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function ArBillingItemArBillingItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))));}

/*calculate*/function ArBillingItemArBillingItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)));}

/*calculate*/function ArCreditNoteItemArCreditNoteItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Ararap_netamount_after_vat(); }catch(Exception){}try {Ardeposit_before_vat(); }catch(Exception){}try {Arcur_netamount_before_vat(); }catch(Exception){}try {Arcur_arap_netamount_after_vat(); }catch(Exception){}try {Ardeposit_vat(); }catch(Exception){}try {Arvat_amount(); }catch(Exception){}try {Arnetamount_before_vat(); }catch(Exception){}try {Arcur_vat_amount(); }catch(Exception){}try {Arcur_deposit_before_vat(); }catch(Exception){}try {Arcur_deposit_vat(); }catch(Exception){}try {ArDepositItemArDepositItemvat_amount(); }catch(Exception){}try {Arcur_netamount_after_vat(); }catch(Exception){}try {Aroutstanding(); }catch(Exception){}try {Ararap_netamount_before_vat(); }catch(Exception){}try {ArInvoiceItemArInvoiceItemnetamount_before_vat(); }catch(Exception){}try {ArBillingItemArBillingItemvat_amount(); }catch(Exception){}try {Ardiscount_amount(); }catch(Exception){}try {Arextra_discount_amount(); }catch(Exception){}try {Arprepaid_remain_amount(); }catch(Exception){}try {Ararap_vat(); }catch(Exception){}try {Arvat_type(); }catch(Exception){}try {Arcur_discount_amount(); }catch(Exception){}try {Arduedate(); }catch(Exception){}try {ArMaterialItemArMaterialItemnetamount_after_vat(); }catch(Exception){}try {Arcur_amount(); }catch(Exception){}try {Ardeposit_remain_amount(); }catch(Exception){}try {ArBillingItemArBillingItemdiscount_amount(); }catch(Exception){}try {Arsales_discount_amount(); }catch(Exception){}try {ArPrepaidItemArPrepaidItemvat_amount(); }catch(Exception){}try {ArDepositItemArDepositItemnetamount_before_vat(); }catch(Exception){}try {ArBillingItemArBillingItemnetamount_before_vat(); }catch(Exception){}try {Arprepaid_amount(); }catch(Exception){}try {Arprevoius_discount_amount(); }catch(Exception){}try {ArCreditNoteItemArCreditNoteItemnetamount_before_vat(); }catch(Exception){}try {Arcur_deposit_after_vat(); }catch(Exception){}try {ArBillingItemArBillingItemnetamount_after_vat(); }catch(Exception){}try {ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount(); }catch(Exception){}try {ArBillingItemArBillingItemamount(); }catch(Exception){}try {Aramount(); }catch(Exception){}try {Ardeposit_after_vat(); }catch(Exception){}try {Arcur_arap_netamount_before_vat(); }catch(Exception){}try {Arcur_arap_vat(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.amount'){Arcur_amount();Aramount();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Arcur_vat_amount();Arvat_amount();Arcur_arap_vat();Ararap_vat();}if(field == 'updateMaster.txDate'){Arduedate();}if(field == 'DeleteItemFormInvoiceItem.vat_amount'){ArInvoiceItemArInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormDepositItem.netamount_after_vat'){Arcur_deposit_after_vat();Ardeposit_after_vat();ArDepositItemArDepositItemvat_amount();ArDepositItemArDepositItemnetamount_before_vat();Arcur_vat_amount();Arvat_amount();Ardeposit_vat();Arcur_deposit_vat();Arcur_deposit_before_vat();Arcur_netamount_before_vat();Arnetamount_before_vat();Ardeposit_before_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Arcur_discount_amount();Ardiscount_amount();}if(field == 'DeleteItemFormCreditNoteItem.vat_amount'){ArCreditNoteItemArCreditNoteItemnetamount_before_vat();}if(field == 'DeleteItemFormPrepaidItem.remain_amount'){Arprepaid_remain_amount();}if(field == 'DeleteItemFormBillingItem.vat_value'){ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormBillingItem.discount_value'){ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemdiscount_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.discount_value'){ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.price_per_unit'){ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount();}if(field == 'DeleteItemFormDepositItem.remain_amount'){Ardeposit_remain_amount();}if(field == 'updateMaster.sales_discount_value'){Arsales_discount_amount();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Arextra_discount_amount();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){ArInvoiceItemArInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormBillingItem.price_per_unit'){ArBillingItemArBillingItemamount();ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemdiscount_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){ArMaterialItemArMaterialItemnetamount_after_vat();Ararap_netamount_after_vat();Arcur_arap_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){ArMaterialItemArMaterialItemnetamount_after_vat();Ararap_netamount_after_vat();Arcur_arap_netamount_after_vat();}if(field == 'DeleteItemFormPrepaidItem.netamount_after_vat'){Arprepaid_amount();Aroutstanding();ArPrepaidItemArPrepaidItemvat_amount();}if(field == 'DeleteItemFormBillingItem.quantity'){ArBillingItemArBillingItemamount();ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemdiscount_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'updateMaster.exchange_rate'){Arcur_vat_amount();Arcur_discount_amount();Arcur_deposit_before_vat();Arcur_deposit_after_vat();Arcur_netamount_before_vat();Arcur_netamount_after_vat();Arcur_arap_vat();Arcur_amount();Arcur_arap_netamount_after_vat();Arcur_deposit_vat();Arcur_arap_netamount_before_vat();}if(field == 'updateMaster.credit_term'){Arduedate();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.quantity'){ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount();}if(field == 'DeleteItemFormBillingItem.extra_discount_amount'){ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'updateMaster.movementtypeCode'){Arvat_type();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Arcur_netamount_before_vat();Arnetamount_before_vat();Arcur_arap_netamount_before_vat();Ararap_netamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Arprevoius_discount_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){ArMaterialItemArMaterialItemnetamount_after_vat();Ararap_netamount_after_vat();Arcur_arap_netamount_after_vat();}if(field == 'DeleteItemFormCreditNoteItem.netamount_after_vat'){ArCreditNoteItemArCreditNoteItemnetamount_before_vat();}if(field == 'DeleteItemFormPrepaidItem.vat_rate'){ArPrepaidItemArPrepaidItemvat_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){ArMaterialItemArMaterialItemnetamount_after_vat();Ararap_netamount_after_vat();Arcur_arap_netamount_after_vat();}if(field == 'updateMaster.netamount_after_vat'){Arsales_discount_amount();Arcur_netamount_after_vat();Aroutstanding();}if(field == 'DeleteItemFormDepositItem.vat_rate'){ArDepositItemArDepositItemvat_amount();ArDepositItemArDepositItemnetamount_before_vat();Arcur_vat_amount();Arvat_amount();Ardeposit_vat();Arcur_deposit_vat();Arcur_deposit_before_vat();Arcur_netamount_before_vat();Arnetamount_before_vat();Ardeposit_before_vat();} 
 
 try { flushAllField('DeleteItemFormBillingItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReferenceTaxInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPrepaidItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormBillingItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReferenceTaxInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPrepaidItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ArMaterialItemArMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){ArMaterialItemArMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){ArMaterialItemArMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){ArMaterialItemArMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){ArMaterialItemArMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.quantity'){ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.price_per_unit'){ArReferenceTaxInvoiceItemArReferenceTaxInvoiceItemdiscount_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ArPrepaidItemArPrepaidItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){ArPrepaidItemArPrepaidItemvat_amount();}if(field == 'updateMaster.netamount_after_vat'){ArPrepaidItemArPrepaidItemvat_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ArDepositItemArDepositItemvat_amount(); }catch(Exception){}try {ArDepositItemArDepositItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){ArDepositItemArDepositItemvat_amount();ArDepositItemArDepositItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){ArDepositItemArDepositItemvat_amount();ArDepositItemArDepositItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ArInvoiceItemArInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){ArInvoiceItemArInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){ArInvoiceItemArInvoiceItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ArBillingItemArBillingItemnetamount_after_vat(); }catch(Exception){}try {ArBillingItemArBillingItemamount(); }catch(Exception){}try {ArBillingItemArBillingItemdiscount_amount(); }catch(Exception){}try {ArBillingItemArBillingItemvat_amount(); }catch(Exception){}try {ArBillingItemArBillingItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemdiscount_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){ArBillingItemArBillingItemamount();ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemdiscount_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){ArBillingItemArBillingItemamount();ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemdiscount_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){ArBillingItemArBillingItemvat_amount();ArBillingItemArBillingItemnetamount_before_vat();ArBillingItemArBillingItemnetamount_after_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {ArCreditNoteItemArCreditNoteItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){ArCreditNoteItemArCreditNoteItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){ArCreditNoteItemArCreditNoteItemnetamount_before_vat();} 
 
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
business-documents type=Ar
  standard
    states
    task-list
  business-document name=Ar type=Ar version=1
    states
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
  business-document name=ARS type=ARS version=1
    states
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
  business-document name=ARC type=ARC version=1
    states
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
  business-document name=ARD type=ARD version=1
    states
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
  business-document name=AR type=AR version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=user_destination
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=cost_assignment
        attribute hiddentype=hide name=distribute_cost
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attribute hiddentype=hide name=costcenterID
        attribute hiddentype=hide name=costcenterCode
        attribute hiddentype=hide name=costcenterName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=tolerance_quantity_loss_percent
          attribute hiddentype=hide name=tolerance_quantity_loss_unit
          attribute hiddentype=hide name=tolerance_quantity_gain_percent
          attribute hiddentype=hide name=tolerance_quantity_gain_unit
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ar.ar.ArDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
  business-document name=AR1 type=AR1 version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=PO data-type=red.inf.ar.ar.ArModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
        attributes data-from=PaymentItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_016
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_018
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_020
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_021
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_024
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=discount_amount
        attribute hiddentype=hide name=extra_discount_value
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=arap_netamount_before_vat
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=arap_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=arap_netamount_after_vat
        attribute hiddentype=hide name=deposit_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=prepaid_amount
        attribute hiddentype=hide name=prepaid_remain_amount
        attribute hiddentype=hide name=deposit_remain_amount
        attribute hiddentype=hide name=cur_discount_amount
        attribute hiddentype=hide name=cur_arap_netamount_before_vat
        attribute hiddentype=hide name=cur_deposit_before_vat
        attribute hiddentype=hide name=cur_arap_vat
        attribute hiddentype=hide name=cur_deposit_vat
        attribute hiddentype=hide name=cur_arap_netamount_after_vat
        attribute hiddentype=hide name=cur_deposit_after_vat
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=order_unitCode
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"movementtypeCode"}).equals("AR-18") || red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"movementtypeCode"}).equals("AR-19") || red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"movementtypeCode"}).equals("AR-20")|| red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"movementtypeCode"}).equals("AR-16"))?0:$M.{"vat_type"}
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, $M.{"collection_type"}, "AR1" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
          predefine-mapping ⇒ GEN_FI_P_AR_03_detailordernoMaterial_to_Reference
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=is_settlement filter-field_1=arap_status filter-value=Y filter-value_1=1 filter-value_2=null filter-value_3=null name=PaymentItem
            attribute caption=งวดที่ fieldname=instalment
            attribute caption=วันที่ fieldname=duedate
            attribute caption=ประเภทเงินที่เรียกเก็บ fieldname=materialName
            attribute caption=มูลค่ารวมภาษี fieldname=amount
        attributes data-from=PaymentItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-to=quantity data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-to=price_per_unit data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount "}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_base data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?($ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}):($ITEM.{"netamount_before_vat"})
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=order_unitCode data-type=java.lang.String isGroup=false process-expression=$ITEM.{"order_unitCode"}!=null?$ITEM.{"order_unitCode"}:""
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=ref_materialID data-type=java.lang.Integer isGroup=false process-expression=""
          attribute data-to=ref_materialCode data-type=java.lang.String isGroup=false process-expression=""
          attribute data-to=ref_materialName data-type=java.lang.String isGroup=false process-expression=""
  business-document name=AR2 type=AR2 version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_016
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_018
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_020
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_021
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_024
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=arap_netamount_before_vat
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=arap_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=arap_netamount_after_vat
        attribute hiddentype=hide name=deposit_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=prepaid_amount
        attribute hiddentype=hide name=prepaid_remain_amount
        attribute hiddentype=hide name=deposit_remain_amount
        attribute hiddentype=hide name=cur_arap_netamount_before_vat
        attribute hiddentype=hide name=cur_deposit_before_vat
        attribute hiddentype=hide name=cur_arap_vat
        attribute hiddentype=hide name=cur_deposit_vat
        attribute hiddentype=hide name=cur_arap_netamount_after_vat
        attribute hiddentype=hide name=cur_deposit_after_vat
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR2" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR2" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR2" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR2" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR2" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR2" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
          predefine-mapping ⇒ GEN_FI_P_AR_03_detailordernoMaterial_to_Reference
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=arap_status filter-field_1=is_settlement filter-value=1 filter-value_1=N filter-value_2=null filter-value_3=null name=PaymentItem
            attribute caption=งวดที่ fieldname=instalment
            attribute caption=วันที่ fieldname=duedate
            attribute caption=ประเภทเงินที่เรียกเก็บ fieldname=materialName
            attribute caption=มูลค่ารวมภาษี fieldname=amount
        attributes data-from=PaymentItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-to=quantity data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-to=price_per_unit data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount "}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_base data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?($ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}):($ITEM.{"netamount_before_vat"})
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=order_unitCode data-type=java.lang.String isGroup=false process-expression=$ITEM.{"order_unitCode"}!=null?$ITEM.{"order_unitCode"}:""
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
  business-document name=AR3 type=AR3 version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.ar.ar.ArModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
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
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR3" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_customerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attributes filter-field=cn_status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ยอดรวมภาษี fieldname=tax_netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InvoiceItem data-type=red.inf.ar.ar.ArInvoiceItemModel
          attribute data-from=txNo data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerName data-to=customerName data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$M.{"branchName"}
          attribute data-to=distributionchannelCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("OutletFacade",$M.getString("outletCode"))==null?"":$F.getModel("OutletFacade",$M.getString("outletCode")).getProperty("distributionchannelCode")
          attribute data-to=distributionchannelName data-type=java.lang.String isGroup=false process-expression=$F.getModel("OutletFacade",$M.getString("outletCode"))==null?"":$F.getModel("OutletFacade",$M.getString("outletCode")).getProperty("distributionchannelName")
          attribute data-to=saleorganizationCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("OutletFacade",$M.getString("outletCode"))==null?"":$F.getModel("OutletFacade",$M.getString("outletCode")).getProperty("saleorganizationCode")
          attribute data-to=saleorganizationName data-type=java.lang.String isGroup=false process-expression=$F.getModel("OutletFacade",$M.getString("outletCode"))==null?"":$F.getModel("OutletFacade",$M.getString("outletCode")).getProperty("saleorganizationName")
          attribute data-to=customergroupCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getString("vat_businesspartnerCode"))==null?"":$F.getModel("BusinesspartnerFacade",$M.getString("vat_businesspartnerCode")).getProperty("customergroupCode")
          attribute data-to=customergroupName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getString("vat_businesspartnerCode"))==null?"":$F.getModel("BusinesspartnerFacade",$M.getString("vat_businesspartnerCode")).getProperty("customergroupName")
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.getString("outletCode")
          attribute data-to=outletName data-type=java.lang.String isGroup=false process-expression=$M.getString("outletName")
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getString("taxinvoice_customerCode")
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.getString("taxinvoice_customerName")
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_030
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_016
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=refDocNo data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR3" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR3" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR3" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR3" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR3" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR3" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AR_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
          predefine-mapping ⇒ GEN_FI_INITIAL_AR_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AR_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=จุดขาย fieldname=outletName
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=price_reference data-to=price_reference data-type=java.lang.String isGroup=false
          attribute data-from=discount_reference data-to=discount_reference data-type=java.lang.String isGroup=false
          attribute data-from=tag_price data-to=tag_price data-type=java.lang.Double isGroup=false
          attribute data-from=tag_price_reference data-to=tag_price_reference data-type=java.lang.String isGroup=false
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-from=reference_price_reference data-to=reference_price_reference data-type=java.lang.String isGroup=false
          attribute data-from=reference_price data-to=reference_price data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-from=total_discount_per_unit data-to=total_discount_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_extra_discount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_before_vat data-to=adjust_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_vat data-to=adjust_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_after_vat data-to=adjust_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_base data-to=vat_base data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=outletName data-type=java.lang.String isGroup=false process-expression=$M.{"outletName"}
          attribute data-to=materialsubgroupCode data-type=java.lang.String isGroup=false process-expression=$F.{"MaterialFacade","code="+$ITEM.getString("materialCode")}==null?"":$F.{"MaterialFacade","code="+$ITEM.getString("materialCode")}.getProperty("materialsubgroupCode")
          attribute data-from=batchnumberCode data-to=batchnumberCode data-type=java.lang.String isGroup=false
          attribute data-from=serialnumberCode data-to=serialnumberCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArReturnPaymentItemModel name=ReturnPaymentItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ar.ar.ArSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ar.ar.ArSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ar.ar.ArProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ar.ar.ArCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AR4 type=AR4 version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.ar.ar.ArModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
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
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR4" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_customerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attributes name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=ยอดตั้งหนี้ fieldname=tax_netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InvoiceItem data-type=red.inf.ar.ar.ArInvoiceItemModel
          attribute data-from=txNo data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=pay_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_018
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=refDocNo data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=outletID data-to=outletID data-type=java.lang.Integer isGroup=false
        attribute data-from=outletCode data-to=outletCode data-type=java.lang.String isGroup=false
        attribute data-from=outletName data-to=outletName data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR4" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR4" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR4" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=($M.getProperty("currencyCode")==null || $M.getProperty("currencyCode").equals(""))?$VG.getString("STANDARD_CURRENCY"):$M.getProperty("currencyCode")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=storagelocationCode data-to=storagelocationCode data-type=java.lang.String isGroup=false
        attribute data-from=storagelocationtoCode data-to=storagelocationtoCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR4" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR4" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR4" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AR_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material_groupBarcode
          predefine-mapping ⇒ GEN_FI_INITIAL_AR_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AR_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=จุดขาย fieldname=outletName
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attributes filter-field=status filter-value=2 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=price_reference data-to=price_reference data-type=java.lang.String isGroup=false
          attribute data-from=discount_reference data-to=discount_reference data-type=java.lang.String isGroup=false
          attribute data-from=tag_price data-to=tag_price data-type=java.lang.Double isGroup=false
          attribute data-from=tag_price_reference data-to=tag_price_reference data-type=java.lang.String isGroup=false
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-from=reference_price_reference data-to=reference_price_reference data-type=java.lang.String isGroup=false
          attribute data-from=reference_price data-to=reference_price data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-from=total_discount_per_unit data-to=total_discount_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_extra_discount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_before_vat data-to=adjust_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_vat data-to=adjust_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_after_vat data-to=adjust_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_base data-to=vat_base data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=outletName data-type=java.lang.String isGroup=false process-expression=$M.{"outletName"}
          attribute data-to=materialsubgroupCode data-type=java.lang.String isGroup=false process-expression=$F.{"MaterialFacade","code="+$ITEM.getString("materialCode")}==null?"":$F.{"MaterialFacade","code="+$ITEM.getString("materialCode")}.getProperty("materialsubgroupCode")
          attribute data-from=batchnumberCode data-to=batchnumberCode data-type=java.lang.String isGroup=false
          attribute data-from=serialnumberCode data-to=serialnumberCode data-type=java.lang.String isGroup=false
  business-document name=AR5 type=AR5 version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    reference-filter
      attribute-member data-type=red.inf.ar.ar.ArModel
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute filter-key=IC_001 name=itemcategoryCode
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
          attribute filter-key=IC_016 name=itemcategoryCode
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute filter-key=IC_018 name=itemcategoryCode
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
          attribute filter-key=IC_020 name=itemcategoryCode
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
          attribute filter-key=IC_021 name=itemcategoryCode
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
          attribute filter-key=IC_024 name=itemcategoryCode
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.ar.ar.ArModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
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
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR5" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_customerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attributes filter-field=cn_status filter-value=0 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ยอดลดหนี้ fieldname=tax_netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InvoiceItem data-type=red.inf.ar.ar.ArInvoiceItemModel
          attribute data-from=txNo data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR5" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=pay_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_018
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_032
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=discount_amount
        attribute hiddentype=hide name=arap_netamount_before_vat
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=arap_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=arap_netamount_after_vat
        attribute hiddentype=hide name=deposit_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=prepaid_amount
        attribute hiddentype=hide name=prepaid_remain_amount
        attribute hiddentype=hide name=deposit_remain_amount
        attribute hiddentype=hide name=cur_discount_amount
        attribute hiddentype=hide name=cur_arap_netamount_before_vat
        attribute hiddentype=hide name=cur_deposit_before_vat
        attribute hiddentype=hide name=cur_arap_vat
        attribute hiddentype=hide name=cur_deposit_vat
        attribute hiddentype=hide name=cur_arap_netamount_after_vat
        attribute hiddentype=hide name=cur_deposit_after_vat
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArReturnPaymentItemModel name=ReturnPaymentItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member businessdocument-from=OB5 data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=refDocNo data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR5" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR5" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR5" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=($M.getProperty("currencyCode")==null || $M.getProperty("currencyCode").equals(""))?$VG.getString("STANDARD_CURRENCY"):$M.getProperty("currencyCode")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR5" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR5" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR5" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AR_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_FI_INITIAL_AR_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AR_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_FI_delete_RefTaxItem_OB5toAR5
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=จุดขาย fieldname=outletName
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=กลุ่มสินค้า fieldname=ref_materialName
            attribute caption=ปริมาณ fieldname=quantity
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=ยอดลดหนี้ fieldname=netamount_after_vat
        attributes data-from=ReferenceTaxInvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=price_reference data-to=price_reference data-type=java.lang.String isGroup=false
          attribute data-from=discount_reference data-to=discount_reference data-type=java.lang.String isGroup=false
          attribute data-from=tag_price data-to=tag_price data-type=java.lang.Double isGroup=false
          attribute data-from=tag_price_reference data-to=tag_price_reference data-type=java.lang.String isGroup=false
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-from=handling_quantity data-to=handling_quantity data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-from=reference_price_reference data-to=reference_price_reference data-type=java.lang.String isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=ref_orderkey data-to=material_detailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_before_vat data-to=adjust_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_vat data-to=adjust_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_after_vat data-to=adjust_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=$M.{"movementtypeCode"}
          attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$M.{"movementtypeName"}
          attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-from=batchnumberCode data-to=batchnumberCode data-type=java.lang.String isGroup=false
          attribute data-from=serialnumberCode data-to=serialnumberCode data-type=java.lang.String isGroup=false
  business-document name=AR6 type=AR6 version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.ar.ar.ArModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("phone")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_customerCode"}}.getString("taxid")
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
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR6" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_customerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attributes filter-field=cn_status filter-value=0 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=ยอดเพิ่มหนี้ fieldname=tax_netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InvoiceItem data-type=red.inf.ar.ar.ArInvoiceItemModel
          attribute data-from=txNo data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_032
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=discount_amount
        attribute hiddentype=hide name=extra_discount_value
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=arap_netamount_before_vat
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=arap_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=arap_netamount_after_vat
        attribute hiddentype=hide name=deposit_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=prepaid_amount
        attribute hiddentype=hide name=prepaid_remain_amount
        attribute hiddentype=hide name=deposit_remain_amount
        attribute hiddentype=hide name=cur_discount_amount
        attribute hiddentype=hide name=cur_arap_netamount_before_vat
        attribute hiddentype=hide name=cur_deposit_before_vat
        attribute hiddentype=hide name=cur_arap_vat
        attribute hiddentype=hide name=cur_deposit_vat
        attribute hiddentype=hide name=cur_arap_netamount_after_vat
        attribute hiddentype=hide name=cur_deposit_after_vat
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
  business-document name=AR7 type=AR7 version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_030
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_016
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR7" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR7" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR7" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR7" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR7" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR7" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AR_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_INITIAL_AR_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AR_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=billing_status filter-value=1 filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount "}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_extra_discount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
    init-attribute
      init-attribute-member businessdocument-from=VOR data-type=red.inf.ar.ar.ArModel documenttype-from=Ggwoverdueorder inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=refDocDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=paymenttype data-type=java.lang.String isGroup=false process-expression="after"
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="Y"
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression="THB"
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression= $F.{"BranchFacade","code="+($F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"))}==null?"":$F.{"BranchFacade","code="+($F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"))}.getProperty("businessplaceCode")
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-" + red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR_from_VOR
          predefine-mapping ⇒ GEN_FI_P_SumValue_AR
        init-attribute-display
          attribute caption=เลขที่Order fieldname=refDocNo
          attribute caption=เลขที่PO/SO fieldname=flow_refdocno
          attribute caption=ชื่อคู่ค้า fieldname=businesspartnerName
          attribute caption=ggwcustomerid fieldname=ggwcustomerid
          attribute caption=ดอกเบี้ยผิดนัด fieldname=interestrate_amount
          attribute caption=ยอดคงค้าง fieldname=outstanding
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=วันที่คำนวณ fieldname=txdate
            attribute caption=รหัส fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=มูลค่า fieldname=amount
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=txdate data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=quantity data-to=handling_quantity data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression="IC_001"
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=txdate data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=order_unitCode data-type=java.lang.String isGroup=false process-expression=$F.{"MaterialFacade",$ITEM.getString("materialCode")}==null?"":$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getString("baseunitcode")
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression="IC_001"
          attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
          attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-"+red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getString("businesspartnerCode")
  business-document name=AR7_DRAFT type=AR7_DRAFT version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ar.ar.ArModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.ar.ar.ArModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_030
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_016
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    init-attribute
      init-attribute-member businessdocument-from=SO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR7" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR7" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AR7" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR7" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR7" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR7" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AR_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AR_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_INITIAL_AR_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AR_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_SD_INIT_AR_BillingItem_BY_MaterialItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=billing_status filter-value=1 filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount "}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_extra_discount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
    init-attribute
      init-attribute-member businessdocument-from=VOR data-type=red.inf.ar.ar.ArModel documenttype-from=Ggwoverdueorder inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=refDocDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=paymenttype data-type=java.lang.String isGroup=false process-expression="after"
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="Y"
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression="THB"
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression= $F.{"BranchFacade","code="+($F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"))}==null?"":$F.{"BranchFacade","code="+($F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"))}.getProperty("businessplaceCode")
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-" + red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AR_from_VOR
          predefine-mapping ⇒ GEN_FI_P_SumValue_AR
        init-attribute-display
          attribute caption=เลขที่Order fieldname=refDocNo
          attribute caption=เลขที่PO/SO fieldname=flow_refdocno
          attribute caption=คู่ค้า fieldname=businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=businesspartnerName
          attribute caption=ggwcustomerid fieldname=ggwcustomerid
          attribute caption=มูลค่า fieldname=amount
          attribute caption=ดอกเบี้ยผิดนัด fieldname=interestrate_amount
          attribute caption=ยอดคงค้าง fieldname=outstanding
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=วันที่คำนวณ fieldname=txdate
            attribute caption=รหัส fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=มูลค่า fieldname=amount
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=txdate data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=quantity data-to=handling_quantity data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression="IC_001"
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ar.ar.ArReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=txdate data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=order_unitCode data-type=java.lang.String isGroup=false process-expression=$F.{"MaterialFacade",$ITEM.getString("materialCode")}==null?"":$F.{"MaterialFacade",$ITEM.getString("materialCode")}.getString("baseunitcode")
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression="IC_001"
          attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
          attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-"+red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR7" , $M.{"movementtypeCode"})
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getString("businesspartnerCode")
  business-document name=QAR type=QAR version=1
    validation enable=true end-date=unbound start-date=09/03/2015 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.ar.ar.ArModel
        attributes class-name=red.inf.ar.ar.ArMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ar.ar.ArReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ar.ar.ArPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ar.ar.ArDepositItemModel name=DepositItem
        attributes class-name=red.inf.ar.ar.ArInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ar.ar.ArBillingItemModel name=BillingItem
        attributes class-name=red.inf.ar.ar.ArPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ar.ar.ArWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ar.ar.ArCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ar.ar.ArReturnPaymentItemModel name=ReturnPaymentItem
        attributes class-name=red.inf.ar.ar.ArReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ar.ar.ArDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.ar.ar.ArSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ar.ar.ArSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ar.ar.ArProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ar.ar.ArCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.ar.ar.ArGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ar.ar.ArAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.ar.ar.ArModel
        attribute data-to=user_define_status data-type=java.lang.String isGroup=false process-expression="n"
        attribute data-to=tracking_status data-type=java.lang.String isGroup=false process-expression="create"
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QAR-01"
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QAR-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ QAR_P_001_InitialAR
    init-attribute
      init-attribute-member businessdocument-from=QSO data-type=red.inf.ar.ar.ArModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QAR-01"
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QAR-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businessplaceCode data-type=java.lang.String isGroup=false process-expression=$F.{"BranchFacade","code="+$M.{"branchCode"}}==null?"":$F.{"BranchFacade","code="+$M.{"branchCode"}}.getProperty("businessplaceCode")
        predefine-mappings
          predefine-mapping ⇒ QAR_P_002_InitialTolerance
          predefine-mapping ⇒ QAR_P_003_InitialARCalMatItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=billing_status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ar.ar.ArMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_extra_discount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`API_MatchOrder_LOAD_AR1_UNDO`, `BTNC_01_01_02_Create_AR4_From_OB`, `BTNC_01_01_02_Create_AR_Sell_In_From_OB`, `BTNC_01_02_01_Create_AR_Sell_Out_From_OB`, `BTNC_01_02_02_Create_AR3_From_OB`, `Create_AR1_From_SO15_API`, `Create_AR1_From_SO_API`, `F_31_02_03_Update_AR5_invoiceItem_from_RV`, `F_31_02_03_Update_AR5_invoiceItem_from_RV_UNDO`, `F_32_01_00_Load_AR`, `F_32_01_01_Update_AR1`, `F_32_01_01_Update_AR1_UNDO`, `F_32_01_02_Average_InvoiceItem`, `F_32_01_03_Update_AR5_from_RV`, `F_32_01_03_Update_AR5_from_RV_UNDO`, `F_32_01_04_Average_AR7`, `F_32_01_05_Update_AR1_from_STM`, `F_32_01_05_Update_AR1_from_STM_Undo`, `F_32_01_06_Update_AR_payamount_from_STM`, `F_32_01_06_Update_AR_payamount_from_STM_Undo`, `F_32_01_07_Update_AR_InvoiceItem_from_STM`, `F_32_01_07_Update_AR_InvoiceItem_from_STM_Undo`, `F_32_01_08_Update_AR_Reference_to_Material`, `F_32_01_09_Create_AR7_From_PDE`, `F_32_01_10_FindAR1_Prepaid_forSOGoldReceive`, `F_32_01_10_FindSTX_deposit_forSOGoldReceive`, `F_32_01_11_SumValue_AR`, `F_32_01_12_DelPayment_Deposit`, `F_32_02_06_set_AR_InvoiceItem`, `F_32_02_15_Create_AR4_By_OB_List`, `F_32_02_15_Create_AR5_By_OB5_List`, `F_32_02_15_Create_AR_By_OB_List`, `F_32_02_16_Create_AR5_By_OB5_List`, `F_36_05_01_Update_PrepaidItem`, `F_36_08_01_Create_NewAR4_From_STM`, `F_36_08_02_Create_NewAR5_Trade_From_STM`, `F_58_06_01_AssignProfitcenterkeyValueAR`, `F_58_06_02_AssignDistributeprofitcenterAR`, `GEN_API_OB_LOAD_AR3`, `GEN_FI_AFTER_CREATE_CalRefItem`, `GEN_FI_AR3_UPDATE_AR1`, `GEN_FI_AR3_UPDATE_AR1_UNDO`, `GEN_FI_AR_AfterCreate`, `GEN_FI_AR_AfterCreate_notGroup`, `GEN_FI_AR_AfterCreate_notGroup_autoAR`, `GEN_FI_AR_AfterEdit_notGroup`, `GEN_FI_AR_Initial_ReferenceItem`, `GEN_FI_AR_Update_AfterCreate`, `GEN_FI_AR_Update_Status_autoRV`, `GEN_FI_AR_getRemark_toReferenceItem_bymatdetailorderno`, `GEN_FI_CREATE_AR_BY_STX`, `GEN_FI_INITIAL_AR_CalMatItem`, `GEN_FI_PV_UPDATE_AR1`, `GEN_FI_PV_UPDATE_AR1_UNDO`, `GEN_FI_P_AR_03_detailordernoMaterial_to_Reference`, `GEN_FI_P_Ar_Update_AfterCreate`, `GEN_FI_P_Average_AR`, `GEN_FI_P_Average_AR_deposit`, `GEN_FI_P_CreateAR7_ARU_FromRV`, `GEN_FI_P_CreateAR7_LOAN_FromPV`, `GEN_FI_P_Create_AR7_BY_PV`, `GEN_FI_P_FIFO_Clearing_to_invoiceAR`, `GEN_FI_P_FIFO_Clearing_to_invoiceAR_UNDO`, `GEN_FI_P_PV_Update_ARNetting_staus2`, `GEN_FI_P_PV_Update_ARNetting_staus2_undo`, `GEN_FI_P_SET_INVOICE_RV_FROM_AP`, `GEN_FI_P_STX_SET_INVOICEITEM_AR4AR5`, `GEN_FI_P_STX_Update_RefAR_AR4AR5`, `GEN_FI_P_STX_Update_RefAR_AR4AR5_UNDO`, `GEN_FI_P_STX_Update_RefAR_AR4AR5_matSubGroup`, `GEN_FI_P_SumValue_AR`, `GEN_FI_P_UPDATE_AR_From_RV_CAR_UNDO`, `GEN_FI_P_Update_AR7_forSUCCESS`, `GEN_FI_P_Update_AR_From_Clearing`, `GEN_FI_P_Update_AR_From_Clearing_UNDO`, `GEN_FI_P_Update_AR_From_PV`, `GEN_FI_P_Update_AR_From_PV_UNDO`, `GEN_FI_P_Update_AR_From_RV`, `GEN_FI_P_Update_AR_From_RV_UNDO`, `GEN_FI_P_Update_AR_From_RV_notSAME`, `GEN_FI_P_Update_AR_From_RV_notSAME_undo`, `GEN_FI_P_Update_AdjustVat_AR`, `GEN_FI_P_Update_AdjustVat_AR7_APU`, `GEN_FI_RV_BeforeConfirm_update_AR5`, `GEN_FI_RV_BeforeConfirm_update_AR5_undo`, `GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV`, `GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV_UNDO`, `GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV`, `GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV_UNDO`, `GEN_FI_delete_RefTaxItem_OB5toAR5`, `GEN_GGW_NETTING_015_CREATE_AR7_INTEREST`, `GEN_PC_P_AR_01_Reference_to_Material`, `GEN_PC_P_AR_01_Reference_to_Material_groupBarcode`, `GEN_PC_P_AR_01_Reference_to_Material_notGroup`, `GEN_PC_P_AR_02_INIT_TOLERANCE`, `GEN_SD_INITIAL_AR`, `GEN_SD_INITIAL_AR_from_VOR`, `GEN_SD_INIT_AR_BillingItem_BY_MaterialItem`, `GEN_SD_P_autoAR5_by_OB5`, `GEN_SD_P_autoAR_by_OB`, `GoldTrade_Create_AR1_From_SO_API`, `GoldTrade_Create_AR7_From_SO_API`, `MatchOrder_Create_AR1_From_SO_API`, `QAR_P_001_InitialAR`, `QAR_P_002_InitialTolerance`, `QAR_P_003_InitialARCalMatItem`, `QRV_P_005_UpdateAR`, `QRV_P_007_RevertAR`, `update_sum_header_ar_api`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

