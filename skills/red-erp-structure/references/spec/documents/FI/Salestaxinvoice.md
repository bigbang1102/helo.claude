# Salestaxinvoice — FI-SaleTaxInvoice / ใบกำกับภาษีขาย (STX)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SalestaxinvoiceFacade |
| โมดูล | FI |
| ตารางหลัก | `salestaxinvoicesalestaxinvoice` (UAT ~18 แถว) |
| รุ่นย่อย (businessdocumentextend) | QSTX,STX,Salestaxinvoice |
| ใช้ใน BP | CANCEL_STX, GEN_FI_008_Sales_TaxInvoice, QUICK_SD_004_STX |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `salestaxinvoicesalestaxinvoice` (UAT ~18 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | NO | 0000-00-00 | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | text | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | NO | 0000-00-00 |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | NO | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | NO | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| postgltype | String | varchar(250) | NO |  |  | ลงบัญชีมือ / postgltype | select |  | opt: postgltype |
| user_define_status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะส่งอนุมัติ / user_define_status | text |  |  |
| tracking_status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| taxinvoice_txdate | Date | date | NO | 0000-00-00 |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelTextL | Y |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO | 0000-00-00 |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | Double | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | textNumber2p |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | Double | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | textNumber2p |  |  |
| external_refdocdate | Date | date | NO | 0000-00-00 |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / businesspartner_name | labelTextL | Y |  |
| customer_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียนลูกค้า / customer_vatbranch | labelTextL |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อผู้ขายตามใบกำกับภาษี / vat_businesspartner_name | labelTextL |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดท้ายบิลเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีชำระก่อนหน้า / deposit_before_vat | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| deposit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มชำระก่อนหน้า / deposit_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| deposit_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีชำระก่อนหน้า / deposit_after_vat | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / pay_amount | labelNumber2pR |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่ม/ลดหนี้ / adjust_amount | labelNumber2pR |  |  |
| tax_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดที่คำนวณภาษี / tax_netamount_before_vat | textNumber2p |  |  |
| tax_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / tax_vat_amount | textNumber2p |  |  |
| tax_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / tax_netamount_after_vat | labelNumber2pR |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| old_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษีตามใบกำกับภาษีเดิม / old_before_vat | textNumber2p |  |  |
| before_vat | Double | varchar(64) | NO |  |  | มูลค่าก่อนภาษีที่ถูกต้อง / before_vat | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| extra_field | String | varchar(64) | YES |  |  | ข้อมูลเพิ่มเติม / extra_field | text |  |  |
| is_source | String | varchar(64) | NO |  |  | มาจาก / is_source | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | (ไม่มีคอลัมน์) |  |  |  | หมายเลขคุมเอกสาร / doc_control_no | labelTextL |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | labelNumber2pR |  |  |
| auto_otx | String | char(1) | NO | N |  | เข้ารายงานภาษีขายอัตโนมัติ(กรณีไม่อ้างอิง) / auto_otx | select |  | opt: auto_otx |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL |  |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| acc_formularCode | String | (ไม่มีคอลัมน์) |  |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vat_branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vat_branchCode | String | varchar(64) | NO |  |  | รหัสสาขาจดทะเบียน / vat_branchCode | labelTextL | Y |  |
| vat_branchName | String | varchar(64) | NO |  |  | ชื่อสาขาจดทะเบียน / vat_branchName | labelTextL | Y |  |
| taxinvoice_customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_customerCode | String | varchar(64) | NO |  | MUL | รหัสชื่อลูกค้าตามใบกำกับภาษี / taxinvoice_customerCode | labelTextL |  |  |
| taxinvoice_customerName | String | varchar(64) | NO |  |  | ชื่อชื่อลูกค้าตามใบกำกับภาษี / taxinvoice_customerName | labelTextL |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | รหัสชื่อผู้ขายตามใบกำกับภาษี / taxinvoice_vendorCode | labelTextL | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  | ชื่อชื่อผู้ขายตามใบกำกับภาษี / taxinvoice_vendorName | labelTextL | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| storagelocationtoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationtoCode | String | varchar(64) | NO |  |  | รหัสสถานที่จัดเก็บ / storagelocationtoCode | labelTextL |  |  |
| storagelocationtoName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationtoName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| posidID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| posidCode | String | varchar(64) | YES |  |  | หมายเลขเครื่องPOS / posid | text |  |  |
| posidName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `VAT_BRANCH` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `EXPORT_TIMESTAMP` timestamp, `EXPORT_STATUS` char(1)

index: UNIQUE PRIMARY(id
) · salestaxinvoice_index_createbyname(CREATEBYNAME
) · salestaxinvoice_index_flowrefdocno(FLOW_REFDOCNO
) · salestaxinvoice_index_flowrefdocno_type(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · salestaxinvoice_index_status(STATUS
) · salestaxinvoice_index_txdate(TXDATE
) · salestaxinvoice_index_txtype(TXTYPE
) · salestaxinvoice_parent_refdocno_idx(PARENT_REFDOCNO
) · salestaxinvoice_taxinvoice_customerCode_idx(TAXINVOICE_CUSTOMERCODE
) · UNIQUE salestaxinvoicesalestaxinvoice_UIL(TXNO
)

### MaterialItem — `salestaxinvoicesalestaxinvoicematerialitem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| tax_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดที่คำนวณภาษี / tax_netamount_before_vat | textNumber2p |  |  |
| tax_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / tax_vat_amount | textNumber2p |  |  |
| tax_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / tax_netamount_after_vat | labelNumber2pR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดท้ายบิลเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_amount | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่ม/ลดหนี้ / adjust_amount | labelNumber2pR |  |  |
| netamount_before_adjust | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนปรับปรุงหนี้ / netamount_before_adjust | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | standard cost per unit / st_cost_per_unit | eba_labelNumber2pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| billing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดวางบิล / billing_amount | eba_labelNumber2pR |  |  |
| billing_status | String | varchar(64) | YES |  |  | สถานะการวางบิล / billing_status | labelText |  |  |
| billing_unit | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่วางบิลแล้ว / billing_unit | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | Integer | decimal(10,0) | NO | 1 |  | สถานะการ settlement / settlement_status | eba_labelNumberR |  |  |
| settlement_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ settlement / settlement_quantity | eba_labelNumber2pR |  |  |
| settle_unit | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ settlement แล้ว / settle_unit | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / pay_amount | labelNumber2pR |  |  |
| pay_status | Integer | decimal(10,0) | NO | 1 |  | สถานะการชำระเงิน / pay_status | eba_labelNumberR |  |  |
| cn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดออกลดหนี้ / cn_amount | eba_labelNumber2pR |  |  |
| cn_qty | Double | decimal(21,5) | YES | 0.00000 |  | ปริมาณออกลดหนี้ / cn_qty | eba_labelNumber2pR |  |  |
| cn_status | Integer | decimal(10,0) | NO | 1 | MUL | สถานะออกลดหนี้ / cn_status | eba_labelNumberR |  |  |
| check_used_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ใช้ไปแล้ว / check_used_amount | eba_labelNumber2pR |  |  |
| check_used_qty | Double | decimal(21,5) | YES | 0.00000 |  | ปริมาณที่ใช้ไปแล้ว / check_used_qty | eba_labelNumber2pR |  |  |
| dn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดการเพิ่มหนี้ / dn_amount | eba_labelNumber2pR |  |  |
| reserve_amount | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าที่ถูกจอง / reserve_amount | eba_labelNumber2pR |  |  |
| reserve_qty | Double | decimal(21,5) | YES | 0.00000 |  | ปริมาณที่ถูกจอง / reserve_qty | eba_labelNumber2pR |  |  |
| undo_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดundo / undo_amount | eba_labelNumber2pR |  |  |
| undo_status | Integer | decimal(10,0) | NO | 0 |  | สถานะundo / undo_status | eba_labelNumberR |  |  |
| settle_deduct | Double | decimal(21,5) | YES |  |  | settle_deduct / settle_deduct | eba_labelNumber2pR |  |  |
| ext_str1 | String | varchar(64) | NO |  |  | ext_str1 / ext_str1 | labelText |  |  |
| ext_str2 | String | varchar(64) | NO |  |  | ext_str2 / ext_str2 | labelText |  |  |
| ext_str3 | String | varchar(64) | NO |  |  | ext_str3 / ext_str3 | labelText |  |  |
| ext_str4 | String | varchar(64) | NO |  |  | ext_str4 / ext_str4 | labelText |  |  |
| ext_str5 | String | varchar(64) | NO |  |  | ext_str5 / ext_str5 | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| materialsubgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialsubgroupCode | String | varchar(64) | NO |  |  | กลุ่มวัสดุย่อย / materialsubgroup | labelText |  |  |
| materialsubgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALESTAXINVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `REFERENCE_PRICE_REFERENCE` varchar(64), `cn_temp_qty` decimal(10,0), `cn_temp_amount` decimal(21,5)

index: UNIQUE PRIMARY(SALESTAXINVOICEID
,DETAILORDERNO
) · SALESTAXINVOICE_MATERIAL(MATERIALID
) · UNIQUE SALESTAXINVOICE_UIL(SALESTAXINVOICEID
,DETAILORDERNO
) · salestaxinvoicesalestaxinvoicematerialitem_SALESTAXINVOICEID_idx(SALESTAXINVOICEID
) · saletaxinvoicematerialitem_cn_status_idx(cn_status
) · saletaxinvoicematerialitem_flowrefdocno_flowrefdetailorderno_idx(FLOW_REFDOCNO
,FLOW_REFDETAILORDERNO
)

### DepositItem — `salestaxinvoicesalestaxinvoicedeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelTextL | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างsettlement / remain_amount | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | Integer | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALESTAXINVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALESTAXINVOICEID
,DETAILORDERNO
) · UNIQUE SALESTAXINVOICE_UIL(SALESTAXINVOICEID
,DETAILORDERNO
)

### BillingItem — `salestaxinvoicesalestaxinvoicebillingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(64) | NO |  |  | รายการ / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่มสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มสุทธิ / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่มสุทธิ / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALESTAXINVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALESTAXINVOICEID
,DETAILORDERNO
) · UNIQUE SALESTAXINVOICE_UIL(SALESTAXINVOICEID
,DETAILORDERNO
)

### GLAccountItem — `salestaxinvoicesalestaxinvoiceglaccountitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | (ไม่มีคอลัมน์) |  |  |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | (ไม่มีคอลัมน์) |  |  |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบายรายการ / description | labelText |  |  |
| glaccountID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |
| glaccountCode | String | (ไม่มีคอลัมน์) |  |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Salestaxinvoiceextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoicetax_vat_amount(){_setValue_From_Field('tax_vat_amount', _get_Round_Number(_get_Summation_Field('tax_vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoicevat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('tax_vat_amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))*1.0)));}

/*calculate*/function Salestaxinvoicepay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoicediscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoiceprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoicetax_netamount_before_vat(){_setValue_From_Field('tax_netamount_before_vat', _get_Round_Number(_get_Summation_Field('tax_netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoicetax_netamount_after_vat(){_setValue_From_Field('tax_netamount_after_vat', _get_Round_Number(_get_Summation_Field('tax_netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoicenetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('tax_netamount_after_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')))*1.0)));}

/*calculate*/function Salestaxinvoiceamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Salestaxinvoicedeposit_before_vat(){_setValue_From_Field('deposit_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Salestaxinvoiceduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Salestaxinvoicedeposit_after_vat(){_setValue_From_Field('deposit_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormDepositItem')));}

/*calculate*/function Salestaxinvoicenetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('tax_netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)));}

/*calculate*/function Salestaxinvoicedeposit_vat(){_setValue_From_Field('deposit_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')));}

/*calculate*/function SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM_3( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemquantityconstrain(){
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

/*calculate*/function SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*calculate*/function SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))));}

/*calculate*/function SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))));}

/*calculate*/function SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Salestaxinvoicenetamount_before_vat(); }catch(Exception){}try {Salestaxinvoicedeposit_before_vat(); }catch(Exception){}try {Salestaxinvoicevat_amount(); }catch(Exception){}try {Salestaxinvoicedeposit_vat(); }catch(Exception){}try {SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat(); }catch(Exception){}try {Salestaxinvoiceduedate(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemamount(); }catch(Exception){}try {SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemnetamount_before_vat(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount(); }catch(Exception){}try {Salestaxinvoicenetamount_after_vat(); }catch(Exception){}try {Salestaxinvoiceextra_discount_amount(); }catch(Exception){}try {Salestaxinvoicetax_netamount_before_vat(); }catch(Exception){}try {SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemvat_amount(); }catch(Exception){}try {Salestaxinvoicepay_amount(); }catch(Exception){}try {Salestaxinvoiceamount(); }catch(Exception){}try {Salestaxinvoicetax_netamount_after_vat(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat(); }catch(Exception){}try {Salestaxinvoiceprevoius_discount_amount(); }catch(Exception){}try {Salestaxinvoicetax_vat_amount(); }catch(Exception){}try {Salestaxinvoicediscount_amount(); }catch(Exception){}try {Salestaxinvoicedeposit_after_vat(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.amount'){Salestaxinvoiceamount();}if(field == 'updateMaster.txDate'){Salestaxinvoiceduedate();}if(field == 'DeleteItemFormDepositItem.netamount_after_vat'){Salestaxinvoicenetamount_after_vat();Salestaxinvoicedeposit_after_vat();SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemvat_amount();SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemnetamount_before_vat();Salestaxinvoicedeposit_before_vat();Salestaxinvoicenetamount_before_vat();Salestaxinvoicevat_amount();Salestaxinvoicedeposit_vat();}if(field == 'DeleteItemFormBillingItem.quantity'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemamount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.pay_amount'){Salestaxinvoicepay_amount();}if(field == 'updateMaster.credit_term'){Salestaxinvoiceduedate();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Salestaxinvoicediscount_amount();}if(field == 'DeleteItemFormMaterialItem.tax_netamount_after_vat'){Salestaxinvoicetax_netamount_after_vat();Salestaxinvoicenetamount_after_vat();}if(field == 'DeleteItemFormBillingItem.extra_discount_amount'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormBillingItem.vat_value'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormBillingItem.discount_value'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Salestaxinvoiceprevoius_discount_amount();}if(field == 'DeleteItemFormMaterialItem.tax_netamount_before_vat'){Salestaxinvoicetax_netamount_before_vat();Salestaxinvoicenetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Salestaxinvoiceextra_discount_amount();}if(field == 'DeleteItemFormBillingItem.price_per_unit'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemamount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_value'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormDepositItem.vat_rate'){SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemvat_amount();SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemnetamount_before_vat();Salestaxinvoicedeposit_before_vat();Salestaxinvoicenetamount_before_vat();Salestaxinvoicevat_amount();Salestaxinvoicedeposit_vat();}if(field == 'DeleteItemFormMaterialItem.tax_vat_amount'){Salestaxinvoicetax_vat_amount();Salestaxinvoicevat_amount();} 
 
 try { flushAllField('DeleteItemFormBillingItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormBillingItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.quantity') {
  SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
SalestaxinvoiceMaterialItemSalestaxinvoiceMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemvat_amount(); }catch(Exception){}try {SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemvat_amount();SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemvat_amount();SalestaxinvoiceDepositItemSalestaxinvoiceDepositItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemamount(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount(); }catch(Exception){}try {SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemamount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemamount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemdiscount_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemvat_amount();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_before_vat();SalestaxinvoiceBillingItemSalestaxinvoiceBillingItemnetamount_after_vat();} 
 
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
business-documents type=Salestaxinvoice
  standard
    states
    task-list
  business-document name=Salestaxinvoice type=Salestaxinvoice version=1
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
  business-document name=STX type=STX version=1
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
      init-attribute-member businessdocument-from=STX data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Salestaxinvoice item-from=Master
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_vendorCode data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_P_STX_01_SUMVALUE
        init-attribute-display
          attributes filter-field=cn_status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ยอดออกลดหนี้ fieldname=cn_amount
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-to=cn_status data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=tax_vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=tax_netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=vat_rate data-to=vat_rate data-type=java.lang.Double isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=RV data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Rv item-from=Master
        attribute data-to=refDocDate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdoctype"}
        attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdocno"}
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-from=vat_businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_P_STX_01_SUMVALUE
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=settlement_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=collection_type
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceBillingItemModel name=BillingItem
    init-attribute
      init-attribute-member data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel
        attribute data-to=txType data-type=java.lang.String default-value=STX isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_STX_AfterCreate
    init-value
      init-attribute-member
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Integer name=pay_status process-expression=1
          attribute data-type=java.lang.Integer name=settlement_status process-expression=1
          attribute data-type=java.lang.Integer name=cn_status process-expression=1
          attribute data-type=java.lang.String name=billing_status process-expression=1
          attribute data-type=java.lang.Double name=vat_rate process-expression=7
          attribute data-type=java.lang.Integer name=undo_status process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceBillingItemModel name=BillingItem
    init-attribute
      init-attribute-member businessdocument-from=AR4 data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=($M.{"txType"}.equals("AR5")||$M.{"txType"}.equals("AR6"))?(((Model)QUERYDATA("select group_concat(distinct b.flow_refdocno order by b.flow_refdocno separator 
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-from=vat_businesspartner_name data-to=businesspartner_name data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_taxid data-to=businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_vatbranch data-to=customer_vatbranch data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_address data-to=businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_city data-to=businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_zipcode data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_country data-to=businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_tel data-to=businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=vat_branchCode data-type=java.lang.String isGroup=false process-expression=QUERYDATA("SELECT B.code,B.name as name,B.address,B.city,B.zipcode,B.country,B.tel from branchbranch A left join businessplacebusinessplace B on A.businessplacecode=B.code where A.code=
        attribute data-from=vat_businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=taxinvoice_customerName data-type=java.lang.String isGroup=false
        attribute data-from=storagelocationCode data-to=storagelocationCode data-type=java.lang.String isGroup=false
        attribute data-from=storagelocationtoCode data-to=storagelocationtoCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_STX_setVatbusiness
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=รหัสคู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=คู่ค้า fieldname=vat_businesspartner_name
          attribute caption=สาขาจดทะเบียน fieldname=vat_businesspartner_vatbranch
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คลังปลายทาง fieldname=storagelocationtoCode
          attribute caption=มูลค่าสุทธิ fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=ReferenceItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=มูลค่าสุทธิ fieldname=netamount_after_vat
            attribute caption=กลุ่มสินค้า fieldname=ref_materialName
        attributes data-from=ReferenceItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=billing_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=vat_rate data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0
          attribute data-to=undo_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-from=price_reference data-to=price_reference data-type=java.lang.String isGroup=false
          attribute data-from=discount_reference data-to=discount_reference data-type=java.lang.String isGroup=false
          attribute data-from=tag_price data-to=tag_price data-type=java.lang.Double isGroup=false
          attribute data-from=tag_price_reference data-to=tag_price_reference data-type=java.lang.String isGroup=false
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-from=ext_str1 data-to=ext_str1 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str2 data-to=ext_str2 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str3 data-to=ext_str3 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str4 data-to=ext_str4 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str5 data-to=ext_str5 data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR5 data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-from=vat_businesspartner_name data-to=businesspartner_name data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_taxid data-to=businesspartner_taxid data-type=java.lang.String isGroup=false
        attribute data-from=businesspartner_vatbranch data-to=customer_vatbranch data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_address data-to=businesspartner_address data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_city data-to=businesspartner_city data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_zipcode data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_country data-to=businesspartner_country data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_tel data-to=businesspartner_tel data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-from=vat_businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=taxinvoice_customerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_STX_setVatbusiness
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=รหัสคู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=คู่ค้า fieldname=vat_businesspartner_name
          attribute caption=สาขาจดทะเบียน fieldname=vat_businesspartner_vatbranch
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คลังปลายทาง fieldname=storagelocationtoCode
          attribute caption=มูลค่าสุทธิ fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=1 name=ReferenceItem
            attribute caption=รายการ fieldname=materialName
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=มูลค่าสุทธิ fieldname=netamount_after_vat
            attribute caption=กลุ่มสินค้า fieldname=ref_materialName
        attributes data-from=ReferenceItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=billing_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-to=vat_rate data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0
          attribute data-to=undo_status data-type=java.lang.Integer isGroup=false process-expression=1
          attribute data-from=st_cost_per_unit data-to=st_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=ma_cost_per_unit data-to=ma_cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_per_unit data-to=cost_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=cost_amount data-to=cost_amount data-type=java.lang.Double isGroup=false
          attribute data-from=ext_str1 data-to=ext_str1 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str2 data-to=ext_str2 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str3 data-to=ext_str3 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str4 data-to=ext_str4 data-type=java.lang.String isGroup=false
          attribute data-from=ext_str5 data-to=ext_str5 data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR6 data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$VC.getString("COMPANY_NAME_TH")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$VC.getString("COMPANY_TAXID")
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$VC.getString("COMPANY_ADDRESS_TH1")+" "+$VC.getString("COMPANY_ADDRESS_TH2")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$VC.getString("COMPANY_PROVINCE_TH")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$VC.getString("COMPANY_ZIPCODE_TH")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$VC.getString("COMPANY_COUNTRY_TH")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$VC.getString("COMPANY_TEL")
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "STX" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-from=vat_businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=taxinvoice_customerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "STX" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attributes filter-field_1=null filter-field_2=null filter-field_3=null filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=ยอดเงินรวมภาษีสุทธิ fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=vat_rate data-to=vat_rate data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-to=refDocDate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdoctype"}
        attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdocno"}
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-from=vat_businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_P_STX_01_SUMVALUE
        init-attribute-display
          attributes filter-field=status filter-field_1=null filter-field_2=null filter-field_3=null filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=ค่ารวมสุทธิ fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=settlement_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB5 data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-to=refDocDate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdoctype"}
        attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdocno"}
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=vat_type data-to=vat_type data-type=java.lang.Integer isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-from=vat_businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_P_STX_01_SUMVALUE
        init-attribute-display
          attributes filter-field=status filter-field_1=null filter-field_2=null filter-field_3=null filter-value=1 filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่ารวมสุทธิ fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=settlement_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-from=netamount_before_vat data-to=tax_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=tax_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=tax_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
  business-document name=QSTX type=QSTX version=1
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
      attribute-member data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceBillingItemModel name=BillingItem
    init-attribute
      init-attribute-member businessdocument-from=QSO data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-from=credit_term data-to=credit_term data-type=java.lang.Integer isGroup=false
        attribute data-from=duedate data-to=duedate data-type=java.sql.Date isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=vat_businesspartner_name data-to=businesspartner_name data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_vatbranch data-to=customer_vatbranch data-type=java.lang.String isGroup=false
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QSTX-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=vat_businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartnerName data-to=taxinvoice_customerName data-type=java.lang.String isGroup=false
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-to=taxinvoice_vendorName data-type=java.lang.String isGroup=false process-expression=$F.{"BusinesspartnerFacade","S000"}.getString("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QSTX-01"
        predefine-mappings
          predefine-mapping ⇒ QSTX_P_002_InitialSTXCalMatItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้จ่ายเงิน fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้สร้าง fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes filter-field=billing_status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"netamount_before_vat"}+$ITEM.{"vat_amount"}
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_extra_discount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_adjust data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=billing_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=settlement_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=cn_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=QAR data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=vat_businesspartner_name data-to=businesspartner_name data-type=java.lang.String isGroup=false
        attribute data-from=vat_businesspartner_vatbranch data-to=customer_vatbranch data-type=java.lang.String isGroup=false
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QSTX-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=taxinvoice_customerCode data-type=java.lang.String isGroup=false
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-to=taxinvoice_vendorName data-type=java.lang.String isGroup=false process-expression=$F.{"BusinesspartnerFacade","S000"}.getString("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QSTX-01"
        predefine-mappings
          predefine-mapping ⇒ QSTX_P_002_InitialSTXCalMatItem
        init-attribute-display
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=ชื่อผู้จ่ายเงิน fieldname=payer_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=ผู้ขาย fieldname=createbyName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เอกสารอ้างอิง fieldname=refDocNo
          attributes name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่าสุทธิ fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel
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
          attribute data-to=billing_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=netamount_after_vat data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-to=pay_status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel
        attribute data-to=txType data-type=java.lang.String default-value=QSTX isGroup=false
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QSTX-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression="S000"
        attribute data-to=taxinvoice_vendorName data-type=java.lang.String isGroup=false process-expression=$F.{"BusinesspartnerFacade","S000"}.getString("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QSTX-01"
        predefine-mappings
          predefine-mapping ⇒ QSTX_P_001_InitialSTX
    init-value
      init-attribute-member
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=billing_status process-expression=1
          attribute data-type=java.lang.Integer name=settlement_status process-expression=1
          attribute data-type=java.lang.Integer name=pay_status process-expression=1
          attribute data-type=java.lang.Integer name=cn_status process-expression=1
          attribute data-type=java.lang.Integer name=undo_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceBillingItemModel name=BillingItem
        attributes class-name=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceGLAccountItemModel name=GLAccountItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`ATX_LOAD_STX_UNDO_GLTX`, `F_31_02_03_Update_payAmount_STX_from_PV`, `F_31_02_03_Update_payAmount_STX_from_PV_UNDO`, `F_31_02_13_Update_STX_MatPayamount`, `F_32_02_01_Update_Payamount`, `F_32_02_01_Update_Payamount_UNDO`, `F_32_02_02_AfterCreate1_STX`, `F_32_02_02_AfterCreate_STX`, `F_32_02_03_Update_CN_DN_amount`, `F_32_02_03_Update_CN_DN_amount_UNDO`, `F_32_02_03_Update_CN_DN_amount_temp`, `F_32_02_03_setTaxno_STX`, `F_32_02_05_Create_STX_BY_AR_notRef`, `F_32_02_07_Update_settle_STX_from_PV`, `F_32_02_07_Update_settle_STX_from_PV_UNDO`, `F_32_02_08_RV_update_MatPay_amount`, `F_32_02_08_RV_update_MatPay_amount_CLR`, `F_32_02_08_RV_update_MatPay_amount_CLR_undo`, `F_32_02_08_RV_update_MatPay_amount_UNDO`, `F_32_02_09_CLR_Update_STX`, `F_32_02_09_CLR_Update_STX_undo`, `F_32_02_10_Update_STX_payamount_from_STM`, `F_32_02_10_Update_STX_payamount_from_STM_Undo`, `F_32_02_11_Update_STX_MaterialItem_payamount_from_STM`, `F_32_02_11_Update_STX_MaterialItem_payamount_from_STM_Undo`, `F_32_02_12_Create_STX_From_STM`, `F_32_02_13_Create_STX_By_AR_List`, `F_65_08_Update_AdjustVat_STX`, `GEN_FI_AR3_UPDATE_STX`, `GEN_FI_AR3_UPDATE_STX_UNDO`, `GEN_FI_AfterCreate_STX`, `GEN_FI_INITIAL_STX`, `GEN_FI_Initial_VatBusinesspartner_STX`, `GEN_FI_OB5_Update_UsedAmount_STX`, `GEN_FI_OB5_Update_UsedAmount_STX_undo`, `GEN_FI_PV_Update_STX_AR5`, `GEN_FI_PV_Update_STX_AR5_UNDO`, `GEN_FI_P_UPDATE_STX_cnamount_BY_DepositItem`, `GEN_FI_P_UPDATE_STX_payamount_BY_DepositItem`, `GEN_FI_P_Update_PayAmount_STX_byCAR`, `GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO`, `GEN_FI_P_Update_PayAmount_STX_byCN`, `GEN_FI_P_Update_PayAmount_STX_byCN_UNDO`, `GEN_FI_P_Update_STX_fromCSTX`, `GEN_FI_RV_UPDATE_STX`, `GEN_FI_RV_UPDATE_STX_01`, `GEN_FI_RV_UPDATE_STX_UNDO`, `GEN_FI_STX_AfterCreate`, `GEN_FI_STX_setVatbusiness`, `GEN_FI_SetInvoice_AR_to_STX`, `GEN_FI_SetInvoice_RV_to_STX`, `GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV`, `GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV_UNDO`, `GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV`, `GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR`, `GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR_undo`, `GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_UNDO`, `GEN_PC_Create_STX_BY_AR`, `GEN_PC_Create_STX_BY_GLTX`, `GEN_PC_Create_STX_BY_OB`, `GEN_PC_Create_STX_BY_RV`, `GEN_SD_OB_Update_STX_CN`, `GEN_SD_P_STX_01_SUMVALUE`, `GEN_SD_P_Update_STX_from_AR5`, `GEN_SD_UpdateSTX_Reserve_fromOB5`, `GEN_SD_UpdateSTX_unReserve_fromOB5_undo`, `QRV_P_006_UpdateSTX`, `QRV_P_008_RevertSTX`, `QSTX_P_001_InitialSTX`, `QSTX_P_002_InitialSTXCalMatItem`, `QSTX_P_003_InitialSTXFromAR`, `Update_STX_By_Consigment_Undo`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

