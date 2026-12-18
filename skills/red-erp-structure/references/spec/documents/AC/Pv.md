# Pv — fi-pv / ใบสำคัญจ่าย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PvFacade |
| โมดูล | AC |
| ตารางหลัก | `pvpv` (UAT ~17 แถว) |
| รุ่นย่อย (businessdocumentextend) | PV,PVA,PVC,PVD,PVG,PVO,PVS,Pv,Pv501,Pv502,QPV |
| ใช้ใน BP | API_FI_002_PV, GEN_FI_002_PV, QUICK_PC_006_PV, Test_GL, Test_GL_AP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `pvpv` (UAT ~17 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  | MUL | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| set_invoice | String | varchar(64) | NO | N |  | จัดใบกำกับภาษีหรือไม่ / set_invoice | select |  | opt: set_invoice |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(20) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| postgltype | String | varchar(250) | NO |  |  | ลงบัญชีมือ / postgltype | select |  | opt: postgltype |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  | MUL | วันที่ครบกำหนด / duedate | labelDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล (ระบุ) / extra_discount_value | text |  |  |
| purchase_discount_value | String | varchar(64) | NO |  |  | ส่วนลดรายการ / purchase_discount_value | text |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| post_remark | String | varchar(64) | NO |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL |  |  |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | textarea |  |  |
| negative_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนต่างชำระขาด / negative_adjust | textNumber2p |  |  |
| negative_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดจากอัตราแลกเปลี่ยน / negative_adjust_from_exchangerate | textNumber2p |  |  |
| negative_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงลดอื่นๆ / negative_adjust_from_other | textNumber2p |  |  |
| positive_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนต่างชำระเกิน / positive_adjust | textNumber2p |  |  |
| positive_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มจากอัตราแลกเปลี่ยน / positive_adjust_from_exchangerate | textNumber2p |  |  |
| positive_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงเพิ่มค่าใช้จ่ายอื่น / positive_adjust_from_other | textNumber2p |  |  |
| positive_adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มภาษีมูลค่าเพิ่ม / positive_adjust_vat | textNumber2p |  |  |
| negative_adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดภาษีมูลค่าพิ่ม / negative_adjust_vat | textNumber2p |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บรวมภาษี / arap_netamount_after_vat | textNumber2p | Y |  |
| sum_deduct_amount | Double | decimal(20,4) | YES |  |  | ยอดรวมตัดหนี้ / sum_deduct_amount | textNumber2p |  |  |
| sum_arap_pay_amount | Double | decimal(20,4) | YES |  |  | ยอดชำระก่อนหน้า / sum_arap_pay_amount | textNumber2p |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | labelNumber2pR | Y |  |
| prepaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินชำระก่อนหน้าครั้งนี้ / prepaid_amount | textNumber2p |  |  |
| outstanding | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / outstanding | labelNumber2pR |  |  |
| creditnote_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดลดหนี้ / creditnote_amount | textNumber2p |  |  |
| sum_positive_negative_adjust | Double | decimal(20,4) | YES |  |  | ยอดปรับปรุงเพิ่มลดหนี้สุทธิ / sum_positive_negative_adjust | textNumber2p |  |  |
| arap_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหักหนี้เอกสาร AR / arap_remain_amount | textNumber2p |  |  |
| sum_unpaid_deduct | Double | decimal(20,4) | YES |  |  | ยอดคงเหลือที่ต้องชำระ / sum_unpaid_deduct | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำก่อนภาษี / deposit_before_vat | textNumber2p |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | textNumber2p | Y |  |
| purchase_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / purchase_discount_amount | textNumber2p |  |  |
| deposit_vat | Double | varchar(64) | NO |  |  | ยอดภาษีเงินมัดจำ / deposit_vat | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| deposit_after_vat | Double | varchar(64) | NO |  |  | ยอดเงินมัดจำรวมภาษี / deposit_after_vat | textNumber2p |  |  |
| arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บก่อนภาษี / arap_netamount_before_vat | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| arap_vat | Double | varchar(64) | NO |  |  | ภาษี / arap_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| prepaid_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้าแล้ว / prepaid_remain_amount | textNumber2p |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บตามสกุลเงิน / cur_netamount_after_vat | textNumber2p |  |  |
| cur_sum_deduct_amount | Double | decimal(20,4) | YES |  |  | ยอดรวมตัดหนี้ / sum_deduct_amount | textNumber2p |  |  |
| cur_sum_arap_pay_amount | Double | decimal(20,4) | YES |  |  | ยอดชำระก่อนหน้า / sum_arap_pay_amount | textNumber2p |  |  |
| cur_payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ตามสกุลเงิน / cur_payment_medium_amount | textNumber2p |  |  |
| cur_prepaid_amount | Double | decimal(20,4) | YES |  |  | ยอดตัดหนี้เงินทดรอง / sum_arap_pay_amount | textNumber2p |  |  |
| cur_outstanding | Double | decimal(20,4) | YES |  |  | ยอดคงค้าง / sum_arap_pay_amount | textNumber2p |  |  |
| cur_creditnote_amount | Double | decimal(20,4) | YES |  |  | ยอดลดหนี้ / sum_arap_pay_amount | textNumber2p |  |  |
| cur_sum_positive_negative_adjust | Double | decimal(20,4) | YES |  |  | ยอดปรับปรุงเพิ่มลดหนี้สุทธิ / sum_positive_negative_adjust | textNumber2p |  |  |
| cur_arap_remain_amount | Double | decimal(20,4) | YES |  |  | ยอดหักหนี้เอกสาร AR / sum_arap_pay_amount | textNumber2p |  |  |
| cur_sum_unpaid_deduct | Double | decimal(20,4) | YES |  |  | ยอดคงเหลือที่ต้องชำระ / sum_unpaid_deduct | textNumber2p |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงิน / cur_amount | textNumber2p |  |  |
| cur_deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำก่อนภาษีตามสกุลเงิน / cur_deposit_before_vat | textNumber2p |  |  |
| cur_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้างตามสกุลเงิน / cur_unpaid_amount | textNumber2p |  |  |
| cur_purchase_discount_amount | Double | decimal(20,4) | YES |  |  | มูลค่าส่วนลด / sum_arap_pay_amount | textNumber2p |  |  |
| cur_deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดภาษีเงินมัดจำตามสกุลเงิน / cur_deposit_vat | textNumber2p |  |  |
| cur_extra_discount_amount | Double | decimal(20,4) | YES |  |  | มูลค่าส่วนลดท้ายบิล / sum_arap_pay_amount | textNumber2p |  |  |
| cur_deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำรวมภาษีตามสกุลเงิน / cur_deposit_after_vat | textNumber2p |  |  |
| cur_arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บก่อนภาษีตามสกุลเงิน / cur_arap_netamount_before_vat | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษีตามสกุลเงิน / cur_netamount_before_vat | textNumber2p |  |  |
| cur_arap_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีตามสกุลเงิน / cur_arap_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีตามสกุลเงิน / cur_vat_amount | textNumber2p |  |  |
| cur_arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บรวมภาษีตามสกุลเงิน / cur_arap_netamount_after_vat | textNumber2p |  |  |
| cur_prepaid_remain_amount | Double | decimal(20,4) | YES |  |  | ยอดเงินทดรองคงเหลือ / sum_arap_pay_amount | textNumber2p |  |  |
| cur_payment_fee_amount | Double | decimal(20,4) | YES |  |  | ค่าธรรมเนียมบริษัทจ่ายเพิ่ม / sum_arap_pay_amount | textNumber2p |  |  |
| cur_witholdingtax_amount | Double | decimal(20,4) | YES |  |  | ภาษีหักณ.ที่จ่าย / sum_arap_pay_amount | textNumber2p |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างก่อนภาษี / adjust_before_vat | textNumber2p |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างหลังภาษี / adjust_after_vat | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| pos_timestamp | String | varchar(64) | YES |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| pos_variablegroupsave | String | varchar(64) | YES |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | textNumber2p |  |  |
| cur_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่ายตามสกุลเงิน / cur_pay_amount | textNumber2p |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(50) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(50) | NO |  |  | ผู้ขอ / request_person | text |  |  |
| request_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  | MUL | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| payee_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payee_businesspartnerCode | String | varchar(50) | NO |  | MUL | รหัสชื่อคู่ค้า / payee_businesspartnerCode | labelTextL | Y |  |
| payee_businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อชื่อคู่ค้า / payee_businesspartnerName | labelTextL | Y |  |
| document_categoryID | Integer | decimal(10,0) | YES | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | YES |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(50) | NO |  |  | แผนก / department | text | Y |  |
| departmentName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COLLECTION_TYPE` varchar(64), `COST_ASSIGNMENT` varchar(64), `BUSINESSPARTNER_TAXID` varchar(64), `BUSINESSPARTNER_ADDRESS` text, `BUSINESSPARTNER_CITY` varchar(64), `BUSINESSPARTNER_ZIPCODE` varchar(64), `BUSINESSPARTNER_COUNTRY` varchar(64), `BUSINESSPARTNER_TEL` varchar(64), `CONTACT_ADDRESSBOOK_NAME` varchar(64), `CONTACT_POSITION` varchar(64), `CONTACT_ADDRESSBOOK_ADDRESS` text, `CONTACT_ADDRESSBOOK_TEL` varchar(64), `VAT_BUSINESSPARTNER_NAME` varchar(64), `VAT_BUSINESSPARTNER_TAXID` varchar(64), `VAT_BUSINESSPARTNER_ADDRESS` text, `VAT_BUSINESSPARTNER_CITY` varchar(64), `VAT_BUSINESSPARTNER_ZIPCODE` varchar(64), `VAT_BUSINESSPARTNER_COUNTRY` varchar(64), `VAT_BUSINESSPARTNER_TEL` varchar(64), `VAT_VALUE` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(50), `BUSINESSPARTNERNAME` varchar(64), `VAT_BUSINESSPARTNERID` decimal(10,0), `VAT_BUSINESSPARTNERCODE` varchar(50), `VAT_BUSINESSPARTNERNAME` varchar(64), `PRESENT_TONAME` varchar(64), `PRESENT_TOID` decimal(10,0), `PURCHASEGROUPID` decimal(10,0), `PRESENT_TOCODE` varchar(50), `PURCHASEGROUPCODE` varchar(50), `PURCHASEGROUPNAME` varchar(64), `PAYER_BUSINESSPARTNERCODE` varchar(50), `VAT_BUSINESSPARTNER_VATBRANCH` varchar(64), `PAYER_BUSINESSPARTNERID` decimal(10,0), `PAYER_BUSINESSPARTNERNAME` varchar(64), `BUSINESSPARTNER_VATBRANCH` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `CUR_DISCOUNT_AMOUNT` decimal(21,5), `SEND_STATUS` char(1), `dayend_status` char(1)

index: UNIQUE PRIMARY(id
) · pv_createbycode_idx(CREATEBYCODE
) · pv_flow_refdocno_idx(FLOW_REFDOCNO
) · pv_index_branchname(BRANCHNAME
) · pv_index_createbyname(CREATEBYNAME
) · pv_index_duedate(DUEDATE
) · pv_index_status(STATUS
) · pv_index_txdate(TXDATE
) · pv_index_txtype(TXTYPE
) · pv_payee_businesspartnercode_idx(PAYEE_BUSINESSPARTNERCODE
) · pv_payee_businesspartnername_idx(PAYEE_BUSINESSPARTNERNAME
) · pv_refdocdate_idx(REFDOCDATE
) · pv_refdocno_idx(REFDOCNO
) · UNIQUE pvpv_UIL(TXNO
)

### MaterialItem — `pvpvmaterialitem` (UAT ~29 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| used_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ใช้ / used_quantity | eba_labelNumber2pR |  |  |
| sopo_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย SO/PO / sopo_price_per_unit | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | textNumber2p | Y |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | textNumber2p |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปรับปรุงหนี้ / adjust_amount | eba_labelNumber2pR |  |  |
| netamount_before_adjust | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนปรับปรุงหนี้ / netamount_before_adjust | eba_labelNumber2pR |  |  |
| auto_ar | String | varchar(64) | NO |  |  | auto ตั้งลูกหนี้ / auto_ar | select |  | opt: auto_ar |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | labelText |  |  |
| is_vat | String | varchar(64) | NO |  |  | ตรวจสอบการสร้างใบกำกับ / is_vat | select |  | opt: is_vat |
| arap_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้า / arap_pay_amount | eba_labelNumber2pR |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำก่อนภาษี / deposit_before_vat | textNumber2p |  |  |
| deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดภาษีเงินมัดจำ / deposit_vat | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำรวมภาษี / deposit_after_vat | textNumber2p |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขายประจำ / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ผู้รับเงินตามใบกำกับภาษี / vat_businesspartner | labelText |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `DEPARTMENTNAME` varchar(64), `DEPARTMENTCODE` varchar(64), `DEPARTMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · PV_Materialitem(MATERIALCODE
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
) · idx_pvmat_flow_pvid(FLOW_REFDOCNO
,PVID
) · pvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · pvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · pvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### InvoiceItem — `pvpvinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษีซิ้อ / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีซื้อ / taxinvoice_txdate | labelDate |  |  |
| business_name | String | text | NO |  |  | ชื่อผู้ขาย / business_name | textarea | Y |  |
| taxinvoice_vendor_vatbranch | String | varchar(64) | NO |  |  | สาขาผู้ขาย / taxinvoice_vendor_vatbranch | labelText |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxid | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| taxinvoice_type | String | varchar(64) | NO |  |  | ประเภทใบกำกับภาษีซื้อ / taxinvoice_type | select |  | opt: taxinvoice_type |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_vatbranchCode | String | varchar(64) | NO |  |  | สาขาผู้ซื้อ / customer_vatbranch | labelText |  |  |
| customer_vatbranchName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | text | Y |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `CUSTOMER_VATBRANCH` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `REFDETAILORDERNO` decimal(10,0), `FLOW_REFDOCDATE` date, `REFDOCNO` varchar(250), `REMARK` varchar(250), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250), `BUSINESSPARTNERID` decimal(10,0), `MATERIALID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(250), `BUSINESSPARTNERNAME` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### CreditNoteItem — `pvpvcreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText |  |  |
| creditnote_txdate | Date | date | NO |  |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขายประจำ / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `CUSTOMER_VATBRANCHID` decimal(10,0), `CUSTOMERCODE` varchar(250), `PROHIBIT_VAT` decimal(21,5), `DEPARTMENTCODE` varchar(250), `DEPARTMENTNAME` varchar(250), `TAXINVOICE_VENDORID` decimal(10,0), `TAXINVOICE_TXNO` varchar(250), `DEPARTMENTID` decimal(10,0), `CUSTOMER_VATBRANCHCODE` varchar(250), `CUSTOMERID` decimal(10,0), `TAXID` varchar(250), `BUSINESS_NAME` text, `VAT_YEAR` decimal(10,0), `TAXINVOICE_TXDATE` date, `TAXINVOICE_VENDORCODE` varchar(250), `STATUS` varchar(250), `VAT_MONTH` decimal(10,0), `TAXINVOICE_TYPE` varchar(250), `TAXINVOICE_VENDORNAME` varchar(250), `TAXINVOICE_VENDOR_VATBRANCH` varchar(250), `UNCLAIM_VAT` decimal(21,5), `CUSTOMERNAME` varchar(250), `CUSTOMER_VATBRANCHNAME` varchar(250), `CLAIM_VAT` decimal(21,5)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
) · pvcreditnoteitem_detailorderno_idx(DETAILORDERNO
) · pvcreditnoteitem_flow_refdocno_idx(FLOW_REFDOCNO
) · pvcreditnoteitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · pvcreditnoteitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### PaymentItem — `pvpvpaymentitem` (UAT ~17 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ชำระ / medium_amount | eba_labelNumber2pR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | ชื่อผู้สั่งจ่าย / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | บัญชีที่จ่ายชำระ / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymedium_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymedium_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / paymedium_bookno | labelText |  |  |
| paymedium_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MATERIAL_ORDERNO` decimal(10,0), `VAT_AMOUNT` decimal(21,5), `INVOICE_ORDERNO` decimal(10,0), `NETAMOUNT_BEFORE_VAT` decimal(21,5), `TAXINVOICE_TXNO` varchar(250), `TAXINVOICE_TYPE` varchar(250), `NETAMOUNT_AFTER_VAT` decimal(21,5)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### WitholdingTaxItem — `pvpvwitholdingtaxitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | YES |  |  | เล่มที่ / witholdingtax_book_no | labelText | Y |  |
| witholdingtax_no | String | varchar(64) | NO |  |  | เลขที่ / witholdingtax_no | labelText | Y |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| taxform | String | varchar(64) | NO |  |  | แบบยื่นรายการภาษี / taxform | select | Y | opt: taxform |
| name_title | String | varchar(64) | NO |  |  | คำนำหน้าชื่อ / name_title | select |  | opt: name_title |
| business_name | String | text | NO |  |  | ชื่อผู้ขาย / business_name | textarea | Y |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | labelText |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxid | labelText |  |  |
| address | String | text | NO |  |  | ที่อยู่ / address | textarea |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | textNumber2p |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จะคำนวณภาษี / pay_amount_before_vat | eba_labelNumber2pR |  |  |
| witholdingtax_rate | String | varchar(64) | NO |  |  | อัตราภาษีที่หัก / witholdingtax_rate | labelText |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p |  |  |
| witholdingtax_extra | Double | decimal(21,5) | NO | 0.00000 |  | เงินเพิ่ม(ถ้ามี) / witholdingtax_extra | eba_labelNumber2pR | Y |  |
| witholdingtax_condition | String | varchar(64) | NO |  |  | เงื่อนไขการหัก / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| witholdingtax_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่น / witholdingtax_year | eba_labelNumberR |  |  |
| witholdingtax_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่น / witholdingtax_month | eba_labelNumberR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| account_number | String | varchar(64) | NO |  |  | เลขที่บัญชีเงินฝาก / account_number | labelText |  |  |
| exchange_number | String | varchar(64) | NO |  |  | เลขที่แลกเปลี่ยนเงินตรา / exchange_number | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtax_vendorCode | String | varchar(64) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก / witholdingtax_vendor | labelText | Y |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxtypeCode | String | varchar(64) | NO |  |  | หมวดภาษีหักณ ที่จ่าย / taxtype | labelText |  |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ประเภทเงินได้ทีจ่าย / witholdingtax | labelText |  |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_vatbranchCode | String | varchar(64) | NO |  |  | สาขาผู้ซื้อ / customer_vatbranch | labelText |  |  |
| customer_vatbranchName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MATERIALID` decimal(10,0), `PARENT_REFDOCNO` varchar(250), `VAT_AMOUNT` decimal(21,5), `PARENT_REFDOCTYPE` varchar(250), `CREDITNOTE_TXDATE` date, `REMAIN_AMOUNT` decimal(21,5), `NETAMOUNT_AFTER_VAT` decimal(21,5), `BUSINESSPARTNERID` decimal(10,0), `CREDITNOTE_TXNO` varchar(250), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250), `NETAMOUNT_BEFORE_VAT` decimal(21,5), `BUSINESSPARTNERCODE` varchar(250), `BUSINESSPARTNERNAME` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### DepositItem — `pvpvdeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษีซิ้อ / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีซื้อ / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `FLOW_REFDETAILORDERNO` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `PAYEEID` decimal(10,0), `PAYMENTMETHODID` decimal(10,0), `CURRENCYCODE` varchar(250), `MEDIUM_AMOUNT` decimal(21,5), `PAYMEDIUM_BOOKNOID` decimal(10,0), `PAYMEDIUM_TYPE` varchar(250), `PAYEENAME` varchar(250), `PAYMEDIUM_BOOKNOCODE` varchar(250), `PAYMEDIUM_CODE` varchar(250), `EXCHANGE_RATE` decimal(21,5), `PAYMEDIUM_BOOKNONAME` varchar(250), `STATUS` varchar(250), `CURRENCYNAME` varchar(250), `REFNO2` varchar(250), `PAYEECODE` varchar(250), `PAYMEDIUM_DATE` date, `PAYMENTMETHODNAME` varchar(250), `AMOUNT` decimal(21,5), `PAYMENTMETHODCODE` varchar(250), `REFNO1` varchar(250), `CURRENCYID` decimal(10,0)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### ReferenceTaxInvoiceItem — `pvpvreferencetaxinvoiceitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษีซิ้อ / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีซื้อ / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| unpaid_amount | String | varchar(64) | NO |  |  | ยอดคงค้าง / unpaid_amount | textNumber2p | Y |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | textNumber2p |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะยอดชำระครั้งนี้ / pay_status | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `WITHOLDINGTAX_EXTRA` decimal(21,5), `CUSTOMER_VATBRANCHID` decimal(10,0), `EXCHANGE_NUMBER` varchar(250), `ADDRESS` text, `TAXTYPENAME` varchar(250), `WITHOLDINGTAX_DATE` date, `WITHOLDINGTAX_AMOUNT` decimal(21,5), `FLOW_REFDETAILORDERNO` decimal(10,0), `VAT_BUSINESSPARTNER_VATBRANCH` varchar(250), `WITHOLDINGTAXID` decimal(10,0), `WITHOLDINGTAX_BOOK_NO` varchar(250), `CUSTOMER_VATBRANCHCODE` varchar(250), `WITHOLDINGTAX_VENDORNAME` varchar(250), `WITHOLDINGTAX_VENDORCODE` varchar(250), `WITHOLDINGTAX_DEPARTMENTCODE` varchar(250), `WITHOLDINGTAX_CONDITION` varchar(250), `WITHOLDINGTAX_MONTH` decimal(10,0), `WITHOLDINGTAX_DEPARTMENTID` decimal(10,0), `TAXID` varchar(250), `BUSINESS_NAME` text, `WITHOLDINGTAX_DEPARTMENTNAME` varchar(250), `VAT_RATE` decimal(21,5), `WITHOLDINGTAX_VENDORID` decimal(10,0), `STATUS` varchar(250), `REMARK` varchar(250), `ACCOUNT_NUMBER` varchar(250), `WITHOLDINGTAXCODE` varchar(250), `NAME_TITLE` varchar(250), `WITHOLDINGTAX_NO` varchar(250), `WITHOLDINGTAXNAME` varchar(250), `WITHOLDINGTAX_RATE` varchar(250), `TAXFORM` varchar(250), `TAXTYPEID` decimal(10,0), `TAXTYPECODE` varchar(250), `PAY_AMOUNT_BEFORE_VAT` decimal(21,5), `CUSTOMER_VATBRANCHNAME` varchar(250), `WITHOLDINGTAX_YEAR` decimal(10,0)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
) · pvreferencetaxinvoiceitem_detailorderno_idx(DETAILORDERNO
) · pvreferencetaxinvoiceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · pvreferencetaxinvoiceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · pvreferencetaxinvoiceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ManageInvoiceItem — `pvpvmanageinvoiceitem` (UAT ~10 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_type | String | varchar(64) | NO |  |  | ประเภทใบกำกับภาษีซื้อ / taxinvoice_type | select |  | opt: taxinvoice_type |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษีซิ้อ / taxinvoice_txno | labelText | Y |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| invoice_orderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง ใบกำกับภาษี / invoice_orderno | eba_labelNumberR |  |  |
| material_orderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง ข้อมูลรายการ / material_orderno | eba_labelNumberR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MATERIALID` decimal(10,0), `VAT_RATE` decimal(21,5), `REFDETAILORDERNO` decimal(10,0), `ITEMCATEGORYID` decimal(10,0), `FLOW_REFDOCNO` varchar(250), `REMAIN_AMOUNT` decimal(21,5), `SETTLEMENT_AMOUNT` decimal(21,5), `ITEMCATEGORYCODE` varchar(250), `REMARK` varchar(250), `FLOW_REFDOCTYPE` varchar(250), `ITEMCATEGORYNAME` varchar(250), `BUSINESSPARTNERID` decimal(10,0), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250), `SETTLEMENT_STATUS` varchar(250), `BUSINESSPARTNERCODE` varchar(250), `BUSINESSPARTNERNAME` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### PrepaidItem — `pvpvprepaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขายประจำ / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `AMOUNT` decimal(21,5)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
) · pvprepaiditem_detailorderno_idx(DETAILORDERNO
) · pvprepaiditem_flow_refdocno_idx(FLOW_REFDOCNO
) · pvprepaiditem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · pvprepaiditem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ClearingItem — `pvpvclearingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MATERIALID` decimal(10,0), `VAT_RATE` decimal(21,5), `REFDETAILORDERNO` decimal(10,0), `ITEMCATEGORYID` decimal(10,0), `TAXINVOICE_TXDATE` date, `VAT_AMOUNT` decimal(21,5), `SETTLEMENT_AMOUNT` decimal(21,5), `TAXINVOICE_TXNO` varchar(250), `ITEMCATEGORYCODE` varchar(250), `REMARK` varchar(250), `NETAMOUNT_AFTER_VAT` decimal(21,5), `ITEMCATEGORYNAME` varchar(250), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250), `SETTLEMENT_STATUS` varchar(250), `NETAMOUNT_BEFORE_VAT` decimal(21,5)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### ARAPNettingItem — `pvpvarapnettingitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสาร / flow_refdocdate | labelDate |  |  |
| flow_refdocno | String | varchar(64) | YES |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขายประจำ / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `PARENT_REFDOCNO` varchar(250), `TAXINVOICE_TXDATE` date, `TAXINVOICE_VENDORCODE` varchar(250), `PARENT_REFDOCTYPE` varchar(250), `CUSTOMERCODE` varchar(250), `PAY_AMOUNT` decimal(21,5), `TAXINVOICE_VENDORID` decimal(10,0), `TAXINVOICE_TXNO` varchar(250), `TAXINVOICE_VENDORNAME` varchar(250), `PAY_STATUS` varchar(250), `UNPAID_AMOUNT` varchar(250), `CUSTOMERID` decimal(10,0), `CUSTOMERNAME` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### AttachItem — `pvpvattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `ATTACH_FILE` varchar(64), `ATTACH_DATE` date, `MODIFIEDTIMESTAMP` timestamp, `MATERIALID` decimal(10,0), `DISTRIBUTE_AMOUNT` decimal(21,5), `COSTCENTERVIEWID` decimal(10,0), `COST_RATIO` decimal(21,5), `COSTCENTERHIERARCHY1ID` decimal(10,0), `COSTCENTERVIEWNAME` varchar(250), `COSTCENTERHIERARCHY1CODE` varchar(250), `COSTCENTERHIERARCHY1NAME` varchar(250), `REMARK` varchar(250), `COSTCENTERID` decimal(10,0), `DISTRIBUTE_VALUE` varchar(250), `COSTCENTERNAME` varchar(250), `MATERIALCODE` varchar(250), `COSTCENTERVIEWCODE` varchar(250), `MATERIALNAME` varchar(250), `COSTCENTERCODE` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### DistributecostcenterItem — `pvpvdistributecostcenteritem` (UAT ~25 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| cost_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Cost Ratio / cost_ratio | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(64) | NO |  |  | costcenterhierarchy1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `DRAMOUNT` decimal(21,5), `GLACCOUNTNAME` varchar(250), `VAT_BUSINESSPARTNERID` decimal(10,0), `CRAMOUNT` decimal(21,5), `VAT_BUSINESSPARTNERNAME` varchar(250), `INTERNAL_REFDOCTYPE` varchar(250), `GLACCOUNTCODE` varchar(250), `VAT_BUSINESSPARTNERCODE` varchar(250), `INTERNAL_REFDOCNO` varchar(250), `GLACCOUNTID` decimal(10,0)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### GLAccountItem — `pvpvglaccountitem` (UAT ~131 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `REFDETAILORDERNO` decimal(10,0), `SPECIALLEDGERCODE` varchar(250), `CREDIT` varchar(250), `SPECIALLEDGERID` decimal(10,0), `DEBIT` varchar(250), `SPECIALLEDGERVIEW` varchar(250), `SPECIALLEDGERNAME` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### SubLedgerItem — `pvpvsubledgeritem` (UAT ~18 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ผู้รับเงินตามใบกำกับภาษี / vat_businesspartner | labelText |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `ITEMCATEGORYID` decimal(10,0), `PROFITCENTERVIEWCODE` varchar(250), `PROFITCENTERVIEWNAME` varchar(250), `ITEMCATEGORYCODE` varchar(250), `PROFITCENTERHIERARCHY1NAME` varchar(250), `PROFITCENTERID` decimal(10,0), `ITEMCATEGORYNAME` varchar(250), `PROFITCENTERNAME` varchar(250), `PROFITCENTERVIEWID` decimal(10,0), `PROFITCENTERHIERARCHY1CODE` varchar(250), `PROFITCENTERHIERARCHY1ID` decimal(10,0), `PROFITCENTERCODE` varchar(250), `REFDETAILORDERNO` decimal(10,0), `SPECIALLEDGERCODE` varchar(250), `CREDIT` varchar(80), `SPECIALLEDGERID` decimal(10,0), `DEBIT` varchar(80), `SPECIALLEDGERVIEW` varchar(250), `DESCRIPTION` varchar(250), `SPECIALLEDGERNAME` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### SpecialLedgerItem — `pvpvspecialledgeritem` (UAT ~11 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(64) | NO |  |  | Debit / Debit | labelText |  |  |
| cr | String | varchar(64) | NO |  |  | Credit / Credit | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| specialledgerview | String | varchar(64) | NO |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(64) | NO |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `DRAMOUNT` decimal(21,5), `ITEMCATEGORYID` decimal(10,0), `COSTCENTERVIEWID` decimal(10,0), `COSTCENTERHIERARCHY1ID` decimal(10,0), `COSTCENTERVIEWNAME` varchar(250), `COSTCENTERHIERARCHY1CODE` varchar(250), `COSTCENTERHIERARCHY1NAME` varchar(250), `ITEMCATEGORYCODE` varchar(250), `REMARK` varchar(250), `CRAMOUNT` decimal(21,5), `ITEMCATEGORYNAME` varchar(250), `COSTCENTERID` decimal(10,0), `COSTCENTERNAME` varchar(250), `COSTCENTERVIEWCODE` varchar(250), `COSTCENTERCODE` varchar(250), `CREDIT` varchar(250), `DEBIT` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### ProfitCenterGLItem — `pvpvprofitcenterglitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(64) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(64) | NO |  |  | ProfitCenter ระดับสุดท้าย / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `DESCRIPTION` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

### CostCenterGLItem — `pvpvcostcenterglitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(64) | NO |  |  | costcenterhierarchy1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `ATTACHFILETYPECODE` varchar(250), `ATTACHFILETYPEID` decimal(10,0), `ATTACHFILETYPENAME` varchar(250), `DESCRIPTION` varchar(250), `ATTACHFILE` varchar(250)

index: UNIQUE PRIMARY(PVID
,DETAILORDERNO
) · UNIQUE PV_UIL(PVID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Pvarap_netamount_after_vat(){_setValue_From_Field('arap_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_vat','DeleteItemFormMaterialItem')))*1.0)));}

/*calculate*/function Pvcur_prepaid_remain_amount(){_setValue_From_Field('cur_prepaid_remain_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormPrepaidItem')))) ) ;}

/*calculate*/function Pvcur_extra_discount_amount(){_setValue_From_Field('cur_extra_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))) ) ;}

/*calculate*/function Pvwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')));}

/*calculate*/function Pvarap_remain_amount(){_setValue_From_Field('arap_remain_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')));}

/*calculate*/function Pvcur_unpaid_amount(){_setValue_From_Field('cur_unpaid_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvunpaid_amount(){_setValue_From_Field('unpaid_amount', _get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvsum_deduct_amount(){_setValue_From_Field('sum_deduct_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))));}

/*calculate*/function Pvduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Pvdeposit_after_vat(){_setValue_From_Field('deposit_after_vat', _get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_before_vat','DeleteItemFormMaterialItem')))*1.0)));}

/*calculate*/function Pvcur_arap_vat(){_setValue_From_Field('cur_arap_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvprepaid_amount(){_setValue_From_Field('prepaid_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')));}

/*calculate*/function Pvpurchase_discount_amount(){_setValue_From_Field('purchase_discount_amount', _get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))));}

/*calculate*/function Pvnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)));}

/*calculate*/function Pvoutstanding(){_setValue_From_Field('outstanding', _get_Round_Number((((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')))*1.0)-(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))-((_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))*1.0)));}

/*calculate*/function Pvcur_sum_deduct_amount(){_setValue_From_Field('cur_sum_deduct_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))) ) ;}

/*calculate*/function Pvcur_sum_positive_negative_adjust(){_setValue_From_Field('cur_sum_positive_negative_adjust', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))) ) ;}

/*calculate*/function Pvcur_deposit_vat(){_setValue_From_Field('cur_deposit_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('deposit_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvpayment_medium_amount(){_setValue_From_Field('payment_medium_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')));}

/*calculate*/function Pvcur_arap_netamount_before_vat(){_setValue_From_Field('cur_arap_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvsum_unpaid_deduct(){_setValue_From_Field('sum_unpaid_deduct', _get_Round_Number((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem'))) * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))) ) ;}

/*calculate*/function Pvcur_arap_remain_amount(){_setValue_From_Field('cur_arap_remain_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))) ) ;}

/*calculate*/function Pvprepaid_remain_amount(){_setValue_From_Field('prepaid_remain_amount', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormPrepaidItem')));}

/*calculate*/function Pvcur_pay_amount(){_setValue_From_Field('cur_pay_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvcreditnote_amount(){_setValue_From_Field('creditnote_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')));}

/*calculate*/function Pvcur_prepaid_amount(){_setValue_From_Field('cur_prepaid_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))) ) ;}

/*calculate*/function Pvcur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_vat','DeleteItemFormMaterialItem')))*1.0)))) ) ;}

/*calculate*/function Pvsum_arap_pay_amount(){_setValue_From_Field('sum_arap_pay_amount', _get_Round_Number(_get_Summation_Field('arap_pay_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvcur_deposit_before_vat(){_setValue_From_Field('cur_deposit_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('deposit_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvprohibit_vat(){_setValue_From_Field('prohibit_vat', _get_Summation_Field('prohibit_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Pvcur_deposit_after_vat(){_setValue_From_Field('cur_deposit_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvcur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_before_vat','DeleteItemFormMaterialItem')))*1.0)))) ) ;}

/*calculate*/function Pvcur_sum_unpaid_deduct(){_setValue_From_Field('cur_sum_unpaid_deduct', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem'))) * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))) )) ) ;}

/*calculate*/function Pvcur_sum_arap_pay_amount(){_setValue_From_Field('cur_sum_arap_pay_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('arap_pay_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvcur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))) ) ;}

/*calculate*/function Pvdeposit_vat(){_setValue_From_Field('deposit_vat', _get_Round_Number(_get_Summation_Field('deposit_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Pvarap_vat(){_setValue_From_Field('arap_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvcur_payment_fee_amount(){_setValue_From_Field('cur_payment_fee_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * _getValue_From_Field('payment_fee_amount')));}

/*calculate*/function Pvpay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvcur_creditnote_amount(){_setValue_From_Field('cur_creditnote_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))) ) ;}

/*calculate*/function Pvcur_witholdingtax_amount(){_setValue_From_Field('cur_witholdingtax_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))) ) ;}

/*calculate*/function Pvcur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvcur_purchase_discount_amount(){_setValue_From_Field('cur_purchase_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))))) ) ;}

/*calculate*/function Pvcur_outstanding(){_setValue_From_Field('cur_outstanding', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number((((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')))*1.0)-(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('deposit_after_vat','DeleteItemFormMaterialItem')))*1.0)))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))-((_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))*1.0)))) ) ;}

/*calculate*/function Pvsum_positive_negative_adjust(){_setValue_From_Field('sum_positive_negative_adjust', _get_Round_Number((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)));}

/*calculate*/function Pvamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvcur_arap_netamount_after_vat(){_setValue_From_Field('cur_arap_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pvdeposit_before_vat(){_setValue_From_Field('deposit_before_vat', _get_Round_Number(_get_Summation_Field('deposit_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Pvcur_payment_medium_amount(){_setValue_From_Field('cur_payment_medium_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))) ) ;}

/*calculate*/function Pvunclaim_vat(){_setValue_From_Field('unclaim_vat', _get_Summation_Field('unclaim_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Pvclaim_vat(){_setValue_From_Field('claim_vat', _get_Summation_Field('claim_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Pvarap_netamount_before_vat(){_setValue_From_Field('arap_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PvMaterialItemPvMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM_PV( "MaterialItem", _getValue_From_Field('amount'), _getValue_From_Field('vat_value') ));}

/*calculate*/function PvInvoiceItemPvInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function PvCreditNoteItemPvCreditNoteItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((((_get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)))*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function PvCreditNoteItemPvCreditNoteItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function PvWitholdingTaxItemPvWitholdingTaxItempay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(((_getValue_From_Field('pay_amount_before_vat')*1.0)*(1+(_getValue_From_Field('vat_rate')*0.01)))-((_get_Round_Number((_getValue_From_Field('witholdingtax_rate')*0.01)*(_getValue_From_Field('pay_amount_before_vat')*1.0),2))*1.0),2));}

/*calculate*/function PvWitholdingTaxItemPvWitholdingTaxItemwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number((_getValue_From_Field('witholdingtax_rate')*0.01)*(_getValue_From_Field('pay_amount_before_vat')*1.0),2));}

/*calculate*/function PvDepositItemPvDepositItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function PvDepositItemPvDepositItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*calculate*/function PvPrepaidItemPvPrepaidItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function PvPrepaidItemPvPrepaidItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Pvpurchase_discount_amount(); }catch(Exception){}try {Pvarap_netamount_after_vat(); }catch(Exception){}try {Pvcur_arap_netamount_after_vat(); }catch(Exception){}try {Pvwitholdingtax_amount(); }catch(Exception){}try {PvCreditNoteItemPvCreditNoteItemnetamount_before_vat(); }catch(Exception){}try {Pvcur_netamount_after_vat(); }catch(Exception){}try {Pvcur_purchase_discount_amount(); }catch(Exception){}try {Pvcreditnote_amount(); }catch(Exception){}try {Pvcur_creditnote_amount(); }catch(Exception){}try {Pvnetamount_after_vat(); }catch(Exception){}try {Pvcur_witholdingtax_amount(); }catch(Exception){}try {Pvcur_outstanding(); }catch(Exception){}try {Pvsum_unpaid_deduct(); }catch(Exception){}try {Pvcur_sum_deduct_amount(); }catch(Exception){}try {Pvcur_sum_unpaid_deduct(); }catch(Exception){}try {Pvoutstanding(); }catch(Exception){}try {Pvsum_deduct_amount(); }catch(Exception){}try {PvDepositItemPvDepositItemnetamount_before_vat(); }catch(Exception){}try {Pvcur_vat_amount(); }catch(Exception){}try {Pvdeposit_after_vat(); }catch(Exception){}try {PvInvoiceItemPvInvoiceItemnetamount_before_vat(); }catch(Exception){}try {Pvprepaid_amount(); }catch(Exception){}try {Pvcur_deposit_after_vat(); }catch(Exception){}try {Pvcur_amount(); }catch(Exception){}try {Pvextra_discount_amount(); }catch(Exception){}try {PvCreditNoteItemPvCreditNoteItemnetamount_after_vat(); }catch(Exception){}try {PvWitholdingTaxItemPvWitholdingTaxItempay_amount(); }catch(Exception){}try {Pvpayment_medium_amount(); }catch(Exception){}try {Pvcur_deposit_before_vat(); }catch(Exception){}try {Pvamount(); }catch(Exception){}try {Pvcur_sum_arap_pay_amount(); }catch(Exception){}try {Pvduedate(); }catch(Exception){}try {Pvarap_remain_amount(); }catch(Exception){}try {PvPrepaidItemPvPrepaidItemnetamount_before_vat(); }catch(Exception){}try {Pvcur_arap_netamount_before_vat(); }catch(Exception){}try {Pvcur_prepaid_remain_amount(); }catch(Exception){}try {Pvcur_payment_medium_amount(); }catch(Exception){}try {Pvcur_extra_discount_amount(); }catch(Exception){}try {Pvdeposit_vat(); }catch(Exception){}try {Pvcur_arap_remain_amount(); }catch(Exception){}try {Pvsum_positive_negative_adjust(); }catch(Exception){}try {Pvcur_sum_positive_negative_adjust(); }catch(Exception){}try {Pvarap_netamount_before_vat(); }catch(Exception){}try {Pvcur_payment_fee_amount(); }catch(Exception){}try {Pvnetamount_before_vat(); }catch(Exception){}try {Pvcur_deposit_vat(); }catch(Exception){}try {PvDepositItemPvDepositItemvat_amount(); }catch(Exception){}try {Pvsum_arap_pay_amount(); }catch(Exception){}try {Pvpay_amount(); }catch(Exception){}try {Pvprepaid_remain_amount(); }catch(Exception){}try {Pvarap_vat(); }catch(Exception){}try {Pvvat_amount(); }catch(Exception){}try {Pvcur_arap_vat(); }catch(Exception){}try {PvWitholdingTaxItemPvWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}try {Pvdeposit_before_vat(); }catch(Exception){}try {Pvcur_unpaid_amount(); }catch(Exception){}try {PvPrepaidItemPvPrepaidItemvat_amount(); }catch(Exception){}try {Pvunclaim_vat(); }catch(Exception){}try {Pvclaim_vat(); }catch(Exception){}try {PvMaterialItemPvMaterialItemnetamount_after_vat(); }catch(Exception){}try {Pvcur_prepaid_amount(); }catch(Exception){}try {Pvunpaid_amount(); }catch(Exception){}try {Pvprohibit_vat(); }catch(Exception){}try {Pvcur_pay_amount(); }catch(Exception){}try {Pvcur_netamount_before_vat(); }catch(Exception){}}if(field == 'DeleteItemFormPaymentItem.medium_amount'){Pvoutstanding();Pvpayment_medium_amount();Pvcur_outstanding();Pvcur_payment_medium_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Pvcur_extra_discount_amount();Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvextra_discount_amount();Pvcur_outstanding();PvMaterialItemPvMaterialItemnetamount_after_vat();Pvarap_netamount_after_vat();Pvpurchase_discount_amount();Pvnetamount_after_vat();Pvcur_netamount_after_vat();Pvcur_purchase_discount_amount();Pvcur_arap_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Pvvat_amount();Pvcur_arap_vat();Pvcur_vat_amount();Pvarap_vat();}if(field == 'DeleteItemFormMaterialItem.arap_pay_amount'){Pvsum_arap_pay_amount();Pvcur_sum_arap_pay_amount();}if(field == 'updateMaster.txDate'){Pvduedate();}if(field == 'updateMaster.negative_adjust_from_exchangerate'){Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvcur_sum_positive_negative_adjust();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();Pvsum_positive_negative_adjust();}if(field == 'DeleteItemFormInvoiceItem.vat_amount'){PvInvoiceItemPvInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormDepositItem.netamount_after_vat'){PvDepositItemPvDepositItemvat_amount();PvDepositItemPvDepositItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.pay_amount'){Pvcur_pay_amount();Pvpay_amount();}if(field == 'DeleteItemFormCreditNoteItem.vat_amount'){PvCreditNoteItemPvCreditNoteItemnetamount_before_vat();PvCreditNoteItemPvCreditNoteItemnetamount_after_vat();Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcreditnote_amount();Pvcur_sum_unpaid_deduct();Pvcur_creditnote_amount();Pvcur_outstanding();}if(field == 'DeleteItemFormPrepaidItem.remain_amount'){Pvcur_prepaid_remain_amount();Pvprepaid_remain_amount();}if(field == 'updateMaster.negative_adjust_from_other'){Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvcur_sum_positive_negative_adjust();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();Pvsum_positive_negative_adjust();}if(field == 'DeleteItemFormMaterialItem.deposit_after_vat'){Pvsum_deduct_amount();Pvdeposit_after_vat();Pvpurchase_discount_amount();Pvnetamount_after_vat();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_deposit_after_vat();Pvcur_sum_unpaid_deduct();Pvcur_netamount_after_vat();Pvcur_purchase_discount_amount();Pvcur_outstanding();}if(field == 'updateMaster.positive_adjust_from_other'){Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvcur_sum_positive_negative_adjust();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();Pvsum_positive_negative_adjust();}if(field == 'updateMaster.positive_adjust_from_exchangerate'){Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvcur_sum_positive_negative_adjust();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();Pvsum_positive_negative_adjust();}if(field == 'updateMaster.payment_fee_amount'){Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_payment_fee_amount();Pvcur_outstanding();}if(field == 'DeleteItemFormARAPNettingItem.netamount_after_vat'){Pvarap_remain_amount();Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_arap_remain_amount();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){PvInvoiceItemPvInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount_before_vat'){PvWitholdingTaxItemPvWitholdingTaxItempay_amount();PvWitholdingTaxItemPvWitholdingTaxItemwitholdingtax_amount();Pvwitholdingtax_amount();Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_witholdingtax_amount();Pvcur_outstanding();}if(field == 'DeleteItemFormCreditNoteItem.vat_rate'){PvCreditNoteItemPvCreditNoteItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){PvMaterialItemPvMaterialItemnetamount_after_vat();Pvarap_netamount_after_vat();Pvsum_deduct_amount();Pvpurchase_discount_amount();Pvnetamount_after_vat();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_netamount_after_vat();Pvcur_purchase_discount_amount();Pvcur_outstanding();Pvcur_arap_netamount_after_vat();}if(field == 'updateMaster.negative_adjust'){Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvcur_sum_positive_negative_adjust();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();Pvsum_positive_negative_adjust();}if(field == 'DeleteItemFormWitholdingTaxItem.vat_rate'){PvWitholdingTaxItemPvWitholdingTaxItempay_amount();}if(field == 'DeleteItemFormMaterialItem.deposit_before_vat'){Pvnetamount_before_vat();Pvcur_deposit_before_vat();Pvcur_netamount_before_vat();Pvdeposit_before_vat();}if(field == 'DeleteItemFormPrepaidItem.netamount_after_vat'){Pvsum_deduct_amount();Pvprepaid_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_prepaid_amount();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();PvPrepaidItemPvPrepaidItemvat_amount();PvPrepaidItemPvPrepaidItemnetamount_before_vat();}if(field == 'updateMaster.positive_adjust'){Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvcur_sum_positive_negative_adjust();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();Pvsum_positive_negative_adjust();}if(field == 'updateMaster.credit_term'){Pvduedate();}if(field == 'DeleteItemFormInvoiceItem.prohibit_vat'){Pvprohibit_vat();}if(field == 'updateMaster.purchase_discount_value'){Pvsum_deduct_amount();Pvpurchase_discount_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_purchase_discount_amount();Pvcur_outstanding();}if(field == 'updateMaster.exchange_rate'){Pvcur_prepaid_remain_amount();Pvcur_extra_discount_amount();Pvcur_unpaid_amount();Pvcur_arap_vat();Pvcur_sum_deduct_amount();Pvcur_sum_positive_negative_adjust();Pvcur_deposit_vat();Pvcur_arap_netamount_before_vat();Pvcur_arap_remain_amount();Pvcur_pay_amount();Pvcur_prepaid_amount();Pvcur_vat_amount();Pvcur_deposit_before_vat();Pvcur_deposit_after_vat();Pvcur_netamount_before_vat();Pvcur_sum_unpaid_deduct();Pvcur_sum_arap_pay_amount();Pvcur_netamount_after_vat();Pvcur_payment_fee_amount();Pvcur_creditnote_amount();Pvcur_witholdingtax_amount();Pvcur_amount();Pvcur_purchase_discount_amount();Pvcur_outstanding();Pvcur_arap_netamount_after_vat();Pvcur_payment_medium_amount();}if(field == 'updateMaster.extra_discount_value'){Pvcur_extra_discount_amount();Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvextra_discount_amount();Pvcur_outstanding();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Pvnetamount_before_vat();Pvcur_arap_netamount_before_vat();Pvcur_netamount_before_vat();Pvcur_amount();Pvamount();Pvarap_netamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.deposit_vat'){Pvvat_amount();Pvcur_deposit_vat();Pvcur_vat_amount();Pvdeposit_vat();}if(field == 'DeleteItemFormInvoiceItem.unclaim_vat'){Pvunclaim_vat();}if(field == 'DeleteItemFormInvoiceItem.claim_vat'){Pvclaim_vat();}if(field == 'DeleteItemFormMaterialItem.unpaid_amount'){Pvcur_unpaid_amount();Pvunpaid_amount();Pvoutstanding();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_outstanding();}if(field == 'DeleteItemFormPrepaidItem.vat_rate'){PvPrepaidItemPvPrepaidItemvat_amount();PvPrepaidItemPvPrepaidItemnetamount_before_vat();}if(field == 'DeleteItemFormDepositItem.vat_rate'){PvDepositItemPvDepositItemvat_amount();PvDepositItemPvDepositItemnetamount_before_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_rate'){PvWitholdingTaxItemPvWitholdingTaxItempay_amount();PvWitholdingTaxItemPvWitholdingTaxItemwitholdingtax_amount();Pvwitholdingtax_amount();Pvsum_deduct_amount();Pvoutstanding();Pvcur_sum_deduct_amount();Pvsum_unpaid_deduct();Pvcur_sum_unpaid_deduct();Pvcur_witholdingtax_amount();Pvcur_outstanding();} 
 
 try { flushAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPrepaidItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormARAPNettingItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPrepaidItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormARAPNettingItem'); } catch (Exception){ } 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {PvMaterialItemPvMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.amount'){PvMaterialItemPvMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PvMaterialItemPvMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PvInvoiceItemPvInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){PvInvoiceItemPvInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){PvInvoiceItemPvInvoiceItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PvCreditNoteItemPvCreditNoteItemnetamount_before_vat(); }catch(Exception){}try {PvCreditNoteItemPvCreditNoteItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){PvCreditNoteItemPvCreditNoteItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){PvCreditNoteItemPvCreditNoteItemnetamount_before_vat();PvCreditNoteItemPvCreditNoteItemnetamount_after_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {PvWitholdingTaxItemPvWitholdingTaxItempay_amount(); }catch(Exception){}try {PvWitholdingTaxItemPvWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){PvWitholdingTaxItemPvWitholdingTaxItempay_amount();}if(field == 'updateMaster.pay_amount_before_vat'){PvWitholdingTaxItemPvWitholdingTaxItempay_amount();PvWitholdingTaxItemPvWitholdingTaxItemwitholdingtax_amount();}if(field == 'updateMaster.witholdingtax_rate'){PvWitholdingTaxItemPvWitholdingTaxItempay_amount();PvWitholdingTaxItemPvWitholdingTaxItemwitholdingtax_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PvDepositItemPvDepositItemnetamount_before_vat(); }catch(Exception){}try {PvDepositItemPvDepositItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){PvDepositItemPvDepositItemvat_amount();PvDepositItemPvDepositItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){PvDepositItemPvDepositItemvat_amount();PvDepositItemPvDepositItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PvPrepaidItemPvPrepaidItemnetamount_before_vat(); }catch(Exception){}try {PvPrepaidItemPvPrepaidItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){PvPrepaidItemPvPrepaidItemvat_amount();PvPrepaidItemPvPrepaidItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){PvPrepaidItemPvPrepaidItemvat_amount();PvPrepaidItemPvPrepaidItemnetamount_before_vat();} 
 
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
business-documents type=Pv
  standard
    states
    task-list
  business-document name=Pv type=Pv version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_021
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.pv.pv.PvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_029
        attributes class-name=red.inf.pv.pv.PvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=Pv501 type=Pv501 version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=Pv502 type=Pv502 version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.pv.pv.PvInvoiceItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv502 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=PVG type=PVG version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SVG data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=PVS type=PVS version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.pv.pv.PvInvoiceItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv502 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SVS data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=PVC type=PVC version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.pv.pv.PvInvoiceItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv502 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SVS data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=detailOrderNo
          attribute hiddentype=hide name=taxinvoice_txno
          attribute hiddentype=hide name=taxinvoice_txdate
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=customerID
          attribute hiddentype=hide name=customerCode
          attribute hiddentype=hide name=customerName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=detailOrderNo
          attribute hiddentype=hide name=creditnote_txno
          attribute hiddentype=hide name=creditnote_txdate
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=materialID
          attribute hiddentype=hide name=materialCode
          attribute hiddentype=hide name=materialName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=payeeID
          attribute hiddentype=hide name=payeeCode
          attribute hiddentype=hide name=payeeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=PVD type=PVD version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.pv.pv.PvInvoiceItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv502 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SVS data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=PVO type=PVO version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.pv.pv.PvInvoiceItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv502 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SVS data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=vendorID
        attribute hiddentype=hide name=vendorCode
        attribute hiddentype=hide name=vendorName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=unpaid_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=detailOrderNo
          attribute hiddentype=hide name=taxinvoice_txno
          attribute hiddentype=hide name=taxinvoice_txdate
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=customerID
          attribute hiddentype=hide name=customerCode
          attribute hiddentype=hide name=customerName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=detailOrderNo
          attribute hiddentype=hide name=creditnote_txno
          attribute hiddentype=hide name=creditnote_txdate
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=materialID
          attribute hiddentype=hide name=materialCode
          attribute hiddentype=hide name=materialName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=payeeID
          attribute hiddentype=hide name=payeeCode
          attribute hiddentype=hide name=payeeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=PVA type=PVA version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=Sinv501 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=ผู้ขอ fieldname=request_byName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_before_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.pv.pv.PvInvoiceItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv502 data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=SVS data-type=red.inf.pv.pv.PvModel documenttype-from=Sinv item-from=Master
        attribute data-from=vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=vendorName data-to=vendorName data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_From_Sinv
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=vendorName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.pv.pv.PvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.pv.pv.PvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.pv.pv.PvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=unpaid_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=creditnote_amount
        attribute hiddentype=hide name=witholdingtax_amount
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=vendorID
        attribute hiddentype=hide name=vendorCode
        attribute hiddentype=hide name=vendorName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_value
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=unpaid_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=detailOrderNo
          attribute hiddentype=hide name=taxinvoice_txno
          attribute hiddentype=hide name=taxinvoice_txdate
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=customerID
          attribute hiddentype=hide name=customerCode
          attribute hiddentype=hide name=customerName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=detailOrderNo
          attribute hiddentype=hide name=creditnote_txno
          attribute hiddentype=hide name=creditnote_txdate
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=netamount_after_vat
          attribute hiddentype=hide name=witholdingtax_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=materialID
          attribute hiddentype=hide name=materialCode
          attribute hiddentype=hide name=materialName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=payeeID
          attribute hiddentype=hide name=payeeCode
          attribute hiddentype=hide name=payeeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
  business-document name=PV type=PV version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      init-attribute-member businessdocument-from=AP data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=PMR data-type=red.inf.pv.pv.PvModel documenttype-from=Pmr inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
    init-attribute
      init-attribute-member data-type=red.inf.pv.pv.PvModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=exchange_rate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=PV-03 isGroup=false
        attribute data-to=movementtypeName data-type=java.lang.String default-value=โอนเงินระหว่างบัญชีธนาคาร isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=DT-PV-03
        attribute data-to=document_categoryName data-type=java.lang.String default-value=โอนเงินระหว่างบัญชีธนาคาร isGroup=false
        predefine-mappings
          predefine-mapping ⇒ F_31_03_02_Initial_PV_Transfer
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=is_vat process-expression=N
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_021
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_019
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_023
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.pv.pv.PvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_029
        attributes class-name=red.inf.pv.pv.PvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
        attributes class-name=red.inf.pv.pv.PvDistributecostcenterItemModel name=DistributecostcenterItem
    init-attribute
      init-attribute-member businessdocument-from=AP2 data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payee_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_PV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
          predefine-mapping ⇒ GEN_FI_P_PV_initial_fromAP
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=refdetailorderno data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=vat_rate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.pv.pv.PvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AP7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=AP4 data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double isGroup=false process-expression=0
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payee_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_PV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
          predefine-mapping ⇒ GEN_FI_P_PV_initial_fromAP
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.pv.pv.PvPrepaidItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AP7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=AP6 data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payee_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=payee_businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
          predefine-mapping ⇒ GEN_FI_P_PV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_PV_initial_fromAP
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.pv.pv.PvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AP7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=AR1 data-type=red.inf.pv.pv.PvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payer_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=payer_businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payer_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=settlement_status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"settlement_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=is_vat data-type=java.lang.String default-value=Y isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryName data-to=itemcategoryName data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
    init-attribute
      init-attribute-member businessdocument-from=AR5 data-type=red.inf.pv.pv.PvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payer_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=payer_businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_PV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartner_name
          attribute caption=ชื่อผู้รับเงิน fieldname=payer_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ประเภทภาษี fieldname=vat_type
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=is_vat data-type=java.lang.String default-value=Y isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP7 data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-from=prepaid_remain_amount data-to=prepaid_remain_amount data-type=java.lang.Double isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payee_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
          predefine-mapping ⇒ GEN_FI_P_PV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_PV_initial_fromAP
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_InvoiceItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.pv.pv.PvPrepaidItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=refdetailorderno data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AP7")?$ITEM.{"netamount_after_vat"}:0
          attribute data-from=settlement_amount data-to=settlement_amount data-type=java.lang.Double isGroup=false
          attribute data-from=settlement_status data-to=settlement_status data-type=java.lang.String isGroup=false
          attribute data-from=vat_rate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=remain_amount data-to=remain_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP3 data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=prepaid_remain_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payee_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_PV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
          predefine-mapping ⇒ GEN_FI_P_PV_initial_fromAP
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_InvoiceItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.pv.pv.PvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AP7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=NTG data-type=red.inf.pv.pv.PvModel documenttype-from=Ggwnettingtrade inittype=many2one item-from=Master
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_GGW_NETTING_008_INITIAL_PV
        init-attribute-display
          attribute caption=ggwcustomerid fieldname=ggwcustomerid
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attribute caption=ชื่อลูกค้า fieldname=businesspartnerName
          attribute caption=ยอดเงินรายการซื้อ fieldname=buy_amount
          attribute caption=ยอดเงินรายการขาย fieldname=sell_amount
          attributes filter-field=status filter-value=1 name=SellTradeItem
            attribute caption=เลขที่PO fieldname=flow_refdocno
            attribute caption=เลขที่อ้างอิง fieldname=refdocno
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=ราคา fieldname=amount
            attribute caption=ยอดคงค้าง fieldname=unpaid_amount
            attribute caption=ยอดชำระครั้งนี้ fieldname=pay_amount
        attributes data-from=SellTradeItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"unpaid_amount"}-$ITEM.{"pay_amount"}
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-from=refdocno data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP1 data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"payee_businesspartnerCode"}
        attribute data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"payee_businesspartnerName"}
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Pv_Initial_Witholdingtax
          predefine-mapping ⇒ GEN_FI_P_PV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_PV_initial_fromAP
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_PaymentItem
          predefine-mapping ⇒ GEN_FI_INITIAL_PV_InvoiceItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=remark data-type=java.lang.String isGroup=false process-expression=$M.{"refDocNo"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.pv.pv.PvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AP7")?$ITEM.{"netamount_after_vat"}:0
    states
    hidden
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.pv.pv.PvManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.pv.pv.PvPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.pv.pv.PvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.pv.pv.PvARAPNettingItemModel name=ARAPNettingItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
        attributes class-name=red.inf.pv.pv.PvDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pv.pv.PvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.pv.pv.PvSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.pv.pv.PvSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.pv.pv.PvProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.pv.pv.PvCostCenterGLItemModel name=CostCenterGLItem
  business-document name=QPV type=QPV version=1
    validation enable=true end-date=unbound start-date=27/05/2014 suspend=false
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
      attribute-member data-type=red.inf.pv.pv.PvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
        attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.pv.pv.PvManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.pv.pv.PvPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.pv.pv.PvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.pv.pv.PvARAPNettingItemModel name=ARAPNettingItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
        attributes class-name=red.inf.pv.pv.PvDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pv.pv.PvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.pv.pv.PvSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.pv.pv.PvSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.pv.pv.PvProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.pv.pv.PvCostCenterGLItemModel name=CostCenterGLItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pv.pv.PvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.pv.pv.PvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_021
        attributes class-name=red.inf.pv.pv.PvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_019
        attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.pv.pv.PvDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_015
        attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.pv.pv.PvManageInvoiceItemModel name=ManageInvoiceItem
        attributes class-name=red.inf.pv.pv.PvPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.pv.pv.PvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.pv.pv.PvARAPNettingItemModel name=ARAPNettingItem
        attributes class-name=red.inf.pv.pv.PvAttachItemModel name=AttachItem
        attributes class-name=red.inf.pv.pv.PvDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pv.pv.PvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.pv.pv.PvSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.pv.pv.PvSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.pv.pv.PvProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.pv.pv.PvCostCenterGLItemModel name=CostCenterGLItem
    init-attribute
      init-attribute-member businessdocument-from=QPO data-type=red.inf.pv.pv.PvModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=payee_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=request_departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ QPV_P_009_Reference_to_Material_notGroup
          predefine-mapping ⇒ QPV_P_010_Initial_PV_CalMatItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=quantity data-to=used_quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=sopo_price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=netamount_after_vat data-to=unpaid_amount data-type=java.lang.Double isGroup=false
          attribute data-to=auto_ar data-type=java.lang.String default-value=N isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.{"vat_type"}==0?"Y":"N"
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
    init-attribute
      init-attribute-member data-type=red.inf.pv.pv.PvModel
        attribute data-to=exchange_rate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QPV-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QPV-01"
        predefine-mappings
          predefine-mapping ⇒ QPV_P_001_Initial_PV_Transfer
    init-attribute
      init-attribute-member businessdocument-from=QAP data-type=red.inf.pv.pv.PvModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-from=prepaid_remain_amount data-to=prepaid_remain_amount data-type=java.lang.Double isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payee_businesspartnerCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ QPV_P_002_Initial_PV_Witholdingtax
          predefine-mapping ⇒ QPV_P_003_Initial_PV_REFTAX_INV
          predefine-mapping ⇒ QPV_P_004_initial_PV_fromAP
          predefine-mapping ⇒ QPV_P_005_Initial_RV_PREPAIDITEM
          predefine-mapping ⇒ QPV_P_006_Initial_PV_orderMaterialItem
          predefine-mapping ⇒ QPV_P_007_Initial_PV_PaymentItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.pv.pv.PvDepositItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.pv.pv.PvPrepaidItemModel
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_rate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("QAP")?$ITEM.{"netamount_after_vat"}:0
          attribute data-from=remain_amount data-to=remain_amount data-type=java.lang.Double isGroup=false
          attribute data-from=settlement_amount data-to=settlement_amount data-type=java.lang.Double isGroup=false
          attribute data-from=settlement_status data-to=settlement_status data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=refdetailorderno data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=QPTX data-type=red.inf.pv.pv.PvModel documenttype-from=Purchasetaxinvoice inittype=many2one item-from=Master
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_vendorCode data-to=payee_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ QPV_P_011_Initial_PV_fromPTX
          predefine-mapping ⇒ QPV_P_012_Initial_PV_orderMatItem_From_PTX
          predefine-mapping ⇒ QPV_P_007_Initial_PV_PaymentItem
        init-attribute-display
          attribute caption=ชื่อผู้ขายตามใบกำกับภาษี fieldname=taxinvoice_vendorName
          attribute caption=ชื่อผู้ซื้อตามใบกำกับภาษี fieldname=taxinvoice_customerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=pay_status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pv.pv.PvMaterialItemModel
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"tax_netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=auto_ar data-type=java.lang.String default-value=N isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_branch"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.{"is_vat"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorName"}
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Pv_Exchangerate_Item.xml

```
lookup name=Pv
  sent
    attribute-member data-type=red.inf.pv.pv.PvModel
      attribute data-type=java.sql.Date name=txDate process-expression=  value-type=formula
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvOtherpaymentItemModel fill-type=append name=OtherpaymentItem
      attributes class-name=red.inf.pv.pv.PvGLAccountItemModel fill-type=append name=GLAccountItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
        attribute data-type=java.lang.String name=currencyCode process-expression=  value-type=formula
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pv.pv.PvTransportItemModel fill-type=append name=TransportItem
  get
    attribute-member data-type=red.inf.pv.pv.PvModel lookup=$F.{"ExchangerateFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(LASTWORKINGDATE($F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("holidayItem"),"holiday",DATE_SUB(TODATE($P.{"txDate"}),1),$F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("saturday"),$F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("sunday")))}
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvOtherpaymentItemModel fill-type=append name=OtherpaymentItem
      attributes class-name=red.inf.pv.pv.PvGLAccountItemModel fill-type=append name=GLAccountItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel data-from=ExchangeRateItem fill-type=replace name=PaymentItem
        attribute data-type=java.lang.Double name=exchangerate process-expression=($RESULT==null || $RESULT.getProperty("ExchangeRateItem[currencyCode="+$P.{"currencyCode"}+"]")==null)?-1:$RESULT.getProperty("ExchangeRateItem[currencyCode="+$P.{"currencyCode"}+"]").getProperty("sellingrate") value-type=formula
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pv.pv.PvTransportItemModel fill-type=append name=TransportItem
```

### Pv_Exchangerate_Item2.xml

```
lookup name=Pv
  sent
    attribute-member data-type=red.inf.pv.pv.PvModel
      attribute data-type=java.sql.Date name=txDate process-expression=  value-type=formula
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
        attribute data-type=java.lang.String name=currencyCode process-expression=  value-type=formula
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pv.pv.PvTransportItemModel fill-type=append name=TransportItem
  get
    attribute-member data-type=red.inf.pv.pv.PvModel lookup=$F.{"ExchangerateFacade","effectivedate="+red.kernel.util.MyDate.format(LASTWORKINGDATE($F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("holidayItem"),"holiday",DATE_SUB(TODATE($P.{"txDate"}),1),$F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("saturday"),$F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("sunday")))}
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel data-from=ExchangeRateItem fill-type=replace name=PaymentItem
        attribute data-type=java.lang.Double name=exchangerate process-expression=($RESULT==null || $RESULT.getProperty("ExchangeRateItem[currencyCode="+$P.{"currencyCode"}+"]")==null)?-1:$RESULT.getProperty("ExchangeRateItem[currencyCode="+$P.{"currencyCode"}+"]").getProperty("sellingrate") value-type=formula
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pv.pv.PvTransportItemModel fill-type=append name=TransportItem
```

### Pv_Lookup_Chequeno.xml

```
lookup name=Pv
  sent
    attribute-member data-type=red.inf.pv.pv.PvModel
      attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel fill-type=append name=ReferenceTaxInvoiceItem
      attributes class-name=red.inf.pv.pv.PvAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
        attribute data-type=java.lang.String name=paymentmethodCode value-type=const
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvDepositItemModel fill-type=append name=DepositItem
      attributes class-name=red.inf.pv.pv.PvMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
  get
    attribute-member data-type=red.inf.pv.pv.PvModel lookup=QUERYDATA("select b.code as bankbook_no, c.code as chequebook_code, c.name as chequebook_name, if(c.current_no='',c.first_no,concat((c.current_no+1),'')) as cheque_no from paymentmethodpaymentmethod a left join bankbookbankbook b on a.bankbookid=b.id left join chequebookchequebook c on b.id=c.bankbookid where c.is_complete='N' and is_block='N' and c.no_of_cheque > c.cheque_use and a.code='" + $P.getString("paymentmethodCode") + "' order by c.code limit 5","") result-field=null
      attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel fill-type=append name=ReferenceTaxInvoiceItem
      attributes class-name=red.inf.pv.pv.PvAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
        attribute data-type=java.lang.String name=paymedium_code process-expression=$RESULT.getString("cheque_no") value-type=formula
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvDepositItemModel fill-type=append name=DepositItem
      attributes class-name=red.inf.pv.pv.PvMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
```

### Pv_Lookup_Chequeno_new.xml

```
lookup name=Pv title=เลขที่เช็ค
  sent
    attribute-member data-type=red.inf.pv.pv.PvModel
      attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel fill-type=append name=ReferenceTaxInvoiceItem
      attributes class-name=red.inf.pv.pv.PvAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvPrepaidItemModel fill-type=append name=PrepaidItem
      attributes class-name=red.inf.pv.pv.PvClearingItemModel fill-type=append name=ClearingItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
        attribute data-type=java.lang.String default-value=  name=paymedium_booknoCode value-type=const
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvDepositItemModel fill-type=append name=DepositItem
      attributes class-name=red.inf.pv.pv.PvDistributecostcenterItemModel fill-type=append name=DistributecostcenterItem
      attributes class-name=red.inf.pv.pv.PvMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
  get
    attribute-member data-type=red.inf.pv.pv.PvModel lookup=QUERYDATA("select b.cheque_no from chequebookchequebook a,chequebookchequebookchequeitem b where a.id=b.chequebookid and b.status='new' and a.is_complete='N' and a.is_block='N' and a.code='" + $P.getString("paymedium_booknoCode") + "' order by b.cheque_no","") result-field=null
      attributes class-name=red.inf.pv.pv.PvReferenceTaxInvoiceItemModel fill-type=append name=ReferenceTaxInvoiceItem
      attributes class-name=red.inf.pv.pv.PvAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvPrepaidItemModel fill-type=append name=PrepaidItem
      attributes class-name=red.inf.pv.pv.PvClearingItemModel fill-type=append name=ClearingItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
        attribute caption=เลขที่เช็ค data-type=java.lang.String name=paymedium_code order=1 process-expression=$RESULT.getString("cheque_no") show=Y value-type=formula
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvDepositItemModel fill-type=append name=DepositItem
      attributes class-name=red.inf.pv.pv.PvDistributecostcenterItemModel fill-type=append name=DistributecostcenterItem
      attributes class-name=red.inf.pv.pv.PvMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
```

### Pv_Lookup_CreditNote.xml

```
lookup name=Pv
  get
    attribute-member data-type=red.inf.pv.pv.PvModel lookup=$F.{"SinvFacade","txno="+$P.{"flowrefdocno"}}
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvOtherpaymentItemModel fill-type=append name=OtherpaymentItem
      attributes class-name=red.inf.pv.pv.PvGLAccountItemModel fill-type=append name=GLAccountItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel data-from=MaterialItem fill-type=replace name=CreditNoteItem
        attribute data-type=java.lang.Integer name=refdetailorderno process-expression=$P.{"refdetailorderno"} value-type=formula
        attribute data-type=java.lang.Double name=amount process-expression=$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]")==null?"":($RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]").getProperty("after_exchange_netamount_after_vat")-$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]").getProperty("pay_amount")) value-type=formula
        attribute data-type=java.lang.Double default-value=1 name=exchangerate value-type=const
        attribute data-type=java.lang.Double name=after_exchange_amount process-expression=$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]")==null?"":($RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]").getProperty("after_exchange_netamount_after_vat")-$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]").getProperty("pay_amount")) value-type=formula
        attribute data-type=java.lang.String name=materialCode process-expression=$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]").getProperty("materialCode") value-type=formula
        attribute data-type=java.lang.String name=materialName process-expression=$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("MaterialItem[detailorderno="+$P.{"refdetailorderno"}+"]").getProperty("materialName") value-type=formula
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvPrepaidItemModel fill-type=append name=PrepaidItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pv.pv.PvTransportItemModel fill-type=append name=TransportItem
  sent
    attribute-member data-type=red.inf.pv.pv.PvModel
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvOtherpaymentItemModel fill-type=append name=OtherpaymentItem
      attributes class-name=red.inf.pv.pv.PvGLAccountItemModel fill-type=append name=GLAccountItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
        attribute data-type=java.lang.String name=flowrefdoctype process-expression=  value-type=formula
        attribute data-type=java.lang.String name=flowrefdocno process-expression=  value-type=formula
        attribute data-type=java.lang.Integer name=refdetailorderno process-expression=  value-type=formula
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvPrepaidItemModel fill-type=append name=PrepaidItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pv.pv.PvTransportItemModel fill-type=append name=TransportItem
```

### Pv_setCashDiscount.xml

```
lookup name=Pv
  sent
    attribute-member data-type=red.inf.pv.pv.PvModel
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
  get
    attribute-member data-type=red.inf.pv.pv.PvModel
      attribute data-type=java.lang.String name=vendorCode
      attributes class-name=red.inf.pv.pv.PvAPOpenItemModel fill-type=append name=APOpenItem
      attributes class-name=red.inf.pv.pv.PvApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pv.pv.PvPaymentItemModel fill-type=append name=PaymentItem
      attributes class-name=red.inf.pv.pv.PvPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pv.pv.PvAROpenItemModel fill-type=append name=AROpenItem
      attributes class-name=red.inf.pv.pv.PvCreditNoteItemModel fill-type=append name=CreditNoteItem
      attributes class-name=red.inf.pv.pv.PvGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.pv.pv.PvInvoiceItemModel fill-type=append name=InvoiceItem
        attribute data-type=java.lang.String name=materialCode
      attributes class-name=red.inf.pv.pv.PvWitholdingTaxItemModel fill-type=append name=WitholdingTaxItem
      attributes class-name=red.inf.pv.pv.PvVatItemModel fill-type=append name=VatItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`BTNC_01_02_03_Create_PV_From_AR5`, `Create_PV_From_AP_API_GoldxNetting`, `FI_Initial_PvRFD_By_RvCONT`, `FI_Initial_Pv_By_Reservation`, `FI_Initial_Pv_By_ReservationCancel`, `FI_Initial_Pv_By_ReservationCancel_Bail`, `F_31_03_01_Create_PV_from_STM`, `F_31_03_02_Initial_PV_Transfer`, `F_36-06-01-Update_CAP`, `F_36_06_01_Update_CAP`, `F_58_06_05_AssignDistributeprofitcenterPV`, `F_62_02_01_Update_Pv_PaymentItem_Status`, `F_62_02_01_Update_Pv_PaymentItem_Status_Undo`, `GEN_AC_P_AP_003_Update_Pv_ApopenItem`, `GEN_AC_P_GL_016_Update_Pv_Material`, `GEN_AC_P_GL_017_Update_Pv_Payment`, `GEN_AC_P_GL_018_Update_Pv_Witholdingtax`, `GEN_AC_P_GL_019_Update_Pv_GLAccount`, `GEN_AC_P_GL_020_Update_Pv_Difference`, `GEN_FI_INITIAL_PV_InvoiceItem`, `GEN_FI_INITIAL_PV_PaymentItem`, `GEN_FI_M_QP_Update_PV_PaymentItem_Status`, `GEN_FI_M_QP_Update_PV_PaymentItem_Status_undo`, `GEN_FI_PV_AfterCreate`, `GEN_FI_P_FIFO_Payment_to_Material_PV`, `GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV`, `GEN_FI_P_Medium_Update_Pv_Insert_NewMedium`, `GEN_FI_P_Medium_Update_Pv_Remove_OldMedium`, `GEN_FI_P_PV_01_INIT_REFTAX_INV`, `GEN_FI_P_PV_initial_fromAP`, `GEN_FI_P_Pv_001_UpdateAfterExchange`, `GEN_FI_P_Pv_AutoCreate_From_Sinv`, `GEN_FI_P_Pv_Initial_From_Sinv`, `GEN_FI_P_Pv_Initial_Witholdingtax`, `GEN_FI_P_Pv_Update_AfterCreate`, `GEN_FI_P_Pv_Update_MovementType`, `GEN_FI_P_RV_01_INIT_PREPAIDITEM`, `GEN_FI_P_TL_003_Update_Pv_ItemTolerance`, `GEN_FI_P_TL_004_Update_Pv_TotalTolerance`, `GEN_FI_P_Update_status_PaymentItem`, `GEN_FI_P_WT_001_Update_Pv_Witholdingtaxitem`, `GEN_FI_P_autoCreate_PV_by_AP`, `GEN_FI_P_autoCreate_PV_by_AP7`, `GEN_FI_P_orderMaterialItem`, `GEN_FI_Update_AfterUpdate_Create_PV`, `GEN_GGW_Margin_005_CreatePV`, `GEN_GGW_Margin_005_CreatePV_SumValue`, `GEN_GGW_Margin_011_UnApprove_PV`, `GEN_GGW_NETTING_005_CREATEPV`, `GEN_GGW_NETTING_005_CREATEPV_CASHBALANCE`, `GEN_GGW_NETTING_008_INITIAL_PV`, `GEN_GGW_NETTING_010_PV_UPDATE_NTG`, `GEN_GGW_NETTING_012_PV_TOPUP_CASHBALANCE`, `GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD`, `GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD_UNDO`, `GEN_GGW_WEBHOOK_PV`, `GOLDX_TRADE_P_005_PV_ReturnMarginBuy`, `GOLDX_TRADE_P_005_PV_ReturnMarginBuy_undo`, `GOLDX_TRADE_P_007_PV_WITHDRAW_CASHBALANCE`, `GoldTrade_API_P_Netting_UpdatePO`, `NAPP_FI_P_autoCreate_PV_by_AP`, `QPV_P_001_Initial_PV_Transfer`, `QPV_P_002_Initial_PV_Witholdingtax`, `QPV_P_003_Initial_PV_REFTAX_INV`, `QPV_P_004_initial_PV_fromAP`, `QPV_P_005_Initial_RV_PREPAIDITEM`, `QPV_P_006_Initial_PV_orderMaterialItem`, `QPV_P_007_Initial_PV_PaymentItem`, `QPV_P_008_Initial_PV_InvoiceItem`, `QPV_P_009_Reference_to_Material_notGroup`, `QPV_P_010_Initial_PV_CalMatItem`, `QPV_P_011_Initial_PV_fromPTX`, `QPV_P_012_Initial_PV_orderMatItem_From_PTX`, `Update_CreditNoteItemByDocontrol_Consign`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/pv/form/pv/pv/pvpv_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, VENDOR_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.POSTDATE,A.VENDOR_NAME,A.AMOUNT,A.DEBITAMOUNT,A.MEDIUM_AMOUNT FROM  pvpv A , businesspartnerbusinesspartner C, currencycurrency E, branchbranch B, businesspartnerbusinesspartner D WHERE  A.PAYEEID = D.ID AND  A.VENDORID = C.ID AND  A.BRANCHID = B.ID AND  A.CURRENCYID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpv_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, VENDOR_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpv_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvapopenitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvapproveitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvaropenitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvcenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvcenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvcenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvcenteritem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvcreditnoteitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvcreditnoteitem A , meterialmeterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.METERIALID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvcreditnoteitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvcreditnoteitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvglaccountitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvglitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvinvoiceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvinvoiceitem A , materialmaterial B, termofpaymentkeytermofpaymentkey E, currencycurrency C, witholdingtaxwitholdingtax D WHERE  A.WITHOLDINGTAXID = D.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.TERMOFPAYMENTKEYID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvinvoiceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvinvoiceitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvotherpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvotherpaymentitem A , bankbank D, materialmaterial B, bankbookbankbook E, currencycurrency C, bankbank F WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEE_BANKID = F.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.PAYER_BANKBOOKID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvotherpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvotherpaymentitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvpaymentitem A , businesspartnerbusinesspartner C, bankbank B, currencycurrency H, bankbookbankbook E, bankbank D, businesspartnerbusinesspartner F, bankbank G WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEEID = F.ID AND  A.CURRENCYID = H.ID AND  A.PAYERID = C.ID AND  A.CREDITCARDBANKID = B.ID AND  A.PAYEE_BANKID = G.ID AND  A.PAYER_BANKBOOKID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvpaymentitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvprepaiditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvprepaiditem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvprepaiditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvprepaiditem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvprintitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvtransportitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvvatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvvatitem A , vatvat B WHERE  A.VATID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvvatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvvatitem_L.jrxml`

### `WEB-INF/jsp/pv/form/pv/pv/pvpvwitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.pvID  FROM  pvpvwitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/form/pv/pv/pvpvwitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpvwitholdingtaxitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpv_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, VENDOR_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpv_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpv_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, VENDOR_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT
- query: เหมือน `WEB-INF/jsp/pv/form/pv/pv/pvpv_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvapopenitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvapproveitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvaropenitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvcenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvcenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvcenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvcenteritem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvcreditnoteitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvcreditnoteitem A , meterialmeterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.METERIALID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvcreditnoteitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvcreditnoteitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvglaccountitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvglitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvinvoiceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvinvoiceitem A , materialmaterial B, termofpaymentkeytermofpaymentkey E, currencycurrency C, witholdingtaxwitholdingtax D WHERE  A.WITHOLDINGTAXID = D.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.TERMOFPAYMENTKEYID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvinvoiceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvinvoiceitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvotherpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvotherpaymentitem A , bankbank D, materialmaterial B, bankbookbankbook E, currencycurrency C, bankbank F WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEE_BANKID = F.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.PAYER_BANKBOOKID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvotherpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvotherpaymentitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvpaymentitem A , businesspartnerbusinesspartner C, bankbank B, currencycurrency H, bankbookbankbook E, bankbank D, businesspartnerbusinesspartner F, bankbank G WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEEID = F.ID AND  A.CURRENCYID = H.ID AND  A.PAYERID = C.ID AND  A.CREDITCARDBANKID = B.ID AND  A.PAYEE_BANKID = G.ID AND  A.PAYER_BANKBOOKID = E.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvpaymentitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvprepaiditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvprepaiditem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvprepaiditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvprepaiditem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvprintitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvtransportitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvvatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvvatitem A , vatvat B WHERE  A.VATID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvvatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvvatitem_L.jrxml`

### `WEB-INF/jsp/pv/report/pv/pv/pvpvwitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PVID  FROM  pvpvwitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND PVID=$P{masterid}
```

### `WEB-INF/jsp/pv/report/pv/pv/pvpvwitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pv/report/pv/pv/pvpvwitholdingtaxitem_L.jrxml`

