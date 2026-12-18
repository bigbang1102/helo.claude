# Purchasetaxinvoice — FI-PTX / ใบกำกับภาษีซื้อ (PTX) 

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PurchasetaxinvoiceFacade |
| โมดูล | FI |
| ตารางหลัก | `purchasetaxinvoicepurchasetaxinvoice` (UAT ~9 แถว) |
| รุ่นย่อย (businessdocumentextend) | PTX,PX,Purchasetaxinvoice,QPTX |
| ใช้ใน BP | GEN_FI_004_Purchase_TaxInvoice, QUICK_PC_004_TAXINVOICE |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `purchasetaxinvoicepurchasetaxinvoice` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(250) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| postgltype | String | varchar(250) | NO |  |  | ลงบัญชีมือ / postgltype | select |  | opt: postgltype |
| vat_branch | String | text | NO |  |  | สาขาจดทะเบียนผู้ขาย / vat_branch | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vat_businesspartner_name | text |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | labelNumber2pR |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล / extra_discount_value | text |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| positive_adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มภาษีมูลค่าเพิ่ม / positive_adjust_vat | textNumber2p |  |  |
| negative_adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดภาษีมูลค่าพิ่ม / negative_adjust_vat | textNumber2p |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| tax_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดที่คำนวณภาษี / tax_netamount_before_vat | textNumber2p |  |  |
| tax_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / tax_vat_amount | labelNumber2pR |  |  |
| tax_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / tax_netamount_after_vat | textNumber2p |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / pay_amount | textNumber2p |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่ม/ลดหนี้ / adjust_amount | textNumber2p |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | textNumber2p |  |  |
| settlement_status | Integer | decimal(10,0) | NO | 0 |  | สถานะการ settlement / settlement_status | textNumber |  |  |
| cn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดออกลดหนี้ / cn_amount | textNumber2p |  |  |
| cn_status | Integer | decimal(10,0) | NO | 0 |  | สถานะออกลดหนี้ / cn_status | textNumber |  |  |
| cn_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณออกลดหนี้ / cn_qty | textNumber2p |  |  |
| check_used_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ใช้ไปแล้ว / check_used_amount | textNumber2p |  |  |
| check_used_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ใช้ไปแล้ว / check_used_qty | textNumber2p |  |  |
| reserve_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ถูกจอง / reserve_amount | textNumber2p |  |  |
| reserve_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ถูกจอง / reserve_qty | textNumber2p |  |  |
| settle_deduct | Double | decimal(21,5) | NO | 0.00000 |  | settle_deduct / settle_deduct | textNumber2p |  |  |
| dn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดการเพิ่มหนี้ / dn_amount | textNumber2p |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ / quantity | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| taxinvoice_customer_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_customer_vatbranchCode | String | varchar(64) | NO |  |  | รหัสสาขาจดทะเบียน / taxinvoice_customer_vatbranchCode | labelTextL |  |  |
| taxinvoice_customer_vatbranchName | String | varchar(64) | NO |  |  | ชื่อสาขาจดทะเบียน / taxinvoice_customer_vatbranchName | labelTextL |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | รหัสชื่อผู้ขายตามใบกำกับภาษี / taxinvoice_vendorCode | labelTextL |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  | ชื่อชื่อผู้ขายตามใบกำกับภาษี / taxinvoice_vendorName | labelTextL |  |  |
| taxinvoice_customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taxinvoice_customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซื้อตามใบกำกับภาษี / taxinvoice_customer | text | Y |  |
| taxinvoice_customerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | text | Y |  |
| departmentName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp, `TAXINVOICE_CUSTOMER_VATBRANCH` varchar(64)

index: UNIQUE PRIMARY(id
) · purchasetaxinvoice_index_createbyname(CREATEBYNAME
) · purchasetaxinvoice_index_flowrefdocno(FLOW_REFDOCNO
) · purchasetaxinvoice_index_status(STATUS
) · purchasetaxinvoice_index_txdate(TXDATE
) · purchasetaxinvoice_index_txtype(TXTYPE
) · UNIQUE purchasetaxinvoicepurchasetaxinvoice_UIL(TXNO
)

### MaterialItem — `purchasetaxinvoicepurchasetaxinvoicematerialitem` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| tax_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดที่คำนวณภาษี / tax_netamount_before_vat | textNumber2p |  |  |
| tax_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / tax_vat_amount | labelNumber2pR |  |  |
| tax_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / tax_netamount_after_vat | textNumber2p |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ / quantity | textNumber2p |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / pay_amount | textNumber2p |  |  |
| pay_status | Integer | decimal(10,0) | NO |  |  | สถานะการชำระเงิน / pay_status | eba_labelNumberR |  |  |
| settlement_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ settlement / settlement_quantity | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | textNumber2p |  |  |
| settlement_status | Integer | decimal(10,0) | NO | 0 |  | สถานะการ settlement / settlement_status | textNumber |  |  |
| billing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดวางบิล / billing_amount | eba_labelNumber2pR |  |  |
| billing_status | Integer | decimal(10,0) | NO | 0 |  | สถานะการวางบิล / billing_status | eba_labelNumberR |  |  |
| cn_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณออกลดหนี้ / cn_qty | textNumber2p |  |  |
| cn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดออกลดหนี้ / cn_amount | textNumber2p |  |  |
| cn_status | Integer | decimal(10,0) | NO |  |  | สถานะออกลดหนี้ / cn_status | textNumber |  |  |
| dn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดการเพิ่มหนี้ / dn_amount | textNumber2p |  |  |
| undo_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดundo / undo_amount | eba_labelNumber2pR |  |  |
| undo_status | Integer | decimal(10,0) | NO | 0 |  | สถานะundo / undo_status | eba_labelNumberR |  |  |
| reserve_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ถูกจอง / reserve_amount | textNumber2p |  |  |
| reserve_qty | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ถูกจอง / reserve_qty | textNumber2p |  |  |
| check_used_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ใช้ไปแล้ว / check_used_amount | textNumber2p |  |  |
| check_used_qty | Double | decimal(21,5) | NO |  |  | ปริมาณที่ใช้ไปแล้ว / check_used_qty | textNumber2p |  |  |
| settle_deduct | Double | decimal(21,5) | NO | 0.00000 |  | settle_deduct / settle_deduct | textNumber2p |  |  |
| ext_str1 | String | varchar(64) | NO |  |  | ext_str1 / ext_str1 | labelText |  |  |
| ext_str2 | String | varchar(64) | NO |  |  | ext_str2 / ext_str2 | labelText |  |  |
| ext_str3 | String | varchar(64) | NO |  |  | ext_str3 / ext_str3 | labelText |  |  |
| ext_str4 | String | varchar(64) | NO |  |  | ext_str4 / ext_str4 | labelText |  |  |
| ext_str5 | String | varchar(64) | NO |  |  | ext_str5 / ext_str5 | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | text | Y |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PURCHASETAXINVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PURCHASETAXINVOICEID
,DETAILORDERNO
) · PURCHASETAXINVOICE_MATERIAL(MATERIALID
) · UNIQUE PURCHASETAXINVOICE_UIL(PURCHASETAXINVOICEID
,DETAILORDERNO
)

### GLAccountItem — `purchasetaxinvoicepurchasetaxinvoiceglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(250) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(250) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PURCHASETAXINVOICEID` decimal(10,0)

index: UNIQUE PRIMARY(PURCHASETAXINVOICEID
,DETAILORDERNO
) · UNIQUE PURCHASETAXINVOICE_UIL(PURCHASETAXINVOICEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Purchasetaxinvoiceextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoiceamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoicetax_vat_amount(){_setValue_From_Field('tax_vat_amount', _get_Round_Number(_get_Summation_Field('tax_vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoicepay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoiceduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Purchasetaxinvoicediscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoiceprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoicequantity(){_setValue_From_Field('quantity', _get_Round_Number(_get_Summation_Field('quantity','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoicetax_netamount_before_vat(){_setValue_From_Field('tax_netamount_before_vat', _get_Round_Number(_get_Summation_Field('tax_netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Purchasetaxinvoicetax_netamount_after_vat(){_setValue_From_Field('tax_netamount_after_vat', _get_Round_Number(_get_Summation_Field('tax_netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM_3( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Purchasetaxinvoicediscount_amount(); }catch(Exception){}try {Purchasetaxinvoicetax_vat_amount(); }catch(Exception){}try {PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat(); }catch(Exception){}try {Purchasetaxinvoiceduedate(); }catch(Exception){}try {Purchasetaxinvoiceprevoius_discount_amount(); }catch(Exception){}try {Purchasetaxinvoicetax_netamount_after_vat(); }catch(Exception){}try {Purchasetaxinvoicequantity(); }catch(Exception){}try {Purchasetaxinvoiceextra_discount_amount(); }catch(Exception){}try {Purchasetaxinvoiceamount(); }catch(Exception){}try {Purchasetaxinvoicetax_netamount_before_vat(); }catch(Exception){}try {Purchasetaxinvoicepay_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.quantity'){Purchasetaxinvoicequantity();PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.amount'){Purchasetaxinvoiceamount();}if(field == 'updateMaster.txDate'){Purchasetaxinvoiceduedate();}if(field == 'DeleteItemFormMaterialItem.pay_amount'){Purchasetaxinvoicepay_amount();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Purchasetaxinvoicediscount_amount();}if(field == 'updateMaster.credit_term'){Purchasetaxinvoiceduedate();}if(field == 'DeleteItemFormMaterialItem.tax_netamount_after_vat'){Purchasetaxinvoicetax_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Purchasetaxinvoiceprevoius_discount_amount();}if(field == 'DeleteItemFormMaterialItem.tax_netamount_before_vat'){Purchasetaxinvoicetax_netamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Purchasetaxinvoiceextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.tax_vat_amount'){Purchasetaxinvoicetax_vat_amount();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PurchasetaxinvoiceMaterialItemPurchasetaxinvoiceMaterialItemnetamount_after_vat();} 
 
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
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Purchasetaxinvoice
  standard
    states
    task-list
  business-document name=Purchasetaxinvoice type=Purchasetaxinvoice version=1
    states
    validation enable=true end-date=unbound start-date=12/11/2015 suspend=false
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
  business-document name=PX type=PX version=1
    states
    validation enable=true end-date=unbound start-date=12/11/2015 suspend=false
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
        attributes class-name=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Integer name=pay_status process-expression=1
          attribute data-type=java.lang.Integer name=cn_status process-expression=1
          attribute data-type=java.lang.String name=settlement_status process-expression=1
  business-document name=PTX type=PTX version=1
    validation enable=true end-date=unbound start-date=12/11/2015 suspend=false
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
      init-attribute-member businessdocument-from=AP6 data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel documenttype-from=Ap inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP3 data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel documenttype-from=Ap inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP4 data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel documenttype-from=Ap inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
          attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel documenttype-from=Inbounddelivery inittype=one2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PTX" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        init-attribute-display
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ปริมาณ fieldname=quantity
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel name=MaterialItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.Integer name=pay_status process-expression=1
          attribute data-type=java.lang.Integer name=settlement_status process-expression=1
          attribute data-type=java.lang.Integer name=cn_status process-expression=1
          attribute data-type=java.lang.Double name=vat_rate process-expression=7
          attribute data-type=java.lang.Integer name=undo_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
    init-attribute
      init-attribute-member data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel inittype=many2one
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-to=taxinvoice_customerName data-type=java.lang.String isGroup=false process-expression=$F.{"BusinesspartnerFacade","S000"}.getString("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_PURCHASETAXINVOICE
  business-document name=QPTX type=QPTX version=1
    validation enable=true end-date=unbound start-date=12/11/2015 suspend=false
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
      attribute-member data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel
        attributes class-name=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel name=MaterialItem
    init-attribute
      init-attribute-member businessdocument-from=QPO data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPTX" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPTX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPTX" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=taxinvoice_vendorName data-type=java.lang.String isGroup=false
        attribute data-from=request_personCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-from=request_personName data-to=taxinvoice_customerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPTX" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPTX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPTX" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=request_departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ QPTX_P_001_Initial_MaterialItem
          predefine-mapping ⇒ QPTX_P_003_INITIAL_PTX_CalMatItem
          predefine-mapping ⇒ QPTX_P_004_INITIAL_PTX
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
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=QAP data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPTX" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPTX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QPTX" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=request_personCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPTX" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPTX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPTX" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ QPTX_P_005_PTX_initial_from_AP
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้รับเงิน fieldname=payee_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขอเบิก fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่าสุทธิ fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_value data-to=vat_value data-type=java.lang.String isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=netamount_after_vat data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=billing_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.Integer name=pay_status process-expression=1
          attribute data-type=java.lang.Integer name=settlement_status process-expression=1
          attribute data-type=java.lang.Integer name=billing_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceGLAccountItemModel name=GLAccountItem
    init-attribute
      init-attribute-member data-type=red.inf.purchasetaxinvoice.purchasetaxinvoice.PurchasetaxinvoiceModel
        attribute data-to=user_define_status data-type=java.lang.String isGroup=false process-expression="n"
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QPTX-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-to=taxinvoice_customerName data-type=java.lang.String isGroup=false process-expression=$F.{"BusinesspartnerFacade","S000"}.getString("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QPTX-01"
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_PURCHASETAXINVOICE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_31_02_02_Update_Payamount`, `F_31_02_02_Update_Payamount_UNDO`, `F_31_02_03_Update_payAmount_PTX_from_PV`, `F_31_02_03_Update_payAmount_PTX_from_PV_UNDO`, `F_31_02_03_Update_settle_PTX_from_RV`, `F_31_02_03_Update_settle_PTX_from_RV_UNDO`, `F_31_02_04_Update_NotRefundItem`, `F_31_02_05_RV_Update_PayAmount_PTX`, `F_31_02_05_RV_Update_PayAmount_PTX_UNDO`, `F_31_02_06_AP3_Update_PayAmount_PTX_waitPTX`, `F_31_02_06_Update_PTX_payamount_from_STM`, `F_31_02_06_Update_PTX_payamount_from_STM_Undo`, `F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM`, `F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM_Undo`, `F_31_02_08_Create_PTX_From_STM`, `F_31_02_09_Update_PTX_MatPayamount`, `F_31_02_10_Update_payAmount_PTX_from_AP`, `F_31_02_10_Update_payAmount_PTX_from_AP_undo`, `F_32_02_02_afterCreate_PTX`, `GEN_FI_AP3_UPDATE_PTX`, `GEN_FI_AP3_UPDATE_PTX_UNDO`, `GEN_FI_IB5_Update_UsedAmount_PTX`, `GEN_FI_IB5_Update_UsedAmount_PTX_undo`, `GEN_FI_INITIAL_PTX`, `GEN_FI_PV_UPDATE_PTX`, `GEN_FI_PV_UPDATE_PTX_UNDO`, `GEN_FI_P_Set_PTX_from_PV`, `GEN_FI_P_Update_PayAmount_PTX_byCAP`, `GEN_FI_P_Update_PayAmount_PTX_byCAP_UNDO`, `GEN_FI_P_Update_PayAmount_PTX_byCN`, `GEN_FI_P_Update_PayAmount_PTX_byCN_UNDO`, `GEN_FI_RV_Update_PTX_AP5`, `GEN_FI_RV_Update_PTX_AP5_UNDO`, `GEN_FI_SetInvoice_AP_to_PTX`, `GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_AP_waitPTX`, `GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV`, `GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO`, `GEN_PC_Create_PTX_BY_AP`, `GEN_PC_Create_PTX_BY_GLTX`, `GEN_PC_Create_PTX_BY_IB`, `GEN_PC_Create_PTX_BY_PV`, `GEN_PC_IB_Update_PTX_CN`, `GEN_PC_INITIAL_PURCHASETAXINVOICE`, `GEN_PC_P_Update_PTX_from_AP5`, `GEN_PC_P_Update_PTX_from_AP5_UNDO`, `GEN_PC_P_Update_PTX_from_AP6`, `GEN_PC_P_Update_PTX_from_AP6_UNDO`, `GEN_PC_UpdatePTX_Reserve_fromIB5`, `GEN_PD_UpdatePTX_unReserve_fromIB5_undo`, `QPTX_P_001_Initial_MaterialItem`, `QPTX_P_002_Reference_to_Material_notGroup`, `QPTX_P_003_INITIAL_PTX_CalMatItem`, `QPTX_P_004_INITIAL_PTX`, `QPTX_P_005_PTX_initial_from_AP`, `QPTX_P_006_orderMaterialItem`, `QPV_P_014_Update_QPTX_From_QPV`, `QPV_P_018_undo_QPTX_MaterialItem`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

