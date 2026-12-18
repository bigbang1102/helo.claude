# Rv — FI-RV / ใบเสร็จรับเงิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | RvFacade |
| โมดูล | AC |
| ตารางหลัก | `rvrv` (UAT ~26 แถว) |
| รุ่นย่อย (businessdocumentextend) | QRV,RV,RVC,RVD,RVG,RVO,RVS,RVT,Rv,Rv406,Rv406N,Rv407,Rv407N,Rv408,Rv408N |
| ใช้ใน BP | API_FI_001_RV, API_SD_003_OUB, GEN_FI_006_RV, QUICK_SD_005_RV, Test_GL_AR, Test_GL_AR2 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `rvrv` (UAT ~26 แถว)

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
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(250) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| postgltype | String | varchar(250) | NO |  |  | ลงบัญชีมือ / postgltype | select |  | opt: postgltype |
| stx_type | String | varchar(64) | NO |  |  | ออกใบกำกับภาษีตาม / stx_type | select |  | opt: stx_type |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  | MUL | วันที่ครบกำหนด / duedate | labelDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | มูลค่าส่วนลดท้ายบิล / extra_discount_value | text |  |  |
| sales_discount_value | String | varchar(64) | NO |  |  | ส่วนลด / sales_discount_value | text |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม(ถูกหัก) / payment_fee_amount | textNumber2p |  |  |
| post_remark | String | text | YES |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL | Y |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_profit | String | varchar(64) | NO |  |  | ปันส่วนรายได้ / distribute_profit | select |  | opt: distribute_profit |
| negative_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนต่างรับชำระขาด(ผูกบัญชีส่วนต่างขาดเกิน) / negative_adjust | textNumber2p |  |  |
| negative_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดจากอัตราแลกเปลี่ยน / negative_adjust_from_exchangerate | textNumber2p |  |  |
| negative_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงลดอื่นๆ / negative_adjust_from_other | textNumber2p |  |  |
| positive_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนต่างรับชำระเกิน(ผูกบัญชีส่วนต่างขาดเกิน) / positive_adjust | textNumber2p |  |  |
| positive_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มจากอัตราแลกเปลี่ยน / positive_adjust_from_exchangerate | textNumber2p |  |  |
| positive_adjust_from_other | Double | decimal(21,5) | YES | 0.00000 |  | ปรับปรุงเพิ่มรายได้อื่น(ผูกบัญชีรายได้) / positive_adjust_from_other | textNumber2p |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บหลังภาษี / arap_netamount_after_vat | textNumber2p |  |  |
| sum_deduct_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมตัดหนี้ / sum_deduct_amount | textNumber2p |  |  |
| sum_arap_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้า / sum_arap_pay_amount | textNumber2p |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับชำระครั้งนี้ / payment_medium_amount | labelNumber2pR |  |  |
| prepaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินชำระก่อนหน้า / prepaid_amount | textNumber2p |  |  |
| outstanding | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / outstanding | labelNumber2pR |  |  |
| creditnote_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดลดหนี้ / creditnote_amount | textNumber2p |  |  |
| sum_positive_negative_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงเพิ่มลดหนี้สุทธิ / sum_positive_negative_adjust | textNumber2p |  |  |
| arap_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหักหนี้เอกสาร AP / arap_remain_amount | textNumber2p |  |  |
| sum_unpaid_deduct | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงเหลือที่ต้องชำระ / sum_unpaid_deduct | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำก่อนภาษี / deposit_before_vat | textNumber2p |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | textNumber2p |  |  |
| sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / sales_discount_amount | textNumber2p |  |  |
| deposit_vat | Double | varchar(64) | NO |  |  | ยอดภาษีเงินมัดจำ / deposit_vat | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO |  |  | ยอดเงินมัดจำหลังภาษี / deposit_after_vat | textNumber2p |  |  |
| arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / arap_netamount_before_vat | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| arap_vat | Double | varchar(64) | NO |  |  | ภาษี / arap_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| prepaid_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้าแล้ว / prepaid_remain_amount | textNumber2p |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p | Y |  |
| cur_arap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บรวมภาษีตามสกุลเงิน / cur_arap_netamount_after_vat | textNumber2p |  |  |
| cur_sum_deduct_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมตัดหนี้ / sum_deduct_amount | textNumber2p |  |  |
| cur_sum_arap_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้า / sum_arap_pay_amount | textNumber2p |  |  |
| cur_payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ตามสกุลเงิน / cur_payment_medium_amount | textNumber2p |  |  |
| cur_prepaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดหนี้เงินทดรอง / sum_arap_pay_amount | textNumber2p |  |  |
| cur_outstanding | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / sum_arap_pay_amount | textNumber2p |  |  |
| cur_creditnote_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดลดหนี้ / sum_arap_pay_amount | textNumber2p |  |  |
| cur_sum_positive_negative_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงเพิ่มลดหนี้สุทธิ / sum_positive_negative_adjust | textNumber2p |  |  |
| cur_arap_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหักหนี้เอกสาร AR / sum_arap_pay_amount | textNumber2p |  |  |
| cur_sum_unpaid_deduct | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงเหลือที่ต้องชำระ / sum_unpaid_deduct | textNumber2p |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงิน / cur_amount | textNumber2p |  |  |
| cur_deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำก่อนภาษีตามสกุลเงิน / cur_deposit_before_vat | textNumber2p |  |  |
| cur_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้างตามสกุลเงิน / cur_unpaid_amount | textNumber2p |  |  |
| cur_sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / sum_arap_pay_amount | textNumber2p |  |  |
| cur_deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดภาษีเงินมัดจำตามสกุลเงิน / cur_deposit_vat | textNumber2p |  |  |
| cur_extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / sum_arap_pay_amount | textNumber2p |  |  |
| cur_deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำรวมภาษีตามสกุลเงิน / cur_deposit_after_vat | textNumber2p |  |  |
| cur_arap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บก่อนภาษีตามสกุลเงิน / cur_arap_netamount_before_vat | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษีตามสกุลเงิน / cur_netamount_before_vat | textNumber2p |  |  |
| cur_arap_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีตามสกุลเงิน / cur_arap_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีตามสกุลเงิน / cur_vat_amount | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บตามสกุลเงิน / cur_netamount_after_vat | textNumber2p |  |  |
| cur_prepaid_remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินทดรองคงเหลือ / sum_arap_pay_amount | textNumber2p |  |  |
| cur_payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียมบริษัทจ่ายเพิ่ม / sum_arap_pay_amount | textNumber2p |  |  |
| cur_witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / sum_arap_pay_amount | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| pos_variablegroupsave | String | varchar(64) | YES |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(64) | YES |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระหนี้ครั้งนี้ / pay_amount | textNumber2p |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(50) | NO |  |  | ProfitCenter / profitcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| payer_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payer_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสผู้ชำระเงิน / payer_businesspartnerCode | labelTextL | Y |  |
| payer_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อผู้ชำระเงิน / payer_businesspartnerName | labelTextL | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COLLECTION_TYPE` varchar(64), `COST_ASSIGNMENT` varchar(64), `DISTRIBUTE_COST` varchar(64), `BUSINESSPARTNER_TAXID` varchar(64), `BUSINESSPARTNER_ADDRESS` text, `BUSINESSPARTNER_CITY` varchar(64), `BUSINESSPARTNER_ZIPCODE` varchar(64), `BUSINESSPARTNER_COUNTRY` varchar(64), `BUSINESSPARTNER_TEL` varchar(64), `CONTACT_ADDRESSBOOK_NAME` varchar(64), `CONTACT_POSITION` varchar(64), `CONTACT_ADDRESSBOOK_ADDRESS` text, `CONTACT_ADDRESSBOOK_TEL` varchar(64), `VAT_BUSINESSPARTNER_NAME` varchar(64), `VAT_BUSINESSPARTNER_TAXID` varchar(64), `VAT_BUSINESSPARTNER_ADDRESS` text, `VAT_BUSINESSPARTNER_CITY` varchar(64), `VAT_BUSINESSPARTNER_ZIPCODE` varchar(64), `VAT_BUSINESSPARTNER_COUNTRY` varchar(64), `VAT_BUSINESSPARTNER_TEL` varchar(64), `VAT_VALUE` varchar(64), `SALEGROUPID` decimal(10,0), `SALEGROUPCODE` varchar(50), `SALEGROUPNAME` varchar(64), `SALEPERSONID` decimal(10,0), `SALEPERSONCODE` varchar(50), `SALEPERSONNAME` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(50), `BUSINESSPARTNERNAME` varchar(64), `VAT_BUSINESSPARTNERID` decimal(10,0), `VAT_BUSINESSPARTNERCODE` varchar(50), `VAT_BUSINESSPARTNERNAME` varchar(64), `PROFIT_ASSIGNMENT` varchar(64), `PRESENT_TONAME` varchar(64), `PRESENT_TOID` decimal(10,0), `PRESENT_TOCODE` varchar(50), `VAT_BUSINESSPARTNER_VATBRANCH` varchar(64), `BUSINESSPARTNER_VATBRANCH` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `CUR_DISCOUNT_AMOUNT` decimal(21,5), `IS_VAT` varchar(64), `CUR_PAY_AMOUNT` decimal(21,5), `BUSINESSPARTNER_TYPE` varchar(64), `EXPORT_TIMESTAMP` timestamp, `EXPORT_STATUS` char(1), `SEND_STATUS` char(1), `dayend_status` char(1), `import_status` char(1), `IMPORT_TIMESTAMP` timestamp, `task_status` char(1), `CUR_PURCHASE_DISCOUNT_AMOUNT` decimal(21,5)

index: UNIQUE PRIMARY(id
) · rv_duedate_idx(DUEDATE
) · rv_flow_refdocno(FLOW_REFDOCNO
) · rv_index_branchname(BRANCHNAME
) · rv_index_createbyname(CREATEBYNAME
) · rv_index_partner(BUSINESSPARTNERNAME
) · rv_index_status(STATUS
) · rv_index_txdate(TXDATE
) · rv_index_txtype(TXTYPE
) · rv_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · rv_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · UNIQUE rvrv_UIL(TXNO
)

### MaterialItem — `rvrvmaterialitem` (UAT ~29 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| vat_businesspartner_name | String | varchar(64) | YES |  |  | ชื่อลูกหนี้/เจ้าหนี้ / vat_businesspartner_name | labelText |  |  |
| vat_businesspartner_taxid | String | varchar(64) | YES |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | labelText |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | labelText |  |  |
| vat_businesspartner_address | String | varchar(64) | NO |  |  | ที่อยู่ลูกค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | YES |  |  | จังหวัด / vat_businesspartner_city | labelText |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | YES |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | labelText |  |  |
| vat_businesspartner_country | String | varchar(64) | YES |  |  | ประเทศ / vat_businesspartner_country | labelText |  |  |
| vat_businesspartner_tel | String | varchar(64) | YES |  |  | เบอร์โทร / vat_businesspartner_tel | labelText |  |  |
| so_cost_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่ายต้นทุนSO / so_cost_pay_amount | eba_labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| so_unpaid_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนSOคงค้าง / so_unpaid_cost_amount | eba_labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | textNumber2p |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระหนี้ครั้งนี้ / pay_amount | textNumber2p |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปรับปรุงหนี้ / adjust_amount | eba_labelNumber2pR |  |  |
| netamount_before_adjust | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนปรับปรุงหนี้ / netamount_before_adjust | eba_labelNumber2pR |  |  |
| is_vat | String | varchar(64) | NO |  |  | ตรวจสอบการสร้างใบกำกับ / is_vat | select |  | opt: is_vat |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| auto_ap | String | varchar(64) | NO |  |  | auto ตั้งเจ้าหนี้ / auto_ap | select |  | opt: auto_ap |
| used_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ใช้ / used_quantity | eba_labelNumber2pR |  |  |
| sopo_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย SO/PO / sopo_price_per_unit | eba_labelNumber2pR |  |  |
| arap_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้า / arap_pay_amount | eba_labelNumber2pR |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำก่อนภาษี / deposit_before_vat | textNumber2p |  |  |
| deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดภาษีเงินมัดจำ / deposit_vat | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำหลังภาษี / deposit_after_vat | textNumber2p |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ชื่อลูกค้าตามใบกำกับภาษี / vat_businesspartner | labelText |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · RV_Material(MATERIALCODE
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
) · idx_rvmat_flow_rvid(FLOW_REFDOCNO
,RVID
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · rvmaterialitem_materialid_idx(MATERIALID
)

### InvoiceItem — `rvrvinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีขาย / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `CUSTOMER_VATBRANCH` varchar(64), `TAXINVOICE_VENDOR_VATBRANCH` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### CreditNoteItem — `rvrvcreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText |  |  |
| creditnote_txdate | Date | date | NO |  |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p | Y |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
) · rvcreditnoteitem_detailorderno_idx(DETAILORDERNO
) · rvcreditnoteitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvcreditnoteitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvcreditnoteitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### PaymentItem — `rvrvpaymentitem` (UAT ~22 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ชำระ / medium_amount | eba_labelNumber2pR |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งรับในนาม / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| receivemethodCode | String | varchar(64) | NO |  |  | รับชำระโดย / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| cheque_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cheque_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / cheque_bookno | labelText |  |  |
| cheque_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### WitholdingTaxItem — `rvrvwitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | NO |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | labelText |  |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จะคำนวณภาษี / pay_amount_before_vat | eba_labelNumber2pR |  |  |
| witholdingtax_rate | String | varchar(64) | NO |  |  | อัตราภาษีที่หัก / witholdingtax_rate | labelText |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p | Y |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtax_vendorCode | String | varchar(64) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก / witholdingtax_vendor | labelText | Y |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| witholdingtax_customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtax_customerCode | String | varchar(64) | NO |  |  | ผู้มีหน้าที่หัก / witholdingtax_customer | labelText | Y |  |
| witholdingtax_customerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taxtypeCode | String | varchar(64) | NO |  |  | หมวดภาษีหักณ ที่จ่าย / taxtype | labelText | Y |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ภาษีที่หักณ.ที่จ่าย / witholdingtax | labelText | Y |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### DepositItem — `rvrvdeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีขาย / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `FLOW_REFDETAILORDERNO` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### ReferenceTaxInvoiceItem — `rvrvreferencetaxinvoiceitem` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีขาย / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| unpaid_amount | String | varchar(64) | NO |  |  | ยอดคงค้าง / unpaid_amount | textNumber2p |  |  |
| pay_amount | String | varchar(64) | NO |  |  | ยอดตัดชำระหนี้ครั้งนี้ / pay_amount | textNumber2p |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะยอดชำระครั้งนี้ / pay_status | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · rvreferencetaxinvoiceitem_detailorderno_idx(DETAILORDERNO
) · rvrvreferencetaxinvoiceitem_RVID_idx(RVID
)

### PrepaidItem — `rvrvprepaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · rvprepaiditem_detailorderno_idx(DETAILORDERNO
)

### ClearingItem — `rvrvclearingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### CLRItem — `rvrvclritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีขาย / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| unpaid_amount | String | varchar(64) | NO |  |  | ยอดคงค้าง / unpaid_amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| clr_amount | String | varchar(64) | NO |  |  | ยอดจ่ายการวางบิล / clr_amount | labelText |  |  |
| clr_status | Integer | decimal(10,0) | NO | 0 |  | สถานะยอดจ่ายการวางบิล / clr_status | eba_labelNumberR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
) · rvclritem_detailorderno_idx(DETAILORDERNO
) · rvclritem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvclritem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvclritem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### BillingItem — `rvrvbillingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(64) | NO |  |  | รายการ / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### ARAPNettingItem — `rvrvarapnettingitem` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสาร / flow_refdocdate | labelDate |  |  |
| flow_refdocno | String | varchar(64) | YES |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL | Y |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บสุทธิ / netamount_after_vat | textNumber2p |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `DRAMOUNT` decimal(21,5), `GLACCOUNTCODE` varchar(250), `DESCRIPTION` varchar(250), `GLACCOUNTID` decimal(10,0), `GLACCOUNTNAME` varchar(250), `CRAMOUNT` decimal(21,5)

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### AttachItem — `rvrvattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `ATTACH_FILE` varchar(64), `ATTACH_DATE` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### GLAccountItem — `rvrvglaccountitem` (UAT ~127 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `ATTACHFILETYPECODE` varchar(250), `ATTACHFILETYPEID` decimal(10,0), `ATTACHFILETYPENAME` varchar(250), `ATTACHFILE` varchar(250)

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### SubLedgerItem — `rvrvsubledgeritem` (UAT ~16 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ชื่อลูกค้าตามใบกำกับภาษี / vat_businesspartner | labelText |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `REFDETAILORDERNO` decimal(10,0), `DR` varchar(80), `SPECIALLEDGERCODE` varchar(250), `SPECIALLEDGERID` decimal(10,0), `CR` varchar(80), `SPECIALLEDGERVIEW` varchar(250), `DESCRIPTION` varchar(250), `SPECIALLEDGERNAME` varchar(250)

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### SpecialLedgerItem — `rvrvspecialledgeritem` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(64) | NO |  |  | DR / dr | labelText |  |  |
| cr | String | varchar(64) | NO |  |  | CR / cr | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| specialledgerview | String | varchar(64) | NO |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(64) | NO |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `MATERIALID` decimal(10,0), `ITEMCATEGORYID` decimal(10,0), `FLOW_REFDOCDATE` date, `FLOW_REFDOCNO` varchar(250), `REMAIN_AMOUNT` decimal(21,5), `REFDOCNO` varchar(50), `ITEMCATEGORYCODE` varchar(250), `REMARK` varchar(250), `FLOW_REFDOCTYPE` varchar(30), `NETAMOUNT_AFTER_VAT` decimal(21,5), `ITEMCATEGORYNAME` varchar(250), `BUSINESSPARTNERID` decimal(10,0), `MATERIALCODE` varchar(250), `MATERIALNAME` varchar(250), `BUSINESSPARTNERCODE` varchar(250), `BUSINESSPARTNERNAME` varchar(250)

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### ProfitCenterGLItem — `rvrvprofitcenterglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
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
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `VAT_BUSINESSPARTNERID` decimal(10,0), `VAT_BUSINESSPARTNERNAME` varchar(250), `INTERNAL_REFDOCTYPE` varchar(30), `VAT_BUSINESSPARTNERCODE` varchar(250), `INTERNAL_REFDOCNO` varchar(50)

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

### CostCenterGLItem — `rvrvcostcenterglitem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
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
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `PROFITCENTERVIEWCODE` varchar(250), `PROFITCENTERVIEWNAME` varchar(250), `PROFITCENTERHIERARCHY1NAME` varchar(250), `PROFITCENTERID` decimal(10,0), `PROFITCENTERNAME` varchar(250), `PROFITCENTERVIEWID` decimal(10,0), `PROFITCENTERHIERARCHY1CODE` varchar(250), `PROFITCENTERHIERARCHY1ID` decimal(10,0), `PROFITCENTERCODE` varchar(250)

index: UNIQUE PRIMARY(RVID
,DETAILORDERNO
) · UNIQUE RV_UIL(RVID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Rvcur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)-(_getValue_From_Field('deposit_vat')*1.0)))) ) ;}

/*calculate*/function Rvcur_prepaid_amount(){_setValue_From_Field('cur_prepaid_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))) ) ;}

/*calculate*/function Rvsum_arap_pay_amount(){_setValue_From_Field('sum_arap_pay_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')));}

/*calculate*/function Rvcur_sales_discount_amount(){_setValue_From_Field('cur_sales_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))))) ) ;}

/*calculate*/function Rvcur_deposit_before_vat(){_setValue_From_Field('cur_deposit_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * _getValue_From_Field('deposit_before_vat')) ) ;}

/*calculate*/function Rvvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)-(_getValue_From_Field('deposit_vat')*1.0)));}

/*calculate*/function Rvsales_discount_amount(){_setValue_From_Field('sales_discount_amount', _get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))));}

/*calculate*/function Rvcur_prepaid_remain_amount(){_setValue_From_Field('cur_prepaid_remain_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormPrepaidItem')))) ) ;}

/*calculate*/function Rvcur_extra_discount_amount(){_setValue_From_Field('cur_extra_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))) ) ;}

/*calculate*/function Rvcur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)-(_getValue_From_Field('deposit_before_vat')*1.0)))) ) ;}

/*calculate*/function Rvcur_deposit_after_vat(){_setValue_From_Field('cur_deposit_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * _getValue_From_Field('deposit_after_vat')) ) ;}

/*calculate*/function Rvwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')));}

/*calculate*/function Rvcur_sum_unpaid_deduct(){_setValue_From_Field('cur_sum_unpaid_deduct', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem'))) * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))) )) ) ;}

/*calculate*/function Rvarap_remain_amount(){_setValue_From_Field('arap_remain_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')));}

/*calculate*/function Rvcur_sum_arap_pay_amount(){_setValue_From_Field('cur_sum_arap_pay_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))) ) ;}

/*calculate*/function Rvcur_unpaid_amount(){_setValue_From_Field('cur_unpaid_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Rvcur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Rvunpaid_amount(){_setValue_From_Field('unpaid_amount', _get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Rvsum_deduct_amount(){_setValue_From_Field('sum_deduct_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))));}

/*calculate*/function Rvduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Rvnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)-(_getValue_From_Field('deposit_before_vat')*1.0)));}

/*calculate*/function Rvcur_arap_vat(){_setValue_From_Field('cur_arap_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Rvextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Rvcur_payment_fee_amount(){_setValue_From_Field('cur_payment_fee_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * _getValue_From_Field('payment_fee_amount')));}

/*calculate*/function Rvarap_vat(){_setValue_From_Field('arap_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Rvpay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Rvprepaid_amount(){_setValue_From_Field('prepaid_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')));}

/*calculate*/function Rvcur_creditnote_amount(){_setValue_From_Field('cur_creditnote_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))) ) ;}

/*calculate*/function Rvcur_witholdingtax_amount(){_setValue_From_Field('cur_witholdingtax_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))) ) ;}

/*calculate*/function Rvcur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Rvcur_outstanding(){_setValue_From_Field('cur_outstanding', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number((((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')))*1.0)-(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)+(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))-((_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))*1.0)))) ) ;}

/*calculate*/function Rvnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Rvcur_sum_positive_negative_adjust(){_setValue_From_Field('cur_sum_positive_negative_adjust', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))) ) ;}

/*calculate*/function Rvamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Rvsum_positive_negative_adjust(){_setValue_From_Field('sum_positive_negative_adjust', _get_Round_Number((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)));}

/*calculate*/function Rvoutstanding(){_setValue_From_Field('outstanding', _get_Round_Number((((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem')))*1.0)-(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)+(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))-((_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))*1.0)));}

/*calculate*/function Rvcur_sum_deduct_amount(){_setValue_From_Field('cur_sum_deduct_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))) ) ;}

/*calculate*/function Rvcur_arap_netamount_after_vat(){_setValue_From_Field('cur_arap_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * _getValue_From_Field('arap_netamount_after_vat')) ) ;}

/*calculate*/function Rvcur_deposit_vat(){_setValue_From_Field('cur_deposit_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * _getValue_From_Field('deposit_vat')) ) ;}

/*calculate*/function Rvcur_payment_medium_amount(){_setValue_From_Field('cur_payment_medium_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))) ) ;}

/*calculate*/function Rvpayment_medium_amount(){_setValue_From_Field('payment_medium_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')));}

/*calculate*/function Rvcur_arap_netamount_before_vat(){_setValue_From_Field('cur_arap_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Rvcur_arap_remain_amount(){_setValue_From_Field('cur_arap_remain_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))) ) ;}

/*calculate*/function Rvsum_unpaid_deduct(){_setValue_From_Field('sum_unpaid_deduct', _get_Round_Number((_get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormMaterialItem'))) * (_get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormPrepaidItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')))*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0)+((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)+((_get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))))))*1.0)+((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARAPNettingItem')))*1.0)+( (-1.0)*((_getValue_From_Field('positive_adjust')*1.0) - (_getValue_From_Field('negative_adjust')*1.0) + (_getValue_From_Field('positive_adjust_from_exchangerate')*1.0) - (_getValue_From_Field('negative_adjust_from_exchangerate')*1.0) + (_getValue_From_Field('positive_adjust_from_other')*1.0) - (_getValue_From_Field('negative_adjust_from_other')*1.0)))))) ) ;}

/*calculate*/function Rvprepaid_remain_amount(){_setValue_From_Field('prepaid_remain_amount', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormPrepaidItem')));}

/*calculate*/function Rvcreditnote_amount(){_setValue_From_Field('creditnote_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormCreditNoteItem')));}

/*calculate*/function Rvarap_netamount_before_vat(){_setValue_From_Field('arap_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function RvMaterialItemRvMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM_PV( "MaterialItem", _getValue_From_Field('amount'), _getValue_From_Field('vat_value') ));}

/*calculate*/function RvInvoiceItemRvInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function RvCreditNoteItemRvCreditNoteItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function RvCreditNoteItemRvCreditNoteItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*calculate*/function RvWitholdingTaxItemRvWitholdingTaxItemwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number((_getValue_From_Field('witholdingtax_rate')*0.01)*(_getValue_From_Field('pay_amount_before_vat')*1.0),2));}

/*calculate*/function RvDepositItemRvDepositItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function RvDepositItemRvDepositItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*calculate*/function RvPrepaidItemRvPrepaidItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function RvPrepaidItemRvPrepaidItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*calculate*/function RvBillingItemRvBillingItemorder_unitID(){_setValue_From_Field('order_unitID', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function RvBillingItemRvBillingItemvat_value(){_setValue_From_Field('vat_value', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")<0)?((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).substr(0,((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function RvBillingItemRvBillingItemorder_unitName(){_setValue_From_Field('order_unitName', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function RvBillingItemRvBillingItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?((_getValue_From_Field('amount')*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")<0)?((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)):(((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).substr(0,((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")))*1.0))))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")<0)?((_getValue_From_Field('amount')*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")<0)?((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)):(((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).substr(0,((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")))*1.0))))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)):(((_getValue_From_Field('amount')*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")<0)?((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)):(((_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).substr(0,((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")))*1.0))))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).substr(0,((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")))*1.0))))));}

/*calculate*/function RvBillingItemRvBillingItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")<0)?((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")<0)?((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).substr(0,((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")))*0.01)))))*1.0)*((((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).substr(0,((_get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):((_getValue_From_Field('netamount_before_vat')*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))).indexOf("%")))*0.01)))));}

/*calculate*/function RvBillingItemRvBillingItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function RvBillingItemRvBillingItemorder_unitCode(){_setValue_From_Field('order_unitCode', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Rvcur_sum_deduct_amount(); }catch(Exception){}try {Rvcur_outstanding(); }catch(Exception){}try {Rvcur_sum_unpaid_deduct(); }catch(Exception){}try {Rvoutstanding(); }catch(Exception){}try {Rvsum_unpaid_deduct(); }catch(Exception){}try {Rvsum_deduct_amount(); }catch(Exception){}try {RvBillingItemRvBillingItemdiscount_amount(); }catch(Exception){}try {RvBillingItemRvBillingItemnetamount_before_vat(); }catch(Exception){}try {Rvcur_netamount_after_vat(); }catch(Exception){}try {RvBillingItemRvBillingItemvat_value(); }catch(Exception){}try {Rvwitholdingtax_amount(); }catch(Exception){}try {Rvcur_witholdingtax_amount(); }catch(Exception){}try {Rvcur_sales_discount_amount(); }catch(Exception){}try {Rvnetamount_after_vat(); }catch(Exception){}try {Rvsales_discount_amount(); }catch(Exception){}try {Rvcur_extra_discount_amount(); }catch(Exception){}try {Rvcur_unpaid_amount(); }catch(Exception){}try {Rvcur_payment_fee_amount(); }catch(Exception){}try {Rvextra_discount_amount(); }catch(Exception){}try {RvBillingItemRvBillingItemorder_unitID(); }catch(Exception){}try {Rvprepaid_remain_amount(); }catch(Exception){}try {Rvarap_remain_amount(); }catch(Exception){}try {Rvcur_sum_arap_pay_amount(); }catch(Exception){}try {RvPrepaidItemRvPrepaidItemnetamount_before_vat(); }catch(Exception){}try {Rvarap_netamount_before_vat(); }catch(Exception){}try {RvPrepaidItemRvPrepaidItemvat_amount(); }catch(Exception){}try {Rvvat_amount(); }catch(Exception){}try {RvCreditNoteItemRvCreditNoteItemnetamount_before_vat(); }catch(Exception){}try {Rvcur_creditnote_amount(); }catch(Exception){}try {Rvcur_deposit_vat(); }catch(Exception){}try {RvCreditNoteItemRvCreditNoteItemvat_amount(); }catch(Exception){}try {Rvcur_vat_amount(); }catch(Exception){}try {Rvcur_arap_netamount_before_vat(); }catch(Exception){}try {RvInvoiceItemRvInvoiceItemnetamount_before_vat(); }catch(Exception){}try {Rvsum_positive_negative_adjust(); }catch(Exception){}try {RvBillingItemRvBillingItemnetamount_after_vat(); }catch(Exception){}try {Rvnetamount_before_vat(); }catch(Exception){}try {Rvcur_arap_vat(); }catch(Exception){}try {Rvcur_prepaid_amount(); }catch(Exception){}try {Rvprepaid_amount(); }catch(Exception){}try {Rvcreditnote_amount(); }catch(Exception){}try {Rvamount(); }catch(Exception){}try {Rvcur_prepaid_remain_amount(); }catch(Exception){}try {Rvcur_deposit_before_vat(); }catch(Exception){}try {Rvpay_amount(); }catch(Exception){}try {RvWitholdingTaxItemRvWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}try {Rvcur_arap_remain_amount(); }catch(Exception){}try {Rvsum_arap_pay_amount(); }catch(Exception){}try {RvBillingItemRvBillingItemorder_unitName(); }catch(Exception){}try {Rvpayment_medium_amount(); }catch(Exception){}try {Rvcur_sum_positive_negative_adjust(); }catch(Exception){}try {RvBillingItemRvBillingItemorder_unitCode(); }catch(Exception){}try {Rvduedate(); }catch(Exception){}try {Rvcur_deposit_after_vat(); }catch(Exception){}try {Rvunpaid_amount(); }catch(Exception){}try {Rvcur_payment_medium_amount(); }catch(Exception){}try {Rvarap_vat(); }catch(Exception){}try {RvMaterialItemRvMaterialItemnetamount_after_vat(); }catch(Exception){}try {Rvcur_arap_netamount_after_vat(); }catch(Exception){}try {RvDepositItemRvDepositItemnetamount_before_vat(); }catch(Exception){}try {RvDepositItemRvDepositItemvat_amount(); }catch(Exception){}try {Rvcur_netamount_before_vat(); }catch(Exception){}try {Rvcur_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Rvcur_vat_amount();Rvvat_amount();Rvcur_arap_vat();Rvarap_vat();}if(field == 'DeleteItemFormPaymentItem.medium_amount'){Rvsum_arap_pay_amount();Rvcur_sum_arap_pay_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_payment_medium_amount();Rvpayment_medium_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Rvcur_extra_discount_amount();Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvextra_discount_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();RvMaterialItemRvMaterialItemnetamount_after_vat();Rvcur_sales_discount_amount();Rvsales_discount_amount();Rvcur_netamount_after_vat();Rvnetamount_after_vat();}if(field == 'updateMaster.txDate'){Rvduedate();}if(field == 'updateMaster.arap_netamount_after_vat'){Rvcur_arap_netamount_after_vat();}if(field == 'updateMaster.negative_adjust_from_exchangerate'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_outstanding();Rvcur_sum_positive_negative_adjust();Rvsum_positive_negative_adjust();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormInvoiceItem.vat_amount'){RvInvoiceItemRvInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormDepositItem.netamount_after_vat'){RvDepositItemRvDepositItemvat_amount();RvDepositItemRvDepositItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.pay_amount'){Rvpay_amount();}if(field == 'DeleteItemFormPrepaidItem.remain_amount'){Rvcur_prepaid_remain_amount();Rvprepaid_remain_amount();}if(field == 'updateMaster.negative_adjust_from_other'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_outstanding();Rvcur_sum_positive_negative_adjust();Rvsum_positive_negative_adjust();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'updateMaster.positive_adjust_from_other'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_outstanding();Rvcur_sum_positive_negative_adjust();Rvsum_positive_negative_adjust();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'updateMaster.deposit_before_vat'){Rvcur_deposit_before_vat();Rvcur_netamount_before_vat();Rvnetamount_before_vat();}if(field == 'updateMaster.positive_adjust_from_exchangerate'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_outstanding();Rvcur_sum_positive_negative_adjust();Rvsum_positive_negative_adjust();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormBillingItem.discount_value'){RvBillingItemRvBillingItemnetamount_after_vat();}if(field == 'updateMaster.payment_fee_amount'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_payment_fee_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormARAPNettingItem.netamount_after_vat'){Rvcur_sum_unpaid_deduct();Rvarap_remain_amount();Rvsum_deduct_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvcur_arap_remain_amount();Rvsum_unpaid_deduct();}if(field == 'updateMaster.sales_discount_value'){Rvcur_sales_discount_amount();Rvsales_discount_amount();Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormBillingItem.amount'){RvBillingItemRvBillingItemdiscount_amount();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){RvInvoiceItemRvInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormBillingItem.price_per_unit'){RvBillingItemRvBillingItemorder_unitID();RvBillingItemRvBillingItemorder_unitName();RvBillingItemRvBillingItemnetamount_after_vat();RvBillingItemRvBillingItemorder_unitCode();}if(field == 'updateMaster.deposit_after_vat'){Rvcur_deposit_after_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount_before_vat'){RvWitholdingTaxItemRvWitholdingTaxItemwitholdingtax_amount();Rvwitholdingtax_amount();Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_witholdingtax_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormCreditNoteItem.vat_rate'){RvCreditNoteItemRvCreditNoteItemvat_amount();RvCreditNoteItemRvCreditNoteItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){RvMaterialItemRvMaterialItemnetamount_after_vat();Rvcur_sales_discount_amount();Rvsales_discount_amount();Rvcur_sum_unpaid_deduct();Rvcur_netamount_after_vat();Rvsum_deduct_amount();Rvcur_outstanding();Rvnetamount_after_vat();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'updateMaster.negative_adjust'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_outstanding();Rvcur_sum_positive_negative_adjust();Rvsum_positive_negative_adjust();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormBillingItem.quantity'){RvBillingItemRvBillingItemorder_unitID();RvBillingItemRvBillingItemorder_unitName();RvBillingItemRvBillingItemnetamount_after_vat();RvBillingItemRvBillingItemorder_unitCode();}if(field == 'DeleteItemFormPrepaidItem.netamount_after_vat'){Rvcur_prepaid_amount();Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvprepaid_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();RvPrepaidItemRvPrepaidItemvat_amount();RvPrepaidItemRvPrepaidItemnetamount_before_vat();}if(field == 'updateMaster.positive_adjust'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_outstanding();Rvcur_sum_positive_negative_adjust();Rvsum_positive_negative_adjust();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'updateMaster.credit_term'){Rvduedate();}if(field == 'updateMaster.exchange_rate'){Rvcur_vat_amount();Rvcur_prepaid_amount();Rvcur_sales_discount_amount();Rvcur_deposit_before_vat();Rvcur_prepaid_remain_amount();Rvcur_extra_discount_amount();Rvcur_netamount_before_vat();Rvcur_deposit_after_vat();Rvcur_sum_unpaid_deduct();Rvcur_sum_arap_pay_amount();Rvcur_unpaid_amount();Rvcur_netamount_after_vat();Rvcur_arap_vat();Rvcur_payment_fee_amount();Rvcur_creditnote_amount();Rvcur_witholdingtax_amount();Rvcur_amount();Rvcur_outstanding();Rvcur_sum_positive_negative_adjust();Rvcur_sum_deduct_amount();Rvcur_arap_netamount_after_vat();Rvcur_deposit_vat();Rvcur_payment_medium_amount();Rvcur_arap_netamount_before_vat();Rvcur_arap_remain_amount();}if(field == 'DeleteItemFormBillingItem.extra_discount_amount'){RvBillingItemRvBillingItemdiscount_amount();}if(field == 'updateMaster.extra_discount_value'){Rvcur_extra_discount_amount();Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvextra_discount_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Rvcur_netamount_before_vat();Rvnetamount_before_vat();Rvcur_amount();Rvamount();Rvcur_arap_netamount_before_vat();Rvarap_netamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.unpaid_amount'){Rvcur_sum_unpaid_deduct();Rvcur_unpaid_amount();Rvunpaid_amount();Rvcur_outstanding();Rvoutstanding();Rvsum_unpaid_deduct();}if(field == 'DeleteItemFormPrepaidItem.vat_rate'){RvPrepaidItemRvPrepaidItemvat_amount();RvPrepaidItemRvPrepaidItemnetamount_before_vat();}if(field == 'DeleteItemFormCreditNoteItem.netamount_after_vat'){Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_creditnote_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();Rvcreditnote_amount();RvCreditNoteItemRvCreditNoteItemvat_amount();RvCreditNoteItemRvCreditNoteItemnetamount_before_vat();}if(field == 'DeleteItemFormBillingItem.vat_amount'){RvBillingItemRvBillingItemvat_value();RvBillingItemRvBillingItemdiscount_amount();RvBillingItemRvBillingItemnetamount_before_vat();}if(field == 'updateMaster.deposit_vat'){Rvcur_vat_amount();Rvvat_amount();Rvcur_deposit_vat();}if(field == 'DeleteItemFormDepositItem.vat_rate'){RvDepositItemRvDepositItemvat_amount();RvDepositItemRvDepositItemnetamount_before_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_rate'){RvWitholdingTaxItemRvWitholdingTaxItemwitholdingtax_amount();Rvwitholdingtax_amount();Rvcur_sum_unpaid_deduct();Rvsum_deduct_amount();Rvcur_witholdingtax_amount();Rvcur_outstanding();Rvoutstanding();Rvcur_sum_deduct_amount();Rvsum_unpaid_deduct();} 
 
 try { flushAllField('DeleteItemFormBillingItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPrepaidItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormARAPNettingItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormBillingItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {RvMaterialItemRvMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.amount'){RvMaterialItemRvMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){RvMaterialItemRvMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {RvInvoiceItemRvInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){RvInvoiceItemRvInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){RvInvoiceItemRvInvoiceItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {RvCreditNoteItemRvCreditNoteItemnetamount_before_vat(); }catch(Exception){}try {RvCreditNoteItemRvCreditNoteItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){RvCreditNoteItemRvCreditNoteItemvat_amount();RvCreditNoteItemRvCreditNoteItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){RvCreditNoteItemRvCreditNoteItemvat_amount();RvCreditNoteItemRvCreditNoteItemnetamount_before_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {RvWitholdingTaxItemRvWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}}if(field == 'updateMaster.pay_amount_before_vat'){RvWitholdingTaxItemRvWitholdingTaxItemwitholdingtax_amount();}if(field == 'updateMaster.witholdingtax_rate'){RvWitholdingTaxItemRvWitholdingTaxItemwitholdingtax_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {RvDepositItemRvDepositItemnetamount_before_vat(); }catch(Exception){}try {RvDepositItemRvDepositItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){RvDepositItemRvDepositItemvat_amount();RvDepositItemRvDepositItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){RvDepositItemRvDepositItemvat_amount();RvDepositItemRvDepositItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {RvPrepaidItemRvPrepaidItemnetamount_before_vat(); }catch(Exception){}try {RvPrepaidItemRvPrepaidItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){RvPrepaidItemRvPrepaidItemvat_amount();RvPrepaidItemRvPrepaidItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){RvPrepaidItemRvPrepaidItemvat_amount();RvPrepaidItemRvPrepaidItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {RvBillingItemRvBillingItemdiscount_amount(); }catch(Exception){}try {RvBillingItemRvBillingItemnetamount_before_vat(); }catch(Exception){}try {RvBillingItemRvBillingItemvat_value(); }catch(Exception){}try {RvBillingItemRvBillingItemorder_unitCode(); }catch(Exception){}try {RvBillingItemRvBillingItemnetamount_after_vat(); }catch(Exception){}try {RvBillingItemRvBillingItemorder_unitID(); }catch(Exception){}try {RvBillingItemRvBillingItemorder_unitName(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){RvBillingItemRvBillingItemnetamount_after_vat();}if(field == 'updateMaster.amount'){RvBillingItemRvBillingItemdiscount_amount();}if(field == 'updateMaster.quantity'){RvBillingItemRvBillingItemorder_unitID();RvBillingItemRvBillingItemorder_unitName();RvBillingItemRvBillingItemnetamount_after_vat();RvBillingItemRvBillingItemorder_unitCode();}if(field == 'updateMaster.price_per_unit'){RvBillingItemRvBillingItemorder_unitID();RvBillingItemRvBillingItemorder_unitName();RvBillingItemRvBillingItemnetamount_after_vat();RvBillingItemRvBillingItemorder_unitCode();}if(field == 'updateMaster.vat_amount'){RvBillingItemRvBillingItemvat_value();RvBillingItemRvBillingItemdiscount_amount();RvBillingItemRvBillingItemnetamount_before_vat();}if(field == 'updateMaster.extra_discount_amount'){RvBillingItemRvBillingItemdiscount_amount();} 
 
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
business-documents type=Rv
  standard
    states
    task-list
  business-document name=Rv type=Rv version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=vat_businesspartner_name
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdetailorderno
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdetailorderno
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdetailorderno
        attributes class-name=red.inf.rv.rv.RvDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.rv.rv.RvDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvReferenceTaxInvoiceModel name=ReferenceTaxInvoice
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel inittype=many2one
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=exchange_rate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="RV-03"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("name")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression="THB"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-RV-03"
  business-document name=Rv406 type=Rv406 version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailorderno"}+"]").getProperty("payamount")
          attribute data-to=cashdiscount_rate data-type=java.lang.Double isGroup=false process-expression=(red.kernel.util.MyDate.dateDif(red.util.script.REDScriptCalculate.getcurrentdate(),$M.{"txDate"})<=$F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","vendorgroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("term"))?red.kernel.util.MyMath.round(($F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","customergroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("discountrate")),2): red.kernel.util.MyMath.round(0,2)
          attribute data-to=vat_rate data-type=java.lang.Double isGroup=false process-expression=($M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"} ==null)?0: $M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatrate")
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxrate")
          attribute data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxamount")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.rv.rv.RvOtherpaymentItemModel name=OtherpaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLItemModel name=GLItem
        attributes class-name=red.inf.rv.rv.RvCenterItemModel name=CenterItem
        attributes class-name=red.inf.rv.rv.RvAROpenItemModel name=AROpenItem
        attributes class-name=red.inf.rv.rv.RvAPOpenItemModel name=APOpenItem
        attributes class-name=red.inf.rv.rv.RvArapRoomItemModel name=ArapRoomItem
        attributes class-name=red.inf.rv.rv.RvVatItemModel name=VatItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvApproveItemModel name=ApproveItem
        attributes class-name=red.inf.rv.rv.RvPrintItemModel name=PrintItem
        attributes class-name=red.inf.rv.rv.RvTransportItemModel name=TransportItem
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=Rv406N type=Rv406N version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.rv.rv.RvOtherpaymentItemModel name=OtherpaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLItemModel name=GLItem
        attributes class-name=red.inf.rv.rv.RvCenterItemModel name=CenterItem
        attributes class-name=red.inf.rv.rv.RvAROpenItemModel name=AROpenItem
        attributes class-name=red.inf.rv.rv.RvAPOpenItemModel name=APOpenItem
        attributes class-name=red.inf.rv.rv.RvArapRoomItemModel name=ArapRoomItem
        attributes class-name=red.inf.rv.rv.RvVatItemModel name=VatItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvApproveItemModel name=ApproveItem
        attributes class-name=red.inf.rv.rv.RvPrintItemModel name=PrintItem
        attributes class-name=red.inf.rv.rv.RvTransportItemModel name=TransportItem
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=DEFAULTCOSTCENTER]").getProperty("keyvalue")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=LOCALCURRENCY]").getProperty("keyvalue")
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=Rv407 type=Rv407 version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailorderno"}+"]").getProperty("payamount")
          attribute data-to=cashdiscount_rate data-type=java.lang.Double isGroup=false process-expression=(red.kernel.util.MyDate.dateDif(red.util.script.REDScriptCalculate.getcurrentdate(),$M.{"txDate"})<=$F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","vendorgroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("term"))?red.kernel.util.MyMath.round(($F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","customergroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("discountrate")),2): red.kernel.util.MyMath.round(0,2)
          attribute data-to=vat_rate data-type=java.lang.Double isGroup=false process-expression=($M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"} ==null)?0: $M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatrate")
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxrate")
          attribute data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxamount")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.rv.rv.RvOtherpaymentItemModel name=OtherpaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLItemModel name=GLItem
        attributes class-name=red.inf.rv.rv.RvCenterItemModel name=CenterItem
        attributes class-name=red.inf.rv.rv.RvAROpenItemModel name=AROpenItem
        attributes class-name=red.inf.rv.rv.RvAPOpenItemModel name=APOpenItem
        attributes class-name=red.inf.rv.rv.RvArapRoomItemModel name=ArapRoomItem
        attributes class-name=red.inf.rv.rv.RvVatItemModel name=VatItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvApproveItemModel name=ApproveItem
        attributes class-name=red.inf.rv.rv.RvPrintItemModel name=PrintItem
        attributes class-name=red.inf.rv.rv.RvTransportItemModel name=TransportItem
    init-attribute
      init-attribute-member businessdocument-from=Pv508 data-type=red.inf.rv.rv.RvModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=vendor_name data-to=customer_name data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=paymentmethod data-to=paymentmethod data-type=java.lang.String isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=Rv407N type=Rv407N version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailorderno"}+"]").getProperty("payamount")
          attribute data-to=cashdiscount_rate data-type=java.lang.Double isGroup=false process-expression=(red.kernel.util.MyDate.dateDif(red.util.script.REDScriptCalculate.getcurrentdate(),$M.{"txDate"})<=$F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","vendorgroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("term"))?red.kernel.util.MyMath.round(($F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","customergroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("discountrate")),2): red.kernel.util.MyMath.round(0,2)
          attribute data-to=vat_rate data-type=java.lang.Double isGroup=false process-expression=($M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"} ==null)?0: $M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatrate")
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxrate")
          attribute data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxamount")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.rv.rv.RvOtherpaymentItemModel name=OtherpaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLItemModel name=GLItem
        attributes class-name=red.inf.rv.rv.RvCenterItemModel name=CenterItem
        attributes class-name=red.inf.rv.rv.RvAROpenItemModel name=AROpenItem
        attributes class-name=red.inf.rv.rv.RvAPOpenItemModel name=APOpenItem
        attributes class-name=red.inf.rv.rv.RvArapRoomItemModel name=ArapRoomItem
        attributes class-name=red.inf.rv.rv.RvVatItemModel name=VatItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvApproveItemModel name=ApproveItem
        attributes class-name=red.inf.rv.rv.RvPrintItemModel name=PrintItem
        attributes class-name=red.inf.rv.rv.RvTransportItemModel name=TransportItem
    init-attribute
      init-attribute-member businessdocument-from=Pv508 data-type=red.inf.rv.rv.RvModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=vendor_name data-to=customer_name data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=paymentmethod data-to=paymentmethod data-type=java.lang.String isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=Rv408 type=Rv408 version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailorderno"}+"]").getProperty("payamount")
          attribute data-to=cashdiscount_rate data-type=java.lang.Double isGroup=false process-expression=(red.kernel.util.MyDate.dateDif(red.util.script.REDScriptCalculate.getcurrentdate(),$M.{"txDate"})<=$F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","vendorgroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("term"))?red.kernel.util.MyMath.round(($F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","customergroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("discountrate")),2): red.kernel.util.MyMath.round(0,2)
          attribute data-to=vat_rate data-type=java.lang.Double isGroup=false process-expression=($M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"} ==null)?0: $M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatrate")
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxrate")
          attribute data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxamount")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.rv.rv.RvOtherpaymentItemModel name=OtherpaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLItemModel name=GLItem
        attributes class-name=red.inf.rv.rv.RvCenterItemModel name=CenterItem
        attributes class-name=red.inf.rv.rv.RvAROpenItemModel name=AROpenItem
        attributes class-name=red.inf.rv.rv.RvAPOpenItemModel name=APOpenItem
        attributes class-name=red.inf.rv.rv.RvArapRoomItemModel name=ArapRoomItem
        attributes class-name=red.inf.rv.rv.RvVatItemModel name=VatItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvApproveItemModel name=ApproveItem
        attributes class-name=red.inf.rv.rv.RvPrintItemModel name=PrintItem
        attributes class-name=red.inf.rv.rv.RvTransportItemModel name=TransportItem
    init-attribute
      init-attribute-member businessdocument-from=Pv508 data-type=red.inf.rv.rv.RvModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=vendor_name data-to=customer_name data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=paymentmethod data-to=paymentmethod data-type=java.lang.String isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=Rv408N type=Rv408N version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailorderno"}+"]").getProperty("payamount")
          attribute data-to=cashdiscount_rate data-type=java.lang.Double isGroup=false process-expression=(red.kernel.util.MyDate.dateDif(red.util.script.REDScriptCalculate.getcurrentdate(),$M.{"txDate"})<=$F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","vendorgroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("term"))?red.kernel.util.MyMath.round(($F.{"CashdiscounttermFacade","$nearydate$=effectivedate@"+$M.{"txDate"}}.getProperty("DiscountItem[termofpaymentkeyCode="+$F.{"TermofpaymentkeyFacade","customergroupCode="+$F.{"BusinesspartnerFacade",$M.{"customerCode"}}.getProperty("customergroupCode")+",materialgroupCode="+$F.{"MaterialFacade",$ITEM.{"materialCode"}}.getProperty("materialgroupCode")}.getProperty("code")+"]").getProperty("discountrate")),2): red.kernel.util.MyMath.round(0,2)
          attribute data-to=vat_rate data-type=java.lang.Double isGroup=false process-expression=($M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"} ==null)?0: $M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatrate")
          attribute data-to=vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"VatItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("vatamount")
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxrate")
          attribute data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false process-expression=$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}==null?0:$M.{"WitholdingTaxItem[refdetailorderno="+$ITEM.{"detailOrderNo"}+"]"}.getProperty("taxamount")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.rv.rv.RvOtherpaymentItemModel name=OtherpaymentItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.Double name=exchangerate process-expression=1
        attributes class-name=red.inf.rv.rv.RvGLItemModel name=GLItem
        attributes class-name=red.inf.rv.rv.RvCenterItemModel name=CenterItem
        attributes class-name=red.inf.rv.rv.RvAROpenItemModel name=AROpenItem
        attributes class-name=red.inf.rv.rv.RvAPOpenItemModel name=APOpenItem
        attributes class-name=red.inf.rv.rv.RvArapRoomItemModel name=ArapRoomItem
        attributes class-name=red.inf.rv.rv.RvVatItemModel name=VatItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvApproveItemModel name=ApproveItem
        attributes class-name=red.inf.rv.rv.RvPrintItemModel name=PrintItem
        attributes class-name=red.inf.rv.rv.RvTransportItemModel name=TransportItem
    init-attribute
      init-attribute-member businessdocument-from=Pv508N data-type=red.inf.rv.rv.RvModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=vendor_name data-to=customer_name data-type=java.lang.String isGroup=false
        attribute data-from=vendorCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=paymentmethod data-to=paymentmethod data-type=java.lang.String isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=RVG type=RVG version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=DEFAULTCOSTCENTER]").getProperty("keyvalue")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=LOCALCURRENCY]").getProperty("keyvalue")
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IVG data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
        attribute data-from=payerCode data-to=payerCode data-type=java.lang.String isGroup=false
        attribute data-from=payerName data-to=payerName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_From_Invoice
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.rv.rv.RvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.rv.rv.RvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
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
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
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
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=payeeID
          attribute hiddentype=hide name=payeeCode
          attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=RVS type=RVS version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=DEFAULTCOSTCENTER]").getProperty("keyvalue")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=LOCALCURRENCY]").getProperty("keyvalue")
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IVS data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
        attribute data-from=payerCode data-to=payerCode data-type=java.lang.String isGroup=false
        attribute data-from=payerName data-to=payerName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_From_Invoice
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.rv.rv.RvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.rv.rv.RvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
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
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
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
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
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
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=RVC type=RVC version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=DEFAULTCOSTCENTER]").getProperty("keyvalue")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=LOCALCURRENCY]").getProperty("keyvalue")
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IVS data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
        attribute data-from=payerCode data-to=payerCode data-type=java.lang.String isGroup=false
        attribute data-from=payerName data-to=payerName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_From_Invoice
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.rv.rv.RvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.rv.rv.RvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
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
        attribute hiddentype=hide name=customerID
        attribute hiddentype=hide name=customerCode
        attribute hiddentype=hide name=customerName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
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
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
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
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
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
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=RVD type=RVD version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=DEFAULTCOSTCENTER]").getProperty("keyvalue")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=LOCALCURRENCY]").getProperty("keyvalue")
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IVS data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
        attribute data-from=payerCode data-to=payerCode data-type=java.lang.String isGroup=false
        attribute data-from=payerName data-to=payerName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_From_Invoice
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.rv.rv.RvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.rv.rv.RvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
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
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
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
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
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
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=RVO type=RVO version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=DEFAULTCOSTCENTER]").getProperty("keyvalue")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=LOCALCURRENCY]").getProperty("keyvalue")
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IVS data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
        attribute data-from=payerCode data-to=payerCode data-type=java.lang.String isGroup=false
        attribute data-from=payerName data-to=payerName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_From_Invoice
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.rv.rv.RvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.rv.rv.RvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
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
        attribute hiddentype=hide name=customerID
        attribute hiddentype=hide name=customerCode
        attribute hiddentype=hide name=customerName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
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
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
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
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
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
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=RVT type=RVT version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=DEFAULTCOSTCENTER]").getProperty("keyvalue")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("SystemparameterFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(red.util.script.REDScriptCalculate.getcurrentdate())).getProperty("ParamItem[keyname=LOCALCURRENCY]").getProperty("keyvalue")
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=IVS data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=request_byCode data-to=request_byCode data-type=java.lang.String isGroup=false
        attribute data-from=request_byName data-to=request_byName data-type=java.lang.String isGroup=false
        attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
        attribute data-from=payerCode data-to=payerCode data-type=java.lang.String isGroup=false
        attribute data-from=payerName data-to=payerName data-type=java.lang.String isGroup=false
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_From_Invoice
        init-attribute-display
          attribute caption=ลูกค้า fieldname=customerName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
        attributes data-from=CreditNoteItem data-to=CreditNoteItem data-type=red.inf.rv.rv.RvCreditNoteItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=PaymentItem data-to=PaymentItem data-type=red.inf.rv.rv.RvPaymentItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.rv.rv.RvWitholdingTaxItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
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
        attribute hiddentype=hide name=customerID
        attribute hiddentype=hide name=customerCode
        attribute hiddentype=hide name=customerName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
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
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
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
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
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
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
  business-document name=RV type=RV version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-attribute
      init-attribute-member businessdocument-from=AR data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel inittype=many2one
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=exchange_rate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("name")
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=CLR data-type=red.inf.rv.rv.RvModel documenttype-from=Clr inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ F_32_03_02_Update_MaterialItem_From_CLR
          predefine-mapping ⇒ GEN_FI_Update_Init_RV
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_RV_02_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_Delete_CLR_ArItem_from_RV
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=ReferenceTaxInvoiceItem
            attribute caption=รหัส fieldname=taxinvoice_txno
        attributes data-from=ReferenceTaxInvoiceItem data-to=CLRItem data-type=red.inf.rv.rv.RvCLRItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"unpaid_amount"}-$ITEM.{"pay_amount"}
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdetailorderno data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=clr_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=detailOrderNo data-to=clr_status data-type=java.lang.Integer isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=is_vat process-expression=N
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_018
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_021
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_020
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_024
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_016
        attributes class-name=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
          attribute data-type=java.lang.String name=pay_status process-expression=1
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
          attribute data-type=java.lang.String name=settlement_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_030
        attributes class-name=red.inf.rv.rv.RvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.rv.rv.RvCLRItemModel name=CLRItem
        attributes class-name=red.inf.rv.rv.RvBillingItemModel name=BillingItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=AP1 data-type=red.inf.rv.rv.RvModel documenttype-from=Ap inittype=many2one item-from=Master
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
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payee_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=payee_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
        init-attribute-display
          attribute caption=รหัสคู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=รหัสสาขา fieldname=branchCode
          attribute caption=สาขา fieldname=branchName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attributes filter-field=settlement_status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"settlement_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String default-value=Y isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryName data-to=itemcategoryName data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
    init-attribute
      init-attribute-member businessdocument-from=AP5 data-type=red.inf.rv.rv.RvModel documenttype-from=Ap inittype=many2one item-from=Master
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
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.getString("currencyCode")==null || $M.getString("currencyCode").equals("")?"THB":$M.getString("currencyCode")
        attribute data-from=payee_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=payee_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=หน่วยงาน fieldname=departmentName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ชื่อสาขา fieldname=branchName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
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
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=is_vat data-type=java.lang.String default-value=Y isGroup=false
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}==null?"":$M.{"outletCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR2 data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=deposit_before_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_after_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_RV_initial_fromAR1
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_RV_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=internal_refdocno
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=ชื่อจุดขาย fieldname=outletName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=สาขาที่จดทะเบียน fieldname=businessplaceName
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=netamount_before_adjust data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.rv.rv.RvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AR7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=AR3 data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=deposit_before_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_after_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=prepaid_remain_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=payer_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=payer_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_RV_initial_fromAR1
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_RV_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=internal_refdocno
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=ชื่อจุดขาย fieldname=outletName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=สาขาที่จดทะเบียน fieldname=businessplaceName
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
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
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=vat_rate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryName data-to=itemcategoryName data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorName data-to=taxinvoice_vendorName data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryName data-to=itemcategoryName data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.rv.rv.RvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AR7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=AR4 data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=deposit_before_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_after_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_RV_initial_fromAR1
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_RV_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=internal_refdocno
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=รหัสจุดขาย fieldname=outletCode
          attribute caption=จุดขาย fieldname=outletName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=สาขาที่จดทะเบียน fieldname=businessplaceCode
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.rv.rv.RvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AR7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=AR6 data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=deposit_before_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_after_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_RV_initial_fromAR1
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_RV_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=internal_refdocno
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คู่ค้า fieldname=outletName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=สาขาที่จดทะเบียน fieldname=businessplaceCode
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.rv.rv.RvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AR7")?$ITEM.{"netamount_after_vat"}:0
    init-attribute
      init-attribute-member businessdocument-from=AR7 data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=deposit_before_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_after_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_RV_initial_fromAR1
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_RV_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=internal_refdocno
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=รหัสจุดขาย fieldname=outletCode
          attribute caption=จุดขาย fieldname=outletName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=สาขาที่จดทะเบียน fieldname=businessplaceName
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.rv.rv.RvPrepaidItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=refdetailorderno data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AR7")?$ITEM.{"netamount_after_vat"}:0
          attribute data-from=settlement_amount data-to=settlement_amount data-type=java.lang.Double isGroup=false
          attribute data-from=settlement_status data-to=settlement_status data-type=java.lang.String isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=vat_rate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=remain_amount data-to=remain_amount data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=NTG data-type=red.inf.rv.rv.RvModel documenttype-from=Ggwnettingtrade inittype=many2one item-from=Master
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_GGW_NETTING_007_INITIAL_RV
        init-attribute-display
          attribute caption=ggwcustomerid fieldname=ggwcustomerid
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attribute caption=ชื่อลูกค้า fieldname=businesspartnerName
          attribute caption=ยอดเงินรายการซื้อ fieldname=buy_amount
          attribute caption=ยอดเงินรายการขาย fieldname=sell_amount
          attributes filter-field=status filter-value=1 name=BuyTradeItem
            attribute caption=เลขที่ SO fieldname=flow_refdocno
            attribute caption=เลขที่อ้างอิง fieldname=refdocno
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=มูลค่า fieldname=amount
            attribute caption=ยอดคงค้าง fieldname=unpaid_amount
            attribute caption=ยอดชำระ fieldname=pay_amount
        attributes data-from=BuyTradeItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"unpaid_amount"}-$ITEM.{"pay_amount"}
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-from=refdocno data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR1 data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=external_refdocno data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=deposit_before_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_after_vat data-type=java.lang.Double isGroup=false process-expression=0
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "RV" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_REFTAX_INV
          predefine-mapping ⇒ GEN_FI_P_RV_initial_fromAR1
          predefine-mapping ⇒ GEN_FI_P_RV_01_INIT_PREPAIDITEM
          predefine-mapping ⇒ GEN_FI_P_RV_orderMaterialItem
          predefine-mapping ⇒ GEN_FI_INITIAL_RV_PaymentItem
          predefine-mapping ⇒ GEN_FI_P_Rv_Initial_Witholdingtax
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=internal_refdocno
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=รหัสจุดขาย fieldname=outletCode
          attribute caption=จุดขาย fieldname=outletName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=สาขาที่จดทะเบียน fieldname=businessplaceName
          attributes filter-field=status filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode")
          attribute data-to=remark data-type=java.lang.String isGroup=false process-expression=$M.{"refDocNo"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
        attributes data-from=InvoiceItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=vat_year data-to=vat_year data-type=java.lang.Integer isGroup=false
          attribute data-from=vat_month data-to=vat_month data-type=java.lang.Integer isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=DepositItem data-to=DepositItem data-type=red.inf.rv.rv.RvDepositItemModel
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
        attributes data-from=InvoiceItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.String isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.String default-value=0 isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=PrepaidItem data-to=PrepaidItem data-type=red.inf.rv.rv.RvPrepaidItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$M.{"txType"}.equals("AR7")?$ITEM.{"netamount_after_vat"}:0
  business-document name=QRV type=QRV version=1
    validation enable=true end-date=unbound start-date=17/11/2008 suspend=false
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
      init-attribute-member businessdocument-from=Invoice data-type=red.inf.rv.rv.RvModel documenttype-from=Invoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_005_Initial_Rv_From_Invoice
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=customer_name
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=ยอดเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.rv.rv.RvInvoiceItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=refdetailorderno data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"detailOrderNo"}
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}
          attribute data-to=exchangerate data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"exchangerate"}
          attribute data-to=fixrate data-type=java.lang.String isGroup=false process-expression=$ITEM.{"fixrate"}
          attribute data-to=after_exchange_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"after_exchange_netamount_after_vat"}
          attribute data-to=prepaidamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),0)
          attribute data-to=debitamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-to=payamount data-type=java.lang.Double isGroup=false process-expression=IF(($F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]"))!=null,($ITEM.{"after_exchange_netamount_after_vat"}-$F.{"InvoiceFacade",$M.{"txNo"}}.getProperty("MaterialItem[detailOrderNo="+$ITEM.{"detailOrderNo"}+"]").getProperty("pay_amount")),$ITEM.{"after_exchange_netamount_after_vat"})
          attribute data-from=netamount_before_vat data-to=amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=after_exchange_netamount_before_vat data-to=after_exchange_amount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}!=null && $F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]")!=null)?($F.{"WitholdingtaxformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("taxformatItem[witholdingtaxCode=" + $ITEM.{"witholdingtaxCode"}+",businesspartnertypeCode="+$M.{"businesspartnertypeCode"}+"]").getProperty("partner_rate")):0
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression=$M.{"CurrencyCode"}
    init-value
      init-attribute-member
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=auto_ap process-expression=N
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_020
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
        attributes class-name=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.rv.rv.RvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.rv.rv.RvCLRItemModel name=CLRItem
        attributes class-name=red.inf.rv.rv.RvBillingItemModel name=BillingItem
        attributes class-name=red.inf.rv.rv.RvARAPNettingItemModel name=ARAPNettingItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.rv.rv.RvSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.rv.rv.RvProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.rv.rv.RvCostCenterGLItemModel name=CostCenterGLItem
    init-attribute
      init-attribute-member businessdocument-from=QAR data-type=red.inf.rv.rv.RvModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_before_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=deposit_after_vat data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QRV-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QRV-01"
        predefine-mappings
          predefine-mapping ⇒ QRV_P_001_InitialMaterialItem
          predefine-mapping ⇒ QRV_P_009_InitialRVMaterialItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่า fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=status data-type=java.lang.String isGroup=false process-expression=1
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartnerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-to=outletCode data-type=java.lang.String isGroup=false process-expression=$M.{"outletCode"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=QSO data-type=red.inf.rv.rv.RvModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.Double isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QRV-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=vat_businesspartnerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=payer_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QRV-01"
        predefine-mappings
          predefine-mapping ⇒ QRV_P_002_InitialCalMatItem
          predefine-mapping ⇒ QRV_P_009_InitialRVMaterialItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartner_tel"}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=price_per_unit data-to=sopo_price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"vat_businesspartnerCode"}
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.rv.rv.RvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.rv.rv.RvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.rv.rv.RvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.rv.rv.RvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.rv.rv.RvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.rv.rv.RvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.rv.rv.RvDepositItemModel name=DepositItem
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdoctype
        attributes class-name=red.inf.rv.rv.RvReferenceTaxInvoiceItemModel name=ReferenceTaxInvoiceItem
        attributes class-name=red.inf.rv.rv.RvPrepaidItemModel name=PrepaidItem
        attributes class-name=red.inf.rv.rv.RvClearingItemModel name=ClearingItem
        attributes class-name=red.inf.rv.rv.RvCLRItemModel name=CLRItem
        attributes class-name=red.inf.rv.rv.RvBillingItemModel name=BillingItem
        attributes class-name=red.inf.rv.rv.RvARAPNettingItemModel name=ARAPNettingItem
        attributes class-name=red.inf.rv.rv.RvAttachItemModel name=AttachItem
        attributes class-name=red.inf.rv.rv.RvGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.rv.rv.RvSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.rv.rv.RvSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.rv.rv.RvProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.rv.rv.RvCostCenterGLItemModel name=CostCenterGLItem
    init-attribute
      init-attribute-member data-type=red.inf.rv.rv.RvModel inittype=many2one
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$VG.getProperty("OUTPUT_TAX_TYPE")
        attribute data-to=exchange_rate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.Double isGroup=false process-expression=""
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("name")
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QRV-01"
        attribute data-to=currencyCode data-type=java.lang.String isGroup=false process-expression="THB"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QRV-01"
    init-attribute
      init-attribute-member businessdocument-from=QSTX data-type=red.inf.rv.rv.RvModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=sales_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=negative_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=negative_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_exchangerate data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=positive_adjust_from_other data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QRV-01 isGroup=false
        attribute data-from=taxinvoice_customerCode data-to=payer_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QRV-01"
        predefine-mappings
          predefine-mapping ⇒ QRV_P_003_InitialRVFromSTX
          predefine-mapping ⇒ QRV_P_004_InitialRVMaterialItem
          predefine-mapping ⇒ QRV_P_009_InitialRVMaterialItem
        init-attribute-display
          attribute caption=ชื่อผู้ขายตามใบกำกับภาษี fieldname=taxinvoice_vendorName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=pay_status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rv.rv.RvMaterialItemModel
          attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.{"vat_type"}
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartner_name"}
          attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartner_taxid"}
          attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$M.{"customer_vatbranch"}
          attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartner_address"}
          attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartner_city"}
          attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartner_zipcode"}
          attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartner_country"}
          attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.{"businesspartner_tel"}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0.00 isGroup=false
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=is_vat data-type=java.lang.String isGroup=false process-expression=$M.{"is_vat"}
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=auto_ap data-type=java.lang.String default-value=N isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}
          attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerName"}
          attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}
          attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerName"}
          attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$M.{"branchCode"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`BTNC_01_02_03_Create_RV_From_AR`, `BTNC_01_02_03_Create_RV_From_AR1_dealer`, `BTNC_01_02_04_FindIBU_RV_AP5_new`, `CreateRvByAP5_Consign`, `Create_RV_AP5_API`, `Create_RV_AP5_API_DECREASE`, `Create_RV_From_AR_API`, `Create_RV_From_AR_API_Dealer`, `Create_RV_From_AR_API_GoldxNetting`, `Create_RV_From_POSIBU`, `FI_Initial_Rv_Bail_By_Reservation`, `FI_Initial_Rv_By_Contract`, `FI_Initial_Rv_By_Reservation`, `FI_Initial_Rv_PayAmount_By_Reservation`, `FI_Update_Rv_CustomerName`, `F_32_03_01_Initial_InvoiceItem`, `F_32_03_02_Update_MaterialItem_From_CLR`, `F_32_03_03_Create_RV_from_STM`, `F_32_03_04_After_Create_RV_from_CLR`, `F_32_03_04_After_Update_RV`, `F_32_03_04_After_Update_RV_from_CLR`, `F_32_03_04_Create_RV_from_CLR`, `F_36_07_01_Update_ClearingItem`, `F_62_03_01_ConfirmRV_Update_PaymentItem_Status`, `F_62_03_01_Update_Rv_PaymentItem_Status`, `F_62_03_01_Update_Rv_PaymentItem_Status_Undo`, `GEN_AC_P_AP_009_Update_Rv_Apopenitem`, `GEN_AC_P_AR_003_Update_Rv_Aropenitem`, `GEN_AC_P_GL_009_Update_Rv_Payment`, `GEN_AC_P_GL_010_Update_Rv_GLAccount`, `GEN_AC_P_GL_011_Update_Rv_Material`, `GEN_AC_P_GL_012_Update_Rv_Witholdingtax`, `GEN_AC_P_GL_013_Update_Rv_Difference`, `GEN_FI_INITIAL_RV`, `GEN_FI_INITIAL_RV_PaymentItem`, `GEN_FI_Initial_ReftaxinvoiceItem`, `GEN_FI_P_AR5_CREATE_RV`, `GEN_FI_P_AR5_CREATE_RV_Outstanding`, `GEN_FI_P_AR5_CREATE_RV_SUMVALUE`, `GEN_FI_P_FIFO_Payment_to_Material_RV`, `GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV`, `GEN_FI_P_RV_01_INIT_REFTAX_INV`, `GEN_FI_P_RV_01_INIT_REFTAX_INV_CLOSE_CONTRACT`, `GEN_FI_P_RV_02_INIT_REFTAX_INV`, `GEN_FI_P_RV_initial_fromAR1`, `GEN_FI_P_RV_orderMaterialItem`, `GEN_FI_P_Rv_001_UpdateAfterExchange`, `GEN_FI_P_Rv_002_Update_CustomerName`, `GEN_FI_P_Rv_AutoCreate_From_Invoice`, `GEN_FI_P_Rv_Initial_From_Invoice`, `GEN_FI_P_Rv_Initial_Witholdingtax`, `GEN_FI_P_Rv_Update_MovementType`, `GEN_FI_P_TL_001_Update_Rv_ItemTolerance`, `GEN_FI_P_TL_002_Update_Rv_TotalTolerance`, `GEN_FI_P_autoCreate_RV_by_AR`, `GEN_FI_P_autoCreate_RV_by_AR7`, `GEN_FI_RV_SumValue`, `GEN_FI_Update_AfterUpdate_Create_RV`, `GEN_FI_Update_Init_RV`, `GEN_GGW_Margin_003_CreateRV`, `GEN_GGW_Margin_003_CreateRV_SumValue`, `GEN_GGW_NETTING_004_CREATERV`, `GEN_GGW_NETTING_004_CREATERV_CASHBALANCE`, `GEN_GGW_NETTING_007_INITIAL_RV`, `GEN_GGW_NETTING_009_RV_UPDATE_NTG`, `GEN_GGW_NETTING_013_RV_WITHDRAW_CASHBALANCE`, `GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD`, `GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD_UNDO`, `GEN_GGW_WEBHOOK_RV`, `GEN_SD_INITIAL_QRV`, `GOLDX_TRADE_P_003_RV_ReturnMarginSell`, `GOLDX_TRADE_P_003_RV_ReturnMarginSell_undo`, `GOLDX_TRADE_P_007_RV_TOPUP_CASHBALANCE`, `GoldTrade_API_P_Netting_UpdateSO`, `GoldTrade_Initial_RV_From_AR1`, `NAPP_FI_P_autoCreate_RV_by_AR`, `QRV_P_001_InitialMaterialItem`, `QRV_P_002_InitialCalMatItem`, `QRV_P_003_InitialRVFromSTX`, `QRV_P_004_InitialRVMaterialItem`, `QRV_P_009_InitialRVMaterialItem`, `RES_FI_P_POS_001_Initial_RvNon_From_Posrv`, `RES_FI_P_POS_001_Initial_Rv_From_Posrv`, `RES_FI_P_POS_002_Initial_RvT_From_PosrvT`, `RES_FI_P_POS_005_Initial_Rv_From_Invoice`, `SS_Initial_Rv_From_Saleorder`, `SS_Update_Rv_From_Rvvoid`, `Update_RV_Outstanding`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/rv/form/rv/rv/rvrv_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, CUSTOMER_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.CUSTOMER_NAME,A.AMOUNT,A.DEBITAMOUNT,A.MEDIUM_AMOUNT FROM  rvrv A , businesspartnerbusinesspartner C, currencycurrency E, branchbranch B, businesspartnerbusinesspartner D WHERE  A.PAYEEID = D.ID AND  A.CUSTOMERID = C.ID AND  A.BRANCHID = B.ID AND  A.CURRENCYID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrv_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, CUSTOMER_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrv_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvapopenitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvapproveitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvaropenitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvcenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvcenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvcenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvcenteritem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvcreditnoteitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvcreditnoteitem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvcreditnoteitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvcreditnoteitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvglaccountitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvglitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvinvoiceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvinvoiceitem A , materialmaterial B, termofpaymentkeytermofpaymentkey D, currencycurrency C, unitofmeasureunitofmeasure E WHERE  A.TERMOFPAYMENTKEYID = D.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.ORDER_UNITID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvinvoiceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvinvoiceitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvotherpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvotherpaymentitem A , bankbank D, materialmaterial B, bankbookbankbook F, currencycurrency C, bankbank E WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEE_BANKBOOKID = F.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.PAYEE_BANKID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvotherpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvotherpaymentitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvpaymentitem A , businesspartnerbusinesspartner C, bankbank B, currencycurrency H, bankbookbankbook G, bankbank D, bankbank F, businesspartnerbusinesspartner E WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEE_BANKID = F.ID AND  A.CURRENCYID = H.ID AND  A.PAYERID = C.ID AND  A.CREDITCARDBANKID = B.ID AND  A.PAYEE_BANKBOOKID = G.ID AND  A.PAYEEID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvpaymentitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvprepaiditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvprepaiditem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvprepaiditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvprepaiditem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvprintitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvtransportitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvvatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvvatitem A , vatvat B WHERE  A.VATID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvvatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvvatitem_L.jrxml`

### `WEB-INF/jsp/rv/form/rv/rv/rvrvwitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rvID  FROM  rvrvwitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/form/rv/rv/rvrvwitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrvwitholdingtaxitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrv_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, CUSTOMER_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrv_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrv_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, CUSTOMER_NAME, AMOUNT, DEBITAMOUNT, MEDIUM_AMOUNT
- query: เหมือน `WEB-INF/jsp/rv/form/rv/rv/rvrv_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvapopenitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvapproveitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvaropenitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvcenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvcenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvcenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvcenteritem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvcreditnoteitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvcreditnoteitem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvcreditnoteitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvcreditnoteitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvglaccountitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvglitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvinvoiceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvinvoiceitem A , materialmaterial B, termofpaymentkeytermofpaymentkey D, currencycurrency C, unitofmeasureunitofmeasure E WHERE  A.TERMOFPAYMENTKEYID = D.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.ORDER_UNITID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvinvoiceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvinvoiceitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvotherpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvotherpaymentitem A , bankbank D, materialmaterial B, bankbookbankbook F, currencycurrency C, bankbank E WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEE_BANKBOOKID = F.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND  A.PAYEE_BANKID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvotherpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvotherpaymentitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvpaymentitem A , businesspartnerbusinesspartner C, bankbank B, currencycurrency H, bankbookbankbook G, bankbank D, bankbank F, businesspartnerbusinesspartner E WHERE  A.PAYER_BANKID = D.ID AND  A.PAYEE_BANKID = F.ID AND  A.CURRENCYID = H.ID AND  A.PAYERID = C.ID AND  A.CREDITCARDBANKID = B.ID AND  A.PAYEE_BANKBOOKID = G.ID AND  A.PAYEEID = E.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvpaymentitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvprepaiditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvprepaiditem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvprepaiditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvprepaiditem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvprintitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvtransportitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvvatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvvatitem A , vatvat B WHERE  A.VATID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvvatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvvatitem_L.jrxml`

### `WEB-INF/jsp/rv/report/rv/rv/rvrvwitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RVID  FROM  rvrvwitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND RVID=$P{masterid}
```

### `WEB-INF/jsp/rv/report/rv/rv/rvrvwitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rv/report/rv/rv/rvrvwitholdingtaxitem_L.jrxml`

