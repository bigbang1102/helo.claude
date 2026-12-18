# Ap — ap / ใบเพิ่มหนี้จากการซื้อ (AP6)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ApFacade |
| โมดูล | AC |
| ตารางหลัก | `apap` (UAT ~41 แถว) |
| รุ่นย่อย (businessdocumentextend) | AP,AP1,AP2,AP3,AP4,AP5,AP6,AP7,AP7_DRAFT,APD,APS,Ap,QAP |
| ใช้ใน BP | AP7_DRAFT, GEN_FI_001_AP, GEN_FI_001_AP1, GEN_FI_001_AP2, GEN_FI_001_AP3, GEN_FI_001_AP4, GEN_FI_001_AP5, GEN_FI_001_AP6, GEN_FI_001_AP7, GEN_FI_002_PV, QUICK_PC_003_AP, Test_GL, Test_GL_AP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `apap` (UAT ~41 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | YES |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| paymenttype | String | varchar(50) | NO |  |  | ประเภทการชำระเงิน / paymenttype | select |  | opt: paymenttype |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(250) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| postgltype | String | varchar(250) | NO |  |  | ลงบัญชีมือ / postgltype | select |  | opt: postgltype |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | labelNumber2pR |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  | MUL | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล (ระบุ) / extra_discount_value | text |  |  |
| purchase_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสด (ระบุ) / purchase_discount_value | text |  |  |
| post_remark | String | text | NO |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL |  |  |
| negative_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดหนี้การค้า / negative_adjust | textNumber2p |  |  |
| negative_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดหนี้อัตราแลกเปลี่ยน / negative_adjust_from_exchangerate | textNumber2p |  |  |
| negative_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงลดหนี้อื่นๆ / negative_adjust_from_other | textNumber2p |  |  |
| positive_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มหนี้การค้า / positive_adjust | textNumber2p |  |  |
| positive_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มหนี้อัตราแลกเปลี่ยน / positive_adjust_from_exchangerate | textNumber2p |  |  |
| positive_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงเพิ่มหนี้อื่นๆ / positive_adjust_from_other | textNumber2p |  |  |
| adjust_manual_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่ม/ลดหนี้ตามรายการ / adjust_manual_amount | textNumber2p |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | textNumber2p |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงภาษีมูลค่าเพิ่ม / adjust_vat | textNumber2p |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | textNumber2p |  |  |
| manual_adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงภาษี / manual_adjust_vat | textNumber2p |  |  |
| manual_adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษี / manual_adjust_after_vat | textNumber2p |  |  |
| manual_adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษี / manual_adjust_before_vat | textNumber2p |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / Male,1\|Female,2 | text |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / arap_netamount_after_vat | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีชำระก่อนหน้า / deposit_after_vat | textNumber2p |  |  |
| prepaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินทดรองชำระก่อนหน้าครั้งนี้ / prepaid_amount | textNumber2p |  |  |
| outstanding | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / outstanding | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีชำระก่อนหน้า / deposit_before_vat | textNumber2p |  |  |
| deposit_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้างsettlementเงินมัดจำ / deposit_remain_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มชำระก่อนหน้า / deposit_vat | textNumber2p |  |  |
| prepaid_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินทดรองชำระก่อนหน้าทั้งหมด / prepaid_remain_amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| purchase_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด / purchase_discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / arap_netamount_before_vat | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| arap_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / arap_vat | textNumber2p |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงินหลัก / cur_amount | textNumber2p |  |  |
| cur_deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีชำระก่อนหน้าตามสกุลเงินหลัก / cur_deposit_before_vat | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิตามสกุลเงินหลัก / cur_netamount_before_vat | textNumber2p |  |  |
| cur_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามสกุลเงินหลัก / cur_discount_amount | textNumber2p |  |  |
| cur_deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มชำระก่อนหน้าตามสกุลเงินหลัก / cur_deposit_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิตามสกุลเงินหลัก / cur_vat_amount | textNumber2p |  |  |
| cur_arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มตามสกุลเงินหลัก / cur_arap_netamount_before_vat | textNumber2p |  |  |
| cur_deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีชำระก่อนหน้าตามสกุลเงินหลัก / cur_deposit_after_vat | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิตามสกุลเงินหลัก / cur_netamount_after_vat | textNumber2p | Y |  |
| cur_arap_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มตามสกุลเงินหลัก / cur_arap_vat | textNumber2p |  |  |
| cur_arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มตามสกุลเงินหลัก / cur_arap_netamount_after_vat | textNumber2p |  |  |
| set_invoice | String | varchar(64) | NO | N |  | จัดใบกำกับภาษีหรือไม่ / set_invoice | select |  | opt: set_invoice |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| after_adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มหลังปรับปรุง / after_adjust_before_vat | textNumber2p |  |  |
| after_adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินภาษีมูลค่าเพิ่มหลังปรับปรุง / after_adjust_vat | textNumber2p |  |  |
| after_adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มหลังปรับปรุง / after_adjust_after_vat | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / remain_amount | textNumber2p |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทคู่ค้า / businesspartner_type | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  | opt: is_vat |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  | MUL | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  | MUL | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(50) | NO |  | MUL | รหัสพนักงานผู้ขอเบิก / request_personCode | labelTextL |  |  |
| request_personName | String | varchar(64) | NO |  | MUL | ชื่อพนักงานผู้ขอเบิก / request_personName | labelTextL |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  | MUL | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| internalorderID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| internalorderCode | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| internalorderName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| payee_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payee_businesspartnerCode | String | varchar(50) | NO |  | MUL | รหัสชื่อผู้รับชำระเงิน / payee_businesspartnerCode | labelTextL |  |  |
| payee_businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อชื่อผู้รับชำระเงิน / payee_businesspartnerName | labelTextL |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  | MUL | ชื่อคู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  | MUL | รหัสหน่วยงานที่ขอเบิก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  | MUL | ชื่อหน่วยงานที่ขอเบิก / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COLLECTION_TYPE` varchar(64), `COST_ASSIGNMENT` varchar(64), `INTERNALORDER` varchar(64), `AP_NETAMOUNT_BEFORE_VAT` decimal(21,5), `AP_VAT` decimal(21,5), `AP_NETAMOUNT_AFTER_VAT` decimal(21,5), `PURCHASEGROUPID` decimal(10,0), `PURCHASEGROUPCODE` varchar(50), `PURCHASEGROUPNAME` varchar(64), `PRESENT_TOID` decimal(10,0), `PRESENT_TOCODE` varchar(50), `PRESENT_TONAME` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `MATERIAL_CATEGORYID` decimal(10,0), `MATERIAL_CATEGORYCODE` varchar(50), `MATERIAL_CATEGORYNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `POSITIVE_ADJUST_VAT` decimal(21,5), `NEGATIVE_ADJUST_VAT` decimal(21,5), `PAYEEID` decimal(10,0), `REQUEST_BYID` decimal(10,0), `MATERIAL_INPUT_TYPE` decimal(10,0), `VENDORNAME` varchar(250), `HAVE_TAXINVOICE` decimal(10,0), `VENDORID` decimal(10,0), `PAYEENAME` varchar(250), `VAT_VALUE` varchar(250), `VENDORCODE` varchar(250), `PAYEECODE` varchar(250), `IS_PAYMENT` decimal(10,0), `REQUEST_BYCODE` varchar(250), `PURCHASE_TYPE` decimal(10,0), `COLLECTION_REMARK` varchar(250), `REQUEST_BYNAME` varchar(250), `DUE_DATE` date, `CREDITTERM` decimal(10,0), `DEPOSITTYPE` varchar(250)

index: UNIQUE PRIMARY(id
) · ap_branchcode_idx(BRANCHCODE
) · ap_createbycode_idx(CREATEBYCODE
) · ap_departmentcode_idx(DEPARTMENTCODE
) · ap_departmentname_idx(DEPARTMENTNAME
) · ap_flow_refdocno_idx(FLOW_REFDOCNO
) · ap_index_branchname(BRANCHNAME
) · ap_index_createbyname(CREATEBYNAME
) · ap_index_duedate(DUEDATE
) · ap_index_partner(BUSINESSPARTNERNAME
) · ap_index_status(STATUS
) · ap_index_txdate(TXDATE
) · ap_index_txtype(TXTYPE
) · ap_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · ap_internal_refdocno(INTERNAL_REFDOCNO
) · ap_movementtypecode_idx(MOVEMENTTYPECODE
) · ap_movementtypename_idx(MOVEMENTTYPENAME
) · ap_payee_businesspartnercode_idx(PAYEE_BUSINESSPARTNERCODE
) · ap_payee_businesspartnername_idx(PAYEE_BUSINESSPARTNERNAME
) · ap_request_personcode_idx(REQUEST_PERSONCODE
) · ap_request_personname_idx(REQUEST_PERSONNAME
) · ap_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · UNIQUE apap_UIL(TXNO
)

### MaterialItem — `apapmaterialitem` (UAT ~55 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| vat_rate | Double | decimal(10,0) | NO | 0 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| settlement_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน settlement / settlement_quantity | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  | MUL | สถานะการ settlement / settlement_status | labelText |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปรับปรุงหนี้ / adjust_amount | eba_labelNumber2pR |  |  |
| netamount_before_adjust | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนปรับปรุงหนี้ / netamount_before_adjust | eba_labelNumber2pR |  |  |
| adjust_manual_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่ม/ลดหนี้ตามรายการ / adjust_manual_amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| reference_detailorderno | String | varchar(64) | NO |  |  | ลำดับอ้างอิงในข้อมูลอ้างอิง / material_detailorderno | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | textNumber2p |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงภาษีมูลค่าเพิ่ม / adjust_vat | textNumber2p |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | textNumber2p |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| vat_base_per_unit | Double | decimal(21,5) | NO |  |  | มูลค่าคำนวณภาษีต่อหน่วย / vat_base_per_unit | eba_labelNumber2pR |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  | opt: is_vat |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| po_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน PO / po_cost_amount | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| tolerance_value_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้ยอดจ่ายชำระต่ำกว่าได้ / tolerance_value_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_value_loss_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้จ่ายชำระต่ำกว่าได้ / tolerance_value_loss_amount | eba_labelNumber2pR |  |  |
| tolerance_value_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้ยอดจ่ายชำระสูงกว่าได้ / tolerance_value_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_value_gain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้จ่ายชำระสูงกว่าได้ / tolerance_value_gain_amount | eba_labelNumber2pR |  |  |
| check_tolerance | String | varchar(64) | NO |  |  | ตรวสอบ tolerance / check_tolerance | select |  | opt: check_tolerance |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีชำระก่อนหน้า / deposit_before_vat | textNumber2p |  |  |
| deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มชำระก่อนหน้า / deposit_vat | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีชำระก่อนหน้า / deposit_after_vat | textNumber2p |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `TOLERANCE_QUANTITY_LOSS_PERCENT` decimal(21,5), `TOLERANCE_QUANTITY_LOSS_UNIT` decimal(21,5), `TOLERANCE_QUANTITY_GAIN_PERCENT` decimal(21,5), `TOLERANCE_QUANTITY_GAIN_UNIT` decimal(21,5), `PARENT_DATE` date, `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(64), `DEPARTMENTNAME` varchar(64), `MATERIAL_CATEGORYID` decimal(10,0), `MATERIAL_CATEGORYNAME` varchar(64), `MATERIAL_CATEGORYCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `AMOUNT_BEFORE_EXTRA_DISCOUNT` decimal(21,5), `NOVAT_BASE` decimal(21,5)

index: AP_MATERIAL(MATERIALID
) · AP_UIL(APID
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
) · apapmaterialitem_apid_idx(APID
) · apapmaterialitem_status_settlement_status_idx(SETTLEMENT_STATUS
) · apmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · apmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · apmaterialitem_materialcode_idx(MATERIALCODE
) · apreferenceitem_detailorderno_idx(DETAILORDERNO
)

### ReferenceTaxInvoiceItem — `apapreferencetaxinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| cn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินลด/เพิ่มหนี้สะสม / cn_amount | eba_labelNumber2pR |  |  |
| cn_used_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินลด/เพิ่มหนี้ครั้งนี้ / cn_used_amount | eba_labelNumber2pR |  |  |
| cn_used_status | String | varchar(64) | NO |  |  | สถานะการลด/เพิ่มหนี้ / cn_used_status | labelText |  |  |
| cn_balance | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ลด/เพิ่มหนี้ได้ / cn_balance | eba_labelNumber2pR |  |  |
| cn_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณลด/เพิ่มหนี้ครั้งนี้ / cn_qty | eba_labelNumber2pR |  |  |
| cn_qty_status | Integer | decimal(10,0) | NO | 0 |  | สถานะปริมาณการลด/เพิ่มหนี้ / cn_qty_status | eba_labelNumberR |  |  |
| doc_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าตามเอกสาร / doc_qty | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO |  |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `TAXINVOICE_TXDATEID` decimal(10,0), `TAXINVOICE_TXDATECODE` varchar(64), `TAXINVOICE_TXDATENAME` varchar(64), `USED_AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
) · apreferencetaxinvoiceitem_detailorderno_idx(DETAILORDERNO
) · apreferencetaxinvoiceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · apreferencetaxinvoiceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · apreferencetaxinvoiceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### PrepaidItem — `apapprepaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / remain_amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
) · apprepaiditem_detailorderno_idx(DETAILORDERNO
) · apprepaiditem_flow_refdocno_idx(FLOW_REFDOCNO
) · apprepaiditem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · apprepaiditem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### DepositItem — `apapdeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO | 0 |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / remain_amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `TAXINVOICE_TXDATEID` decimal(10,0), `TAXINVOICE_TXDATENAME` varchar(64), `TAXINVOICE_TXDATECODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `MOVEMENTTYPENAME` varchar(250), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(250)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### InvoiceItem — `apapinvoiceitem` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| business_name | String | text | NO |  |  | ชื่อคู่ค้า / business_name | textarea |  |  |
| taxinvoice_vendor_vatbranch | String | varchar(64) | NO |  |  | สาขาคู่ค้า / taxinvoice_vendor_vatbranch | labelText |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxid | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะการชำระเงิน / pay_status | labelText |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | คู่ค้า / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_vatbranchCode | String | varchar(64) | NO |  |  | สาขาผู้ซือตามใบกำกับภาษี / customer_vatbranch | labelText |  |  |
| customer_vatbranchName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสหน่วยงานที่ขอเบิก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อหน่วยงานที่ขอเบิก / departmentName | labelTextL |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `CUSTOMER_VATBRANCH` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `MOVEMENTTYPENAME` varchar(250), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(250)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
) · apinvoiceitem_detailorderno_idx(DETAILORDERNO
) · apinvoiceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · apinvoiceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · apinvoiceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### PaymentItem — `apappaymentitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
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
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `CHEQUE_LOTNO` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `MOVEMENTTYPENAME` varchar(250), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(250)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### CreditNoteItem — `apapcreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText | Y |  |
| creditnote_txdate | Date | date | NO |  |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `CUSTOMER_VATBRANCHID` decimal(10,0), `CUSTOMERCODE` varchar(250), `PROHIBIT_VAT` decimal(21,5), `FLOW_REFDETAILORDERNO` decimal(10,0), `CUSTOMER_VATBRANCHCODE` varchar(250), `CUSTOMERID` decimal(10,0), `VAT_YEAR` decimal(10,0), `PAY_AMOUNT` decimal(21,5), `VAT_MONTH` decimal(10,0), `STATUS` varchar(250), `PAY_STATUS` varchar(250), `UNCLAIM_VAT` decimal(21,5), `CUSTOMERNAME` varchar(250), `CUSTOMER_VATBRANCHNAME` varchar(250), `CLAIM_VAT` decimal(21,5), `MOVEMENTTYPENAME` varchar(250), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(250)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### WitholdingTaxItem — `apapwitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | YES |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | labelText |  |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จะคำนวณภาษี / pay_amount_before_vat | eba_labelNumber2pR |  |  |
| witholdingtax_rate | String | varchar(64) | NO |  |  | อัตราภาษีที่หัก / witholdingtax_rate | labelText |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| witholdingtax_condition | String | varchar(64) | NO |  |  | เงื่อนไขการหัก / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| witholdingtax_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่น / witholdingtax_year | eba_labelNumberR |  |  |
| witholdingtax_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่น / witholdingtax_month | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_vendorCode | String | varchar(64) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก / witholdingtax_vendor | labelText |  |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxtypeCode | String | varchar(64) | NO |  |  | หมวดภาษีหักณ ที่จ่าย / taxtype | labelText |  |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ประเภทเงินได้ทีจ่าย / witholdingtax | labelText |  |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPENAME` varchar(250), `MOVEMENTTYPECODE` varchar(250)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### ManageInvoiceItem — `apapmanageinvoiceitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| invoice_orderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง ใบกำกับภาษี / invoice_orderno | eba_labelNumberR |  |  |
| material_orderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง ข้อมูลรายการ / material_orderno | eba_labelNumberR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### AttachItem — `apapattachitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `ATTACH_DATE` date, `ATTACH_FILE` varchar(250)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### ReferenceItem — `apapreferenceitem` (UAT ~51 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| amount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังส่วนลด / amount_before_extra_discount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปรับปรุงหนี้ / adjust_amount | eba_labelNumber2pR |  |  |
| netamount_before_adjust | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนปรับปรุงหนี้ / netamount_before_adjust | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | textNumber2p |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงภาษีมูลค่าเพิ่ม / adjust_vat | textNumber2p |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | textNumber2p |  |  |
| adjust_manual_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่ม/ลดหนี้ตามรายการ / adjust_manual_amount | textNumber2p |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| po_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน PO / po_cost_amount | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| material_property_value | String | varchar(64) | NO |  |  | ค่าคุณสมบัติสินค้า / material_property_value | labelText |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| parent_date | Date | date | NO |  |  | วันที่ต้นทาง / parent_date | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| material_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับอ้างอิงในข้อมูลรายการ / material_detailorderno | eba_labelNumberR |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสหน่วยงานที่ขอเบิก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อหน่วยงานที่ขอเบิก / departmentName | labelTextL |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| purchasegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasegroupCode | String | varchar(64) | NO |  |  | หน่วยจัดซื้อ / purchasegroup | labelText |  |  |
| purchasegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| purchasepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasepersonCode | String | varchar(64) | NO |  |  | ผู้จัดซื้อ / purchaseperson | labelText |  |  |
| purchasepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | คู่ค้า / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(64) | NO |  |  | กลุ่มคู่ค้า / vendorgroup | labelText |  |  |
| vendorgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `PROPERTYNAME` varchar(64), `PROPERTYID` decimal(10,0), `PROPERTYCODE` varchar(64), `PROPERTY_VALUE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `NOVAT_BASE` decimal(21,5)

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
) · apreferenceitem_apid_materialdetailorderno_idx(APID
,MATERIAL_DETAILORDERNO
) · apreferenceitem_detailorderno_idx(DETAILORDERNO
) · apreferenceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · apreferenceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · apreferenceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · apreferenceitem_ui(FLOW_REFDOCNO
,FLOW_REFDETAILORDERNO
)

### DistributecostcenterItem — `apapdistributecostcenteritem` (UAT ~34 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| cost_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Cost Ratio / cost_ratio | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(64) | NO |  |  | costcenterhierarchy1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `COSTCENTERHIERARCHY12NAME` varchar(64), `COSTCENTERHIERARCHY9CODE` varchar(64), `COSTCENTERHIERARCHY9NAME` varchar(64), `COSTCENTERHIERARCHY3ID` decimal(10,0), `COSTCENTERHIERARCHY15CODE` varchar(64), `COSTCENTERHIERARCHY5ID` decimal(10,0), `COSTCENTERHIERARCHY7ID` decimal(10,0), `COSTCENTERHIERARCHY2ID` decimal(10,0), `COSTCENTERHIERARCHY7CODE` varchar(64), `COSTCENTERHIERARCHY4ID` decimal(10,0), `COSTCENTERHIERARCHY10CODE` varchar(64), `COSTCENTERHIERARCHY3CODE` varchar(64), `COSTCENTERHIERARCHY14ID` decimal(10,0), `COSTCENTERHIERARCHY15NAME` varchar(64), `COSTCENTERHIERARCHY8NAME` varchar(64), `COSTCENTERHIERARCHY15ID` decimal(10,0), `COSTCENTERHIERARCHY6NAME` varchar(64), `COSTCENTERHIERARCHY8CODE` varchar(64), `COSTCENTERHIERARCHY11NAME` varchar(64), `COSTCENTERHIERARCHY11ID` decimal(10,0), `COSTCENTERHIERARCHY13NAME` varchar(64), `COSTCENTERHIERARCHY13ID` decimal(10,0), `COSTCENTERHIERARCHY6CODE` varchar(64), `COSTCENTERHIERARCHY7NAME` varchar(64), `COSTCENTERHIERARCHY4CODE` varchar(64), `COSTCENTERHIERARCHY5CODE` varchar(64), `COSTCENTERHIERARCHY12CODE` varchar(64), `COSTCENTERHIERARCHY14NAME` varchar(64), `COSTCENTERHIERARCHY12ID` decimal(10,0), `COSTCENTERHIERARCHY2NAME` varchar(64), `COSTCENTERHIERARCHY5NAME` varchar(64), `COSTCENTERHIERARCHY2CODE` varchar(64), `COSTCENTERHIERARCHY6ID` decimal(10,0), `COSTCENTERHIERARCHY10NAME` varchar(64), `COSTCENTERHIERARCHY9ID` decimal(10,0), `COSTCENTERHIERARCHY3NAME` varchar(64), `COSTCENTERHIERARCHY4NAME` varchar(64), `COSTCENTERHIERARCHY10ID` decimal(10,0), `COSTCENTERHIERARCHY13CODE` varchar(64), `COSTCENTERHIERARCHY11CODE` varchar(64), `COSTCENTERHIERARCHY14CODE` varchar(64), `COSTCENTERHIERARCHY8ID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### GLAccountItem — `apapglaccountitem` (UAT ~200 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
) · gltxglaccountitem_gltxid_idx(APID
)

### SubLedgerItem — `apapsubledgeritem` (UAT ~28 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | varchar(64) | NO |  |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | varchar(64) | NO |  |  | Cr / cramount | eba_labelNumber2pR |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `REFDETAILORDERNO` decimal(10,0), `KEYNAME` varchar(64), `KEYVALUE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### SpecialLedgerItem — `apapspecialledgeritem` (UAT ~14 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(64) | NO |  |  | DR / dr | labelText |  |  |
| cr | String | varchar(64) | NO |  |  | CR / cr | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| specialledgerview | String | varchar(64) | NO |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(50) | NO |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `DRAMOUNT` varchar(250), `CRAMOUNT` varchar(250)

index: UNIQUE GLTX_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### ProfitCenterGLItem — `apapprofitcenterglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(50) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(50) | NO |  |  | ProfitCenter ระดับสุดท้าย / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(50) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `REFDETAILORDERNO` decimal(10,0), `PROFITCENTERHIERARCHY11ID` decimal(10,0), `PROFITCENTERHIERARCHY11CODE` varchar(50), `PROFITCENTERHIERARCHY11NAME` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `PROFITCENTERHIERARCHY13ID` decimal(10,0), `PROFITCENTERHIERARCHY13CODE` varchar(50), `PROFITCENTERHIERARCHY13NAME` varchar(64), `PROFITCENTERHIERARCHY14ID` decimal(10,0), `PROFITCENTERHIERARCHY14CODE` varchar(50), `PROFITCENTERHIERARCHY14NAME` varchar(64), `PROFITCENTERHIERARCHY12ID` decimal(10,0), `PROFITCENTERHIERARCHY12CODE` varchar(50), `PROFITCENTERHIERARCHY12NAME` varchar(64), `PROFITCENTERHIERARCHY9ID` decimal(10,0), `PROFITCENTERHIERARCHY9CODE` varchar(50), `PROFITCENTERHIERARCHY9NAME` varchar(64), `DOCUMENT_CATEGORYID` decimal(10,0), `DOCUMENT_CATEGORYCODE` varchar(50), `DOCUMENT_CATEGORYNAME` varchar(64), `PROFITCENTERHIERARCHY6ID` decimal(10,0), `PROFITCENTERHIERARCHY6CODE` varchar(50), `PROFITCENTERHIERARCHY6NAME` varchar(64), `PROFICENTERVIEWID` decimal(10,0), `PROFICENTERVIEWCODE` varchar(50), `PROFICENTERVIEWNAME` varchar(64), `PROFITCENTERHIERARCHY4ID` decimal(10,0), `PROFITCENTERHIERARCHY4CODE` varchar(50), `PROFITCENTERHIERARCHY4NAME` varchar(64), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(50), `MOVEMENTTYPENAME` varchar(64), `PROFITCENTERHIERARCHY2ID` decimal(10,0), `PROFITCENTERHIERARCHY2CODE` varchar(50), `PROFITCENTERHIERARCHY2NAME` varchar(64), `PROFITCENTERHIERARCHY3ID` decimal(10,0), `PROFITCENTERHIERARCHY3CODE` varchar(50), `PROFITCENTERHIERARCHY3NAME` varchar(64), `MATERIALGROUPID` decimal(10,0), `MATERIALGROUPCODE` varchar(50), `MATERIALGROUPNAME` varchar(64), `PROFITCENTERHIERARCHY15ID` decimal(10,0), `PROFITCENTERHIERARCHY15CODE` varchar(50), `PROFITCENTERHIERARCHY15NAME` varchar(64), `PROFITCENTERHIERARCHY10ID` decimal(10,0), `PROFITCENTERHIERARCHY10CODE` varchar(50), `PROFITCENTERHIERARCHY10NAME` varchar(64), `PROFITCENTERHIERARCHY5ID` decimal(10,0), `PROFITCENTERHIERARCHY5CODE` varchar(50), `PROFITCENTERHIERARCHY5NAME` varchar(64), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(64), `MATERIALNAME` varchar(64), `PROFITCENTERHIERARCHY8ID` decimal(10,0), `PROFITCENTERHIERARCHY8CODE` varchar(50), `PROFITCENTERHIERARCHY8NAME` varchar(64), `PROFITCENTERHIERARCHY7ID` decimal(10,0), `PROFITCENTERHIERARCHY7CODE` varchar(50), `PROFITCENTERHIERARCHY7NAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

### CostCenterGLItem — `apapcostcenterglitem` (UAT ~28 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(50) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(50) | NO |  |  | costcenterhierarchy1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(50) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `REFDETAILORDERNO` decimal(10,0), `COST_RATIO` decimal(21,5), `COSTCENTERHIERARCHY7ID` decimal(10,0), `COSTCENTERHIERARCHY7CODE` varchar(50), `COSTCENTERHIERARCHY7NAME` varchar(64), `COSTCENTERHIERARCHY14ID` decimal(10,0), `COSTCENTERHIERARCHY14CODE` varchar(50), `COSTCENTERHIERARCHY14NAME` varchar(64), `COSTCENTERHIERARCHY13ID` decimal(10,0), `COSTCENTERHIERARCHY13CODE` varchar(50), `COSTCENTERHIERARCHY13NAME` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `COSTCENTERHIERARCHY15ID` decimal(10,0), `COSTCENTERHIERARCHY15CODE` varchar(50), `COSTCENTERHIERARCHY15NAME` varchar(64), `COSTCENTERHIERARCHY10ID` decimal(10,0), `COSTCENTERHIERARCHY10CODE` varchar(50), `COSTCENTERHIERARCHY10NAME` varchar(64), `COSTCENTERHIERARCHY11ID` decimal(10,0), `COSTCENTERHIERARCHY11CODE` varchar(50), `COSTCENTERHIERARCHY11NAME` varchar(64), `DOCUMENT_CATEGORYID` decimal(10,0), `DOCUMENT_CATEGORYCODE` varchar(50), `DOCUMENT_CATEGORYNAME` varchar(64), `COSTCENTERHIERARCHY3ID` decimal(10,0), `COSTCENTERHIERARCHY3CODE` varchar(50), `COSTCENTERHIERARCHY3NAME` varchar(64), `COSTCENTERHIERARCHY6ID` decimal(10,0), `COSTCENTERHIERARCHY6CODE` varchar(50), `COSTCENTERHIERARCHY6NAME` varchar(64), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(50), `MOVEMENTTYPENAME` varchar(64), `COSTCENTERHIERARCHY2ID` decimal(10,0), `COSTCENTERHIERARCHY2CODE` varchar(50), `COSTCENTERHIERARCHY2NAME` varchar(64), `COSTCENTERHIERARCHY9ID` decimal(10,0), `COSTCENTERHIERARCHY9CODE` varchar(50), `COSTCENTERHIERARCHY9NAME` varchar(64), `COSTCENTERHIERARCHY5ID` decimal(10,0), `COSTCENTERHIERARCHY5CODE` varchar(50), `COSTCENTERHIERARCHY5NAME` varchar(64), `MATERIALGROUPID` decimal(10,0), `MATERIALGROUPCODE` varchar(50), `MATERIALGROUPNAME` varchar(64), `COSTCENTERHIERARCHY4ID` decimal(10,0), `COSTCENTERHIERARCHY4CODE` varchar(50), `COSTCENTERHIERARCHY4NAME` varchar(64), `COSTCENTERHIERARCHY8ID` decimal(10,0), `COSTCENTERHIERARCHY8CODE` varchar(50), `COSTCENTERHIERARCHY8NAME` varchar(64), `COSTCENTERHIERARCHY12ID` decimal(10,0), `COSTCENTERHIERARCHY12CODE` varchar(50), `COSTCENTERHIERARCHY12NAME` varchar(64), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(64), `MATERIALNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Apcur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Apcur_discount_amount(){_setValue_From_Field('cur_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Apcur_deposit_before_vat(){_setValue_From_Field('cur_deposit_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Aparap_netamount_after_vat(){_setValue_From_Field('arap_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Apvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')));}

/*calculate*/function Approhibit_vat(){_setValue_From_Field('prohibit_vat', _get_Summation_Field('prohibit_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Apdeposit_remain_amount(){_setValue_From_Field('deposit_remain_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')));}

/*calculate*/function Apcur_deposit_after_vat(){_setValue_From_Field('cur_deposit_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Apprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Apcur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Apcur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Apduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Apdeposit_after_vat(){_setValue_From_Field('deposit_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Apdeposit_vat(){_setValue_From_Field('deposit_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')));}

/*calculate*/function Apnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Apcur_arap_vat(){_setValue_From_Field('cur_arap_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Apextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Aparap_vat(){_setValue_From_Field('arap_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Apdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Apprepaid_amount(){_setValue_From_Field('prepaid_amount', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormPrepaidItem')));}

/*calculate*/function Appurchase_discount_amount(){_setValue_From_Field('purchase_discount_amount', _get_Round_Number((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%")))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem'))))));}

/*calculate*/function Apcur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Apnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Apamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Apoutstanding(){_setValue_From_Field('outstanding', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormPrepaidItem')))*1.0)));}

/*calculate*/function Apcur_arap_netamount_after_vat(){_setValue_From_Field('cur_arap_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Apdeposit_before_vat(){_setValue_From_Field('deposit_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Apcur_deposit_vat(){_setValue_From_Field('cur_deposit_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))) ) ;}

/*calculate*/function Apafter_adjust_before_vat(){_setValue_From_Field('after_adjust_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')) + _get_Round_Number((_getValue_From_Field('adjust_before_vat')*1.0)));}

/*calculate*/function Apunclaim_vat(){_setValue_From_Field('unclaim_vat', _get_Summation_Field('unclaim_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Apcur_arap_netamount_before_vat(){_setValue_From_Field('cur_arap_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Apvat_type(){_setValue_From_Field('vat_type', (((_getValue_From_Field('movementtypeCode'))=="AP-16") || ((_getValue_From_Field('movementtypeCode'))=="AP-11")|| ((_getValue_From_Field('movementtypeCode'))=="AP-12"))?0:(((((_getValue_From_Field('movementtypeCode'))=="AP-16") || ((_getValue_From_Field('movementtypeCode'))=="AP-11")|| ((_getValue_From_Field('movementtypeCode'))=="AP-12"))?0:(_getValue_From_Field('vat_type')))));}

/*calculate*/function Apprepaid_remain_amount(){_setValue_From_Field('prepaid_remain_amount', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormDepositItem')));}

/*calculate*/function Apafter_adjust_after_vat(){_setValue_From_Field('after_adjust_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')) + _get_Round_Number((_getValue_From_Field('adjust_after_vat')*1.0)));}

/*calculate*/function Apafter_adjust_vat(){_setValue_From_Field('after_adjust_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')) - _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')) + _get_Round_Number((_getValue_From_Field('adjust_vat')*1.0)));}

/*calculate*/function Apclaim_vat(){_setValue_From_Field('claim_vat', _get_Summation_Field('claim_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Aparap_netamount_before_vat(){_setValue_From_Field('arap_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function ApMaterialItemApMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM2( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function ApMaterialItemApMaterialItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0){
  removeConstrainError('MaterialItem.quantity','($quantity$*1.0)>0');
 }else{
  addConstrainError('MaterialItem.quantity','($quantity$*1.0)>0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function ApPrepaidItemApPrepaidItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function ApPrepaidItemApPrepaidItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*calculate*/function ApDepositItemApDepositItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0)),2));}

/*calculate*/function ApDepositItemApDepositItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0)),2))*1.0),2));}

/*calculate*/function ApInvoiceItemApInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function ApCreditNoteItemApCreditNoteItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function ApWitholdingTaxItemApWitholdingTaxItemwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number((_getValue_From_Field('pay_amount_before_vat')*1.0)*(_getValue_From_Field('witholding_tax_rate')*0.01)));}

/*calculate*/function ApManageInvoiceItemApManageInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Apafter_adjust_vat(); }catch(Exception){}try {Apnetamount_after_vat(); }catch(Exception){}try {Aparap_netamount_after_vat(); }catch(Exception){}try {Apcur_deposit_after_vat(); }catch(Exception){}try {Apdeposit_before_vat(); }catch(Exception){}try {Apcur_netamount_after_vat(); }catch(Exception){}try {Apdeposit_vat(); }catch(Exception){}try {Apafter_adjust_before_vat(); }catch(Exception){}try {Apcur_netamount_before_vat(); }catch(Exception){}try {Apcur_arap_vat(); }catch(Exception){}try {Apafter_adjust_after_vat(); }catch(Exception){}try {Appurchase_discount_amount(); }catch(Exception){}try {Apvat_amount(); }catch(Exception){}try {Apcur_deposit_vat(); }catch(Exception){}try {Apnetamount_before_vat(); }catch(Exception){}try {Apoutstanding(); }catch(Exception){}try {Apcur_arap_netamount_after_vat(); }catch(Exception){}try {Apduedate(); }catch(Exception){}try {Apcur_deposit_before_vat(); }catch(Exception){}try {Apunclaim_vat(); }catch(Exception){}try {Apvat_type(); }catch(Exception){}try {Apcur_arap_netamount_before_vat(); }catch(Exception){}try {Apcur_vat_amount(); }catch(Exception){}try {ApWitholdingTaxItemApWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}try {Apcur_amount(); }catch(Exception){}try {ApManageInvoiceItemApManageInvoiceItemnetamount_before_vat(); }catch(Exception){}try {ApPrepaidItemApPrepaidItemnetamount_before_vat(); }catch(Exception){}try {Apamount(); }catch(Exception){}try {ApMaterialItemApMaterialItemnetamount_after_vat(); }catch(Exception){}try {Apclaim_vat(); }catch(Exception){}try {Apprepaid_amount(); }catch(Exception){}try {Aparap_netamount_before_vat(); }catch(Exception){}try {Approhibit_vat(); }catch(Exception){}try {Apprepaid_remain_amount(); }catch(Exception){}try {ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount(); }catch(Exception){}try {ApDepositItemApDepositItemnetamount_before_vat(); }catch(Exception){}try {Apcur_discount_amount(); }catch(Exception){}try {Apextra_discount_amount(); }catch(Exception){}try {ApPrepaidItemApPrepaidItemvat_amount(); }catch(Exception){}try {ApDepositItemApDepositItemvat_amount(); }catch(Exception){}try {Apdeposit_remain_amount(); }catch(Exception){}try {Apdeposit_after_vat(); }catch(Exception){}try {ApInvoiceItemApInvoiceItemnetamount_before_vat(); }catch(Exception){}try {Aparap_vat(); }catch(Exception){}try {ApCreditNoteItemApCreditNoteItemnetamount_after_vat(); }catch(Exception){}try {Apprevoius_discount_amount(); }catch(Exception){}try {Apdiscount_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.amount'){Apcur_amount();Apamount();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Apcur_deposit_before_vat();Apvat_amount();Apcur_deposit_after_vat();Aparap_vat();Apafter_adjust_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.witholding_tax_rate'){ApWitholdingTaxItemApWitholdingTaxItemwitholdingtax_amount();}if(field == 'updateMaster.txDate'){Apduedate();}if(field == 'DeleteItemFormInvoiceItem.vat_amount'){ApInvoiceItemApInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormDepositItem.netamount_after_vat'){Apcur_vat_amount();Apcur_netamount_after_vat();Apdeposit_after_vat();Appurchase_discount_amount();Apnetamount_after_vat();Apoutstanding();Apafter_adjust_after_vat();ApDepositItemApDepositItemvat_amount();ApDepositItemApDepositItemnetamount_before_vat();Apvat_amount();Apcur_deposit_after_vat();Apdeposit_vat();Apcur_deposit_vat();Apafter_adjust_vat();Apnetamount_before_vat();Apcur_arap_vat();Apcur_arap_netamount_after_vat();Apdeposit_before_vat();Apafter_adjust_before_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Apcur_discount_amount();Apdiscount_amount();}if(field == 'DeleteItemFormCreditNoteItem.vat_amount'){ApCreditNoteItemApCreditNoteItemnetamount_after_vat();}if(field == 'DeleteItemFormPrepaidItem.remain_amount'){Apprepaid_amount();Apoutstanding();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.discount_value'){ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.price_per_unit'){ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount();}if(field == 'DeleteItemFormDepositItem.remain_amount'){Apprepaid_remain_amount();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Apextra_discount_amount();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){ApInvoiceItemApInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.adjust_vat'){Apafter_adjust_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount_before_vat'){ApWitholdingTaxItemApWitholdingTaxItemwitholdingtax_amount();}if(field == 'DeleteItemFormMaterialItem.quantity'){ApMaterialItemApMaterialItemnetamount_after_vat();Aparap_netamount_after_vat();Apcur_netamount_before_vat();Apcur_netamount_after_vat();Appurchase_discount_amount();Apnetamount_after_vat();Apoutstanding();Apafter_adjust_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){ApMaterialItemApMaterialItemnetamount_after_vat();Aparap_netamount_after_vat();Apcur_netamount_before_vat();Apcur_netamount_after_vat();Appurchase_discount_amount();Apnetamount_after_vat();Apoutstanding();Apafter_adjust_after_vat();}if(field == 'updateMaster.adjust_before_vat'){Apafter_adjust_before_vat();}if(field == 'DeleteItemFormPrepaidItem.netamount_after_vat'){Apdeposit_remain_amount();ApPrepaidItemApPrepaidItemvat_amount();ApPrepaidItemApPrepaidItemnetamount_before_vat();}if(field == 'DeleteItemFormManageInvoiceItem.netamount_after_vat'){ApManageInvoiceItemApManageInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormInvoiceItem.prohibit_vat'){Approhibit_vat();}if(field == 'updateMaster.exchange_rate'){Apcur_vat_amount();Apcur_discount_amount();Apcur_deposit_before_vat();Apcur_deposit_after_vat();Apcur_netamount_before_vat();Apcur_netamount_after_vat();Apcur_arap_vat();Apcur_amount();Apcur_arap_netamount_after_vat();Apcur_deposit_vat();Apcur_arap_netamount_before_vat();}if(field == 'updateMaster.purchase_discount_value'){Appurchase_discount_amount();}if(field == 'updateMaster.credit_term'){Apduedate();}if(field == 'DeleteItemFormManageInvoiceItem.vat_amount'){ApManageInvoiceItemApManageInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormReferenceTaxInvoiceItem.quantity'){ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.movementtypeCode'){Apvat_type();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Apnetamount_before_vat();Apcur_arap_netamount_after_vat();Apafter_adjust_before_vat();Apcur_arap_netamount_before_vat();Aparap_netamount_before_vat();}if(field == 'DeleteItemFormInvoiceItem.unclaim_vat'){Apunclaim_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Apprevoius_discount_amount();}if(field == 'DeleteItemFormInvoiceItem.claim_vat'){Apclaim_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){ApMaterialItemApMaterialItemnetamount_after_vat();Aparap_netamount_after_vat();Apcur_netamount_before_vat();Apcur_netamount_after_vat();Appurchase_discount_amount();Apnetamount_after_vat();Apoutstanding();Apafter_adjust_after_vat();}if(field == 'DeleteItemFormPrepaidItem.vat_rate'){ApPrepaidItemApPrepaidItemvat_amount();ApPrepaidItemApPrepaidItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.discount_value'){ApMaterialItemApMaterialItemnetamount_after_vat();Aparap_netamount_after_vat();Apcur_netamount_before_vat();Apcur_netamount_after_vat();Appurchase_discount_amount();Apnetamount_after_vat();Apoutstanding();Apafter_adjust_after_vat();}if(field == 'updateMaster.adjust_after_vat'){Apafter_adjust_after_vat();}if(field == 'DeleteItemFormDepositItem.vat_rate'){ApDepositItemApDepositItemvat_amount();ApDepositItemApDepositItemnetamount_before_vat();Apvat_amount();Apcur_deposit_after_vat();Apdeposit_vat();Apcur_deposit_vat();Apafter_adjust_vat();Apnetamount_before_vat();Apcur_arap_vat();Apcur_arap_netamount_after_vat();Apdeposit_before_vat();Apafter_adjust_before_vat();}if(field == 'DeleteItemFormCreditNoteItem.netamount_before_vat'){ApCreditNoteItemApCreditNoteItemnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormManageInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReferenceTaxInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPrepaidItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormManageInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReferenceTaxInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPrepaidItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.quantity') {
  ApMaterialItemApMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
ApMaterialItemApMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApMaterialItemApMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){ApMaterialItemApMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){ApMaterialItemApMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){ApMaterialItemApMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){ApMaterialItemApMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  ApMaterialItemApMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
ApMaterialItemApMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.quantity'){ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount();}if(field == 'updateMaster.price_per_unit'){ApReferenceTaxInvoiceItemApReferenceTaxInvoiceItemdiscount_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApPrepaidItemApPrepaidItemvat_amount(); }catch(Exception){}try {ApPrepaidItemApPrepaidItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){ApPrepaidItemApPrepaidItemvat_amount();ApPrepaidItemApPrepaidItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){ApPrepaidItemApPrepaidItemvat_amount();ApPrepaidItemApPrepaidItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApDepositItemApDepositItemnetamount_before_vat(); }catch(Exception){}try {ApDepositItemApDepositItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){ApDepositItemApDepositItemvat_amount();ApDepositItemApDepositItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){ApDepositItemApDepositItemvat_amount();ApDepositItemApDepositItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApInvoiceItemApInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){ApInvoiceItemApInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){ApInvoiceItemApInvoiceItemnetamount_before_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApCreditNoteItemApCreditNoteItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_amount'){ApCreditNoteItemApCreditNoteItemnetamount_after_vat();}if(field == 'updateMaster.netamount_before_vat'){ApCreditNoteItemApCreditNoteItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApWitholdingTaxItemApWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}}if(field == 'updateMaster.witholding_tax_rate'){ApWitholdingTaxItemApWitholdingTaxItemwitholdingtax_amount();}if(field == 'updateMaster.pay_amount_before_vat'){ApWitholdingTaxItemApWitholdingTaxItemwitholdingtax_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ApManageInvoiceItemApManageInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){ApManageInvoiceItemApManageInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){ApManageInvoiceItemApManageInvoiceItemnetamount_before_vat();} 
 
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
business-documents type=Ap
  standard
    states
    task-list
  business-document name=Ap type=Ap version=1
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
      attribute-member data-type=red.inf.ap.ap.ApModel
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
  business-document name=APS type=APS version=1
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
      attribute-member data-type=red.inf.ap.ap.ApModel
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
  business-document name=APD type=APD version=1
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
      attribute-member data-type=red.inf.ap.ap.ApModel
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
  business-document name=AP type=AP version=1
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
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.ap.ap.ApPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=amount data-to=medium_amount data-type=java.lang.Double isGroup=false
          attribute data-to=remark data-type=java.lang.String default-value=1234 isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=user_destination
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attribute hiddentype=hide name=request_personID
        attribute hiddentype=hide name=request_personCode
        attribute hiddentype=hide name=request_personName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=status
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AP1 type=AP1 version=1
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AR_01_Reference_to_Material
        attributes data-from=PaymentItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    init-attribute
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=(red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AP1" , $M.{"movementtypeCode"}).equals("AP-16"))?0:$M.{"vat_type"}
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AP1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AP1" , $M.{"movementtypeCode"})}==null?"ppp":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, $M.{"collection_type"}, "AP1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, $M.{"collection_type"}, "AP1" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, $M.{"collection_type"}, "AP1" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, $M.{"collection_type"}, "AP1" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=request_departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_P_AP_03_detailordernoMaterial_to_Reference
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=is_settlement filter-field_1=arap_status filter-value=Y filter-value_1=1 filter-value_2=null filter-value_3=null name=PaymentItem
            attribute caption=งวดที่ fieldname=instalment
            attribute caption=วันที่ fieldname=duedate
            attribute caption=ประเภทเงินที่เรียกเก็บ fieldname=materialName
            attribute caption=มูลค่ารวมภาษี fieldname=amount
        attributes data-from=PaymentItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-to=quantity data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-to=price_per_unit data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_base data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?($ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}):($ITEM.{"netamount_before_vat"})
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$M.{"request_departmentCode"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=purchasegroupCode data-type=java.lang.String isGroup=false process-expression=$M.{"purchasegroupCode"}
          attribute data-to=vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=customerName process-expression=บริษัท ซันแอสเซทอินเตอร์เนชั่นแนล จำกัด
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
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
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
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
        attribute hiddentype=hide name=claim_vat
        attribute hiddentype=hide name=unclaim_vat
        attribute hiddentype=hide name=prohibit_vat
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=quantity
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=order_unitCode
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AP2 type=AP2 version=1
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=pay_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_019
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_021
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_023
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP2" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP2" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP2" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP2" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP2" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP2" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=request_departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_P_AP_03_detailordernoMaterial_to_Reference
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=arap_status filter-field_1=is_settlement filter-value=1 filter-value_1=N filter-value_2=null filter-value_3=null name=PaymentItem
            attribute caption=งวดที่ fieldname=instalment
            attribute caption=วันที่ fieldname=duedate
            attribute caption=ประเภทการเรียกเก็บ fieldname=materialName
            attribute caption=มูลค่ารวมภาษี fieldname=amount
        attributes data-from=PaymentItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-to=quantity data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-to=price_per_unit data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?$ITEM.{"amount"}:$ITEM.{"netamount_before_vat"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=discount_value_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("total_discount_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=vat_base data-type=java.lang.Double isGroup=false process-expression=$M.{"vat_type"}==1?($ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}):($ITEM.{"netamount_before_vat"})
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=itemcategoryCode data-type=java.lang.String default-value=IC_001 isGroup=false
          attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$M.{"request_departmentCode"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=purchasegroupCode data-type=java.lang.String isGroup=false process-expression=$M.{"purchasegroupCode"}
          attribute data-to=vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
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
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=prepaid_amount
        attribute hiddentype=hide name=prepaid_remain_amount
        attribute hiddentype=hide name=deposit_remain_amount
        attribute hiddentype=hide name=cur_arap_netamount_before_vat
        attribute hiddentype=hide name=cur_deposit_before_vat
        attribute hiddentype=hide name=cur_arap_vat
        attribute hiddentype=hide name=cur_deposit_vat
        attribute hiddentype=hide name=cur_arap_netamount_after_vat
        attribute hiddentype=hide name=cur_deposit_after_vat
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AP3 type=AP3 version=1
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
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_029
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=customerName process-expression=บริษัท ซันแอสเซทอินเตอร์เนชั่นแนล จำกัด
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=exchange_rate data-to=exchange_rate data-type=java.lang.Double isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP3" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP3" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP3" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=request_personCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=request_personName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=($M.getProperty("currencyCode")==null || $M.getProperty("currencyCode").equals(""))?$VG.getString("STANDARD_CURRENCY"):$M.getProperty("currencyCode")
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP3" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP3" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP3" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AP_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_INITIAL_AP_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AP_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_FI_INITIAL_AP_InvoiceItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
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
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-from=handling_quantity data-to=handling_quantity data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdocno"}
          attribute data-from=adjust_before_vat data-to=adjust_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_vat data-to=adjust_vat data-type=java.lang.Double isGroup=false
          attribute data-from=adjust_after_vat data-to=adjust_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_base data-to=vat_base data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit"))*$ITEM.getDouble("quantity")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
          attribute data-from=batchnumberCode data-to=batchnumberCode data-type=java.lang.String isGroup=false
          attribute data-from=serialnumberCode data-to=serialnumberCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AP4 type=AP4 version=1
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
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=customerName process-expression=บริษัท ซันแอสเซทอินเตอร์เนชั่นแนล จำกัด
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP4" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP4" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP4" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=request_personCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=request_personName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=($M.getProperty("currencyCode")==null || $M.getProperty("currencyCode").equals(""))?$VG.getString("STANDARD_CURRENCY"):$M.getProperty("currencyCode")
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP4" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP4" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP4" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AP_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material_groupBarcode
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_INITIAL_AP_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AP_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_FI_INITIAL_AP_InvoiceItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=2 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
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
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=discount_reference data-to=discount_reference data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
          attribute data-from=batchnumberCode data-to=batchnumberCode data-type=java.lang.String isGroup=false
          attribute data-from=serialnumberCode data-to=serialnumberCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=remain_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AP5 type=AP5 version=1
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
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=PTX data-type=red.inf.ap.ap.ApModel documenttype-from=Purchasetaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=vat_businesspartner_taxid data-to=businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_address data-to=businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_city data-to=businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_zipcode data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_country data-to=businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_tel data-to=businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_name data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_taxid data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_address data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_city data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_zipcode data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_country data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_tel data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-to=contact_addressbook_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("contactname"):""
        attribute data-to=contact_position data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("position"):""
        attribute data-to=contact_addressbook_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("address"):""
        attribute data-to=contact_addressbook_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("tel"):""
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP5" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_vendorCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_vendorName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_vendorCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_vendorName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
        init-attribute-display
          attributes filter-field=cn_status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ยอดลดหนี้แล้ว fieldname=cn_amount
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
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
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_031
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=customerName process-expression=บริษัท ซันแอสเซทอินเตอร์เนชั่นแนล จำกัด
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
    init-attribute
      init-attribute-member businessdocument-from=IB5 data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP5" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP5" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP5" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=request_personCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=request_personName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=($M.getProperty("currencyCode")==null || $M.getProperty("currencyCode").equals(""))?$VG.getString("STANDARD_CURRENCY"):$M.getProperty("currencyCode")
        attribute data-from=vat_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP5" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP5" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP5" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AP_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_INITIAL_AP_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AP_03_detailordernoMaterial_to_Reference
          predefine-mapping ⇒ GEN_FI_delete_RefTaxItem_IB5toAP5
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=ปริมาณ fieldname=quantity
            attribute caption=ยอดลดหนี้ fieldname=netamount_after_vat
        attributes data-from=ReferenceTaxInvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-from=handling_quantity data-to=handling_quantity data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double isGroup=false process-expression=0
          attribute data-from=ref_orderkey data-to=material_detailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
          attribute data-from=batchnumberCode data-to=batchnumberCode data-type=java.lang.String isGroup=false
          attribute data-from=serialnumberCode data-to=serialnumberCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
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
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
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
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AP6 type=AP6 version=1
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
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=PTX data-type=red.inf.ap.ap.ApModel documenttype-from=Purchasetaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=vat_businesspartner_taxid data-to=businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_address data-to=businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_city data-to=businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_zipcode data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_country data-to=businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_tel data-to=businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_name data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_taxid data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_address data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_city data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_zipcode data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_country data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_tel data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-to=contact_addressbook_name data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("contactname"):""
        attribute data-to=contact_position data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("position"):""
        attribute data-to=contact_addressbook_address data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("address"):""
        attribute data-to=contact_addressbook_tel data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}.equals("")?"":$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").size()>0?((Model)$F.{"BusinesspartnerFacade",$M.{"taxinvoice_vendorCode"}}.getProperty("VendorContactItem").get(0)).getString("tel"):""
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP6" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_vendorCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_vendorCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
        init-attribute-display
          attributes filter-field=cn_status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ยอดเพิ่มหนี้แล้ว fieldname=cn_amount
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.{"vat_rate"}+"%"
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_031
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=customerName process-expression=บริษัท ซันแอสเซทอินเตอร์เนชั่นแนล จำกัด
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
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
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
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
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
  business-document name=AP7 type=AP7 version=1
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_029
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=customerName process-expression=บริษัท ซันแอสเซทอินเตอร์เนชั่นแนล จำกัด
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
          attribute data-type=java.lang.String name=costcenterviewCode process-expression=SCV-01
    init-attribute
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP7" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP7" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "AP7" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP7" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP7" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AP7" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=request_departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_AP_Initial_ReferenceItem
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material_notGroup
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
          predefine-mapping ⇒ GEN_FI_INITIAL_AP_CalMatItem
          predefine-mapping ⇒ GEN_FI_P_AP_03_detailordernoMaterial_to_Reference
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
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=purchasegroupCode data-type=java.lang.String isGroup=false process-expression=$M.{"purchasegroupCode"}
          attribute data-to=vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
    init-attribute
      init-attribute-member businessdocument-from=VOR1 data-type=red.inf.ap.ap.ApModel documenttype-from=Ggwoverdueorder inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=refDocDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=paymenttype data-type=java.lang.String isGroup=false process-expression="after"
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=exchange_rate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="Y"
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP7" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-"+red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP7" , $M.{"movementtypeCode"})
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_AP_from_VOR
          predefine-mapping ⇒ GEN_FI_P_SumValue_APAR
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
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=txdate data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=quantity data-to=handling_quantity data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression="IC_001"
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=txdate data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=order_unitCode data-type=java.lang.String isGroup=false process-expression=($F.getModel("MaterialFacade",$ITEM.getString("materialCode"))==null?"":$F.getModel("MaterialFacade",$ITEM.getString("materialCode")).getString("baseunitcode"))
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression="IC_001"
          attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP7" , $M.{"movementtypeCode"})
          attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-"+red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP7" , $M.{"movementtypeCode"})
  business-document name=AP7_DRAFT type=AP7_DRAFT version=1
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
      init-attribute-member businessdocument-from=IB data-type=red.inf.ap.ap.ApModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.ap.ap.ApMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_029
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_AP
    states
    hidden
      attribute-member data-type=red.inf.ap.ap.ApModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
    init-attribute
      init-attribute-member businessdocument-from=PO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AP7" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_P_AP_01_Reference_to_Material
          predefine-mapping ⇒ GEN_PC_P_AP_02_INIT_TOLERANCE
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=billing_status filter-field_1=deposit_status filter-value=1 filter-value_1=2 filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
  business-document name=QAP type=QAP version=1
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
      attribute-member data-type=red.inf.ap.ap.ApModel
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
    init-attribute
      init-attribute-member businessdocument-from=QPO data-type=red.inf.ap.ap.ApModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QAP" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QAP" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QAP" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QAP" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QAP" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QAP" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=request_departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ QAP_P_001_Initial_ReferenceItem
          predefine-mapping ⇒ QAP_P_002_Reference_to_Material_notGroup
          predefine-mapping ⇒ QAP_P_003_INIT_TOLERANCE
          predefine-mapping ⇒ QAP_P_004_INITIAL_AP_CalMatItem
          predefine-mapping ⇒ QAP_P_005_detailordernoMaterial_to_Reference
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=billing_status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.ap.ap.ApReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=purchasegroupCode data-type=java.lang.String isGroup=false process-expression=$M.{"purchasegroupCode"}
          attribute data-to=vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.ap.ap.ApMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.ap.ap.ApReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.ap.ap.ApPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_029
        attributes class-name=red.inf.ap.ap.ApDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.ap.ap.ApInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.ap.ap.ApPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.ap.ap.ApCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.ap.ap.ApWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.ap.ap.ApManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.ap.ap.ApAttachItemModel name=AttachItem
        attributes class-name=red.inf.ap.ap.ApReferenceItemModel name=ReferenceItem
        attributes class-name=red.inf.ap.ap.ApDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.ap.ap.ApGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.ap.ap.ApSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.ap.ap.ApSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.ap.ap.ApProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.ap.ap.ApCostCenterGLItemModel name=CostCenterGLItem
    init-attribute
      init-attribute-member data-type=red.inf.ap.ap.ApModel
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QAP-01"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QAP-01"
        predefine-mappings
          predefine-mapping ⇒ QAP_P_006_INITIAL_AP
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`API_MatchOrder_LOAD_AP1_UNDO`, `Create_AP5_BY_IB5_API`, `F_31_01_00_Load_AP`, `F_31_01_01_Update_FIFO_AP5`, `F_31_01_02_Update_AP5_from_PV`, `F_31_01_02_Update_AP5_from_PV_UNDO`, `F_31_01_03_Update_AP5_invoiceItem_from_PV`, `F_31_01_03_Update_AP5_invoiceItem_from_PV_UNDO`, `F_31_01_04_Average_AP7`, `F_31_01_05_Update_AP1_from_STM`, `F_31_01_05_Update_AP1_from_STM_Undo`, `F_31_01_06_Update_AP_payamount_from_STM`, `F_31_01_06_Update_AP_payamount_from_STM_Undo`, `F_31_01_07_Update_AP_InvoiceItem_from_STM`, `F_31_01_07_Update_AP_InvoiceItem_from_STM_Undo`, `F_31_01_08_Create_AP7_From_PDE`, `F_31_02_01_Average_InvoiceItem`, `F_58_06_01_AssignCostcenterkeyValueAP`, `F_58_06_02_AssignDistributecostcenterAP`, `GEN_API_IB_LOAD_AP3`, `GEN_FI_AFTER_CREATE_CalRefItem_AP`, `GEN_FI_AP3_UPDATE_AP1`, `GEN_FI_AP3_UPDATE_AP1_UNDO`, `GEN_FI_AP_AfterCreate`, `GEN_FI_AP_AfterCreate_AP2`, `GEN_FI_AP_AfterEdit`, `GEN_FI_AP_AfterEdit_AP2`, `GEN_FI_AP_Initial_ReferenceItem`, `GEN_FI_AP_Update_PrepaidItem`, `GEN_FI_AP_Update_Status_autoPV`, `GEN_FI_AP_deleteReferenceItem_add`, `GEN_FI_INITIAL_AP_CalMatItem`, `GEN_FI_INITIAL_AP_InvoiceItem`, `GEN_FI_INITIAL_AP_InvoiceItem_autoAP`, `GEN_FI_M_Update_AP_From_PV_UNDO`, `GEN_FI_PV_BeforeConfirm_update_AP5`, `GEN_FI_PV_BeforeConfirm_update_AP5_undo`, `GEN_FI_P_AP_03_detailordernoMaterial_to_Reference`, `GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5`, `GEN_FI_P_Average_AP`, `GEN_FI_P_CreateAP7_APU_FromPV`, `GEN_FI_P_CreateAP7_LOAN_FromRV`, `GEN_FI_P_Create_AP7_BY_RV`, `GEN_FI_P_FIFO_AP_Material_to_AP_InvoiceItem`, `GEN_FI_P_FIFO_AP_Material_to_AP_InvoiceItem_UNDO`, `GEN_FI_P_FIFO_PV_to_AP_InvoiceItem`, `GEN_FI_P_PV_UPDATE_AP1`, `GEN_FI_P_PV_UPDATE_AP1_UNDO`, `GEN_FI_P_RV_Update_APNetting_staus2`, `GEN_FI_P_RV_Update_APNetting_staus2_undo`, `GEN_FI_P_SET_PARENT_RV_FROM_AP`, `GEN_FI_P_SumValue_APAR`, `GEN_FI_P_UPDATE_AP_From_PV_CAP_UNDO`, `GEN_FI_P_UPDATE_APinvoice_From_PV_CAP_UNDO`, `GEN_FI_P_Update_AP7_forSUCCESS`, `GEN_FI_P_Update_AP_From_Clearing`, `GEN_FI_P_Update_AP_From_Clearing_UNDO`, `GEN_FI_P_Update_AP_From_PV`, `GEN_FI_P_Update_AP_From_PV_notSAME`, `GEN_FI_P_Update_AP_From_PV_notSAME_undo`, `GEN_FI_P_Update_AP_From_RV`, `GEN_FI_P_Update_AdjustVat`, `GEN_FI_P_Update_AdjustVat_AP7_APU`, `GEN_FI_P_Update_AdjustVat_old`, `GEN_FI_P_Update_AdjustVat_oldversion`, `GEN_FI_RV_UPDATE_AP1`, `GEN_FI_RV_UPDATE_AP1_UNDO`, `GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV`, `GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO`, `GEN_FI_UPDATE_AP_INVOICEITEM_waitPTX`, `GEN_FI_Update_Invoice_payStatus_after_auto_PTX`, `GEN_FI_delete_RefTaxItem_IB5toAP5`, `GEN_MM_CreateAP7_Outsource`, `GEN_PC_INITIAL_AP`, `GEN_PC_P_AP_01_Reference_to_Material`, `GEN_PC_P_AP_01_Reference_to_Material_groupBarcode`, `GEN_PC_P_AP_01_Reference_to_Material_notGroup`, `GEN_PC_P_AP_02_INIT_TOLERANCE`, `GEN_PC_P_autoAP5_from_IB5`, `GEN_PC_P_autoAP_from_IB`, `GEN_SD_INITIAL_AP_from_VOR`, `GoldTrade_Create_AP1_From_PO_API`, `GoldTrade_Create_AP7_From_PO_API`, `MatchOrder_Create_AP1_From_PO_API`, `QAP_P_001_Initial_ReferenceItem`, `QAP_P_002_Reference_to_Material_notGroup`, `QAP_P_003_INIT_TOLERANCE`, `QAP_P_004_INITIAL_AP_CalMatItem`, `QAP_P_005_detailordernoMaterial_to_Reference`, `QAP_P_006_INITIAL_AP`, `QPV_P_013_Update_QAP_From_QPV`, `QPV_P_016_undo_QAP_MaterialItem`, `QPV_P_017_undo_QAP_InvoiceItem`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

