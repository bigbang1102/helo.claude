# Settlement —  ใบปรับปรุงหนี้ (STM) / ใบปรับปรุงหนี้ (STM)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SettlementFacade |
| โมดูล | AC |
| ตารางหลัก | `settlementsettlement` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | STM,Settlement |
| ใช้ใน BP | GEN_FI_010_Settlement, Test_Settlement |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `settlementsettlement` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| multi_businesspartner | Boolean | char(1) | NO | N |  | คู่ค้าหลายราย / multi_businesspartner | boolean |  |  |
| creditterm | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / creditterm | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| from_date_settlement | Date | date | NO |  |  | จากวันที่ Settlement / from_date_settlement | labelDate |  |  |
| to_date_settlement | Date | date | NO |  |  | ถึงวันที่ Settlement / to_date_settlement | labelDate |  |  |
| post_remark | String | varchar(64) | NO |  |  | คำอธิบายรายการลงบัญชี / post_remark | textarea |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | textarea |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| consigmentlog_id | Long | decimal(10,0) | NO | 0 |  | เลขที่ Consignment Log / consigmentlog_id | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| ap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษี (เจ้าหนี้) / ap_netamount_before_vat | textNumber2p |  |  |
| ap_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (เจ้าหนี้) / ap_vat | textNumber2p |  |  |
| ap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษี (เจ้าหนี้) / ap_netamount_after_vat | textNumber2p |  |  |
| ap_prepaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้า (เจ้าหนี้) / ap_prepaid_amount | textNumber2p |  |  |
| ap_prepaid_amount_remain | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้าแล้ว (เจ้าหนี้) / ap_prepaid_amount_remain | textNumber2p |  |  |
| ap_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง (เจ้าหนี้) / ap_unpaid_amount | textNumber2p |  |  |
| pv_payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / pv_payment_medium_amount | textNumber2p |  |  |
| pv_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระ (เจ้าหนี้) / pv_pay_amount | textNumber2p |  |  |
| pv_witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหักณ.ที่จ่าย / pv_witholdingtax_amount | textNumber2p |  |  |
| purchase_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด (ซื้อ) / purchase_discount_amount | textNumber2p |  |  |
| total_ap_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรายการเจ้าหนี้สุทธิ / total_ap_amount | textNumber2p |  |  |
| ar_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษี (ลูกหนี้) / ar_netamount_before_vat | textNumber2p |  |  |
| ar_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (ลูกหนี้) / ar_vat | textNumber2p |  |  |
| ar_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษี (ลูกหนี้) / ar_netamount_after_vat | textNumber2p |  |  |
| ar_prepaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้า (ลูกหนี้) / ar_prepaid_amount | textNumber2p |  |  |
| ar_prepaid_amount_remain | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระก่อนหน้าแล้ว (ลูกหนี้) / ar_prepaid_amount_remain | textNumber2p |  |  |
| ar_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง (ลูกหนี้) / ar_unpaid_amount | textNumber2p |  |  |
| rv_payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับชำระครั้งนี้ / rv_payment_medium_amount | textNumber2p |  |  |
| rv_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระ (ลูกหนี้) / rv_pay_amount | textNumber2p |  |  |
| rv_witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดถูกหักณ.ที่จ่ายครั้งนี้ / rv_witholdingtax_amount | textNumber2p |  |  |
| sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด (ขาย) / sales_discount_amount | textNumber2p |  |  |
| total_ar_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรายการลูกหนี้สุทธิ / total_ar_amount | textNumber2p |  |  |
| newap_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า (เจ้าหนี้ใหม่) / newap_amount | textNumber2p |  |  |
| newap_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (เจ้าหนี้ใหม่) / newap_discount_amount | textNumber2p |  |  |
| newap_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษี (เจ้าหนี้ใหม่) / newap_netamount_before_vat | textNumber2p |  |  |
| newap_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (เจ้าหนี้ใหม่) / newap_vat_amount | textNumber2p |  |  |
| newap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษี (เจ้าหนี้ใหม่) / newap_netamount_after_vat | textNumber2p |  |  |
| newar_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า (ลูกหนี้ใหม่) / newar_amount | textNumber2p |  |  |
| newar_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (ลูกหนี้ใหม่) / newar_discount_amount | textNumber2p |  |  |
| newar_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษี (ลูกหนี้ใหม่) / newar_netamount_before_vat | textNumber2p |  |  |
| newar_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (ลูกหนี้ใหม่) / newar_vat_amount | textNumber2p |  |  |
| newar_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษี (ลูกหนี้ใหม่) / newar_netamount_after_vat | textNumber2p |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(50) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | ชื่อคู่ค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| payee_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payee_businesspartnerCode | String | varchar(50) | NO |  |  | ผู้รับเงิน / payee_businesspartner | text |  |  |
| payee_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  | MUL | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `AR_CLEARING_AMOUNT` decimal(21,5), `AP_CLEARING_AMOUNT` decimal(21,5), `INIT_TYPE` varchar(64), `PROJECTNO` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · settlement_flow_refdocno_idx(FLOW_REFDOCNO
) · settlement_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · settlement_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · settlement_index_createbyname(CREATEBYNAME
) · settlement_index_status(STATUS
) · settlement_index_txdate(TXDATE
) · settlement_index_txtype(TXTYPE
) · settlement_refdocno_idx(REFDOCNO
) · settlement_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · UNIQUE settlementsettlement_UIL(TXNO
)

### APItem — `settlementsettlementapitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `CLEARING_AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### APPrepaidItem — `settlementsettlementapprepaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | YES |  |  | หมายเหต / Remark | textarea | Y |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### APCreditNoteItem — `settlementsettlementapcreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText |  |  |
| creditnote_txdate | Date | date | NO |  |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### APInvoiceItem — `settlementsettlementapinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| taxinvoice_vendor_vatbranch | String | varchar(64) | NO |  |  | สาขาผู้ขาย / taxinvoice_vendor_vatbranch | labelText |  |  |
| customer_vatbranch | String | varchar(64) | NO |  |  | สาขาผู้ซือตามใบกำกับภาษี / customer_vatbranch | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | eba_labelNumber2pR |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะการชำระเงิน / pay_status | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taxinvoice_vendorCode | String | varchar(50) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(50) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### PaymentItem — `settlementsettlementpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(50) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(50) | NO |  |  | สั่งจ่ายในนาม / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| paymentmethodCode | String | varchar(50) | NO |  |  | ชำระโดย / paymentmethod | labelText | Y |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| paymedium_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymedium_booknoCode | String | varchar(50) | NO |  |  | เล่มที่เช็ค / paymedium_bookno | labelText |  |  |
| paymedium_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
)

### PVWitholdingtaxItem — `settlementsettlementpvwitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | YES |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | labelText | Y |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | eba_labelNumber2pR |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จะคำนวณภาษี / pay_amount_before_vat | eba_labelNumber2pR |  |  |
| witholdingtax_rate | String | varchar(64) | NO |  |  | อัตราภาษีที่หัก / witholdingtax_rate | labelText |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| witholdingtax_condition | String | varchar(64) | NO |  |  | เงื่อนไขการหัก / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| witholdingtax_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่น / witholdingtax_year | eba_labelNumberR |  |  |
| witholdingtax_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่น / witholdingtax_month | eba_labelNumberR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtax_vendorCode | String | varchar(50) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก / witholdingtax_vendor | labelText | Y |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxtypeCode | String | varchar(50) | NO |  |  | หมวดภาษีหักณ ที่จ่าย / taxtype | labelText |  |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtaxCode | String | varchar(50) | NO |  |  | ประเภทเงินได้ทีจ่าย / witholdingtax | labelText | Y |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  | Y |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### APNewInvoiceItem — `settlementsettlementapnewinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(50) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ARItem — `settlementsettlementaritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `CLEARING_AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ARPrepaidItem — `settlementsettlementarprepaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | String | varchar(64) | NO |  |  | สถานะการ settlement / settlement_status | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ARCreditNoteItem — `settlementsettlementarcreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText |  |  |
| creditnote_txdate | Date | date | NO |  |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| remain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดชำระ / remain_amount | eba_labelNumber2pR |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| stx_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ STX / stx_detailorderno | eba_labelNumberR |  |  |
| stx_txno | String | varchar(50) | NO |  |  | เลขที่ STX / stx_txno | labelText |  |  |
| stx_txtype | String | varchar(20) | NO |  |  | ประเภท STX / stx_txtype | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| parent_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงภายนอก / parent_refdetailorderno | eba_labelNumberR |  |  |
| parent_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / parent_refdocdate | labelDate |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartnerName | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · settlementarcreditnote_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · settlementarcreditnote_flow_refdocno_idx(FLOW_REFDOCNO
) · settlementarcreditnote_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · settlementarcreditnote_materialcode_idx(MATERIALCODE
) · settlementarcreditnote_materialid_idx(MATERIALID
)

### ARInvoiceItem — `settlementsettlementarinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(50) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(50) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ReceiveItem — `settlementsettlementreceiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(50) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(50) | NO |  |  | สั่งจ่ายในนาม / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| receivemethodCode | String | varchar(50) | NO |  |  | ชำระโดย / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| cheque_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cheque_booknoCode | String | varchar(50) | NO |  |  | เล่มที่เช็ค / cheque_bookno | labelText |  |  |
| cheque_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
)

### RVWitholdingtaxItem — `settlementsettlementrvwitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | YES |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | labelText | Y |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จะคำนวณภาษี / pay_amount_before_vat | eba_labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| witholdingtax_rate | String | varchar(64) | NO |  |  | อัตราภาษีที่หัก / witholdingtax_rate | labelText |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_vendorCode | String | varchar(50) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก / witholdingtax_vendor | labelText | Y |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_customerCode | String | varchar(50) | NO |  |  | ผู้มีหน้าที่หัก / witholdingtax_customer | labelText |  |  |
| witholdingtax_customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtaxCode | String | varchar(50) | NO |  |  | ประเภทเงินได้ทีจ่าย / witholdingtax | labelText | Y |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
)

### ARNewInvoiceItem — `settlementsettlementarnewinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| stx_txno | String | varchar(50) | NO |  |  | เลขที่ STX / stx_txno | labelText |  |  |
| stx_txtype | String | varchar(20) | NO |  |  | ประเภท STX / stx_txtype | labelText |  |  |
| stx_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ STX / stx_detailorderno | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| parent_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงภายนอก / parent_refdetailorderno | eba_labelNumberR |  |  |
| parent_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / parent_refdocdate | labelDate |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(50) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · settlementarnewinvoice_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · settlementarnewinvoice_flow_refdocno_idx(FLOW_REFDOCNO
) · settlementarnewinvoice_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · settlementarnewinvoice_materialcode_idx(MATERIALCODE
) · settlementarnewinvoice_materialid_idx(MATERIALID
)

### ReferencePTXItem — `settlementsettlementreferenceptxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| unpaid_amount | String | varchar(64) | NO |  |  | ยอดคงค้าง / unpaid_amount | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจ่าย / pay_amount | eba_labelNumber2pR |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะการชำระเงิน / pay_status | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(50) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(50) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ReferenceSTXItem — `settlementsettlementreferencestxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | eba_labelNumber2pR |  |  |
| unpaid_amount | String | varchar(64) | NO |  |  | ยอดคงค้าง / unpaid_amount | eba_labelNumber2pR |  |  |
| pay_amount | String | varchar(64) | NO |  |  | ยอดจ่าย / pay_amount | eba_labelNumber2pR |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะการชำระเงิน / pay_status | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(50) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(50) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText | Y |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · rvmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · rvmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### AttachItem — `settlementsettlementattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
)

### SharedexpenseItem — `settlementsettlementsharedexpenseitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| ob_txno | String | varchar(64) | NO |  |  | เลขที่ OB / ob_txno | labelText |  |  |
| ob_txtype | String | varchar(64) | NO |  |  | ประเภท OB / ob_txtype | labelText |  |  |
| ob_txdate | Date | date | NO |  |  | วันที่ OB / ob_txdate | labelDate |  |  |
| ob_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ OB / ob_detailorderno | eba_labelNumberR |  |  |
| ob_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย(OB) / Price(OB) | eba_labelNumber2pR |  |  |
| ob_discount_value | String | varchar(64) | NO |  |  | GP(OB) / GP(OB) | labelText |  |  |
| ob_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า(OB) / Amount(OB) | eba_labelNumber2pR |  |  |
| stx_txno | String | varchar(64) | NO |  |  | เลขที่ STX / stx_txno | labelText |  |  |
| stx_txtype | String | varchar(64) | NO |  |  | ประเภท STX / stx_txtype | labelText |  |  |
| stx_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ STX / stx_detailorderno | eba_labelNumberR |  |  |
| stx_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย(STX) / Price(STX) | eba_labelNumber2pR |  |  |
| stx_discount_value | String | varchar(64) | NO |  |  | GP(STX) / GP(STX) | labelText |  |  |
| stx_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า(STX) / Amount(STX) | eba_labelNumber2pR |  |  |
| own_shared_amount | Double | decimal(21,5) | NO | 0.00000 |  | Shared บริษัท / own_shared_amount | eba_labelNumber2pR |  |  |
| store_shared_amount | Double | decimal(21,5) | NO | 0.00000 |  | Shared ร้าน / store_shared_amount | eba_labelNumber2pR |  |  |
| shared_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอด Share / shared_amount | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(50) | NO |  |  | promotion / promotion | labelText |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `SPECIALCONDITIONID` decimal(10,0), `SPECIALCONDITIONCODE` varchar(50), `SPECIALCONDITIONNAME` varchar(64), `OB_REFDETAILORDERNO` decimal(10,0), `STX_REFDETAILORDERNO` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
)

### TradediscountItem — `settlementsettlementtradediscountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| ob_txno | String | varchar(64) | NO |  |  | เลขที่ OB / ob_txno | labelText |  |  |
| ob_txtype | String | varchar(64) | NO |  |  | ประเภท OB / ob_txtype | labelText |  |  |
| ob_txdate | Date | date | NO |  |  | วันที่ OB / ob_txdate | labelDate |  |  |
| ob_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ OB / ob_detailorderno | eba_labelNumberR |  |  |
| ob_tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / Tag Price | eba_labelNumber2pR |  |  |
| ob_tag_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด (Sell Out) / Discount (Sell Out) | eba_labelNumber2pR |  |  |
| ob_tag_discount_rate | String | varchar(64) | NO |  |  | %ส่วนลด (Sell Out) / % Discount (Sell Out) | labelText |  |  |
| ob_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย(OB) / Price(OB) | eba_labelNumber2pR |  |  |
| ob_discount_value | String | varchar(50) | NO |  |  | GP(OB) / GP(OB) | labelText |  |  |
| ob_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า(OB) / Amount(OB) | eba_labelNumber2pR |  |  |
| stx_tag_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด (Sell In) / Discount (Sell In) | eba_labelNumber2pR |  |  |
| stx_tag_discount_rate | String | varchar(64) | NO |  |  | %ส่วนลด (Sell In) / % Discount (Sell In) | labelText |  |  |
| stx_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย(STX) / Price(STX) | eba_labelNumber2pR |  |  |
| stx_discount_value | String | varchar(64) | NO |  |  | GP(STX) / GP(STX) | labelText |  |  |
| stx_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า(STX) / Amount(STX) | eba_labelNumber2pR |  |  |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอด Share / diff_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| stx_txno | String | varchar(64) | NO |  |  | เลขที่ STX / stx_txno | labelText |  |  |
| stx_txtype | String | varchar(64) | NO |  |  | ประเภท STX / stx_txtype | labelText |  |  |
| stx_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ STX / stx_detailorderno | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(50) | NO |  |  | promotion / promotion | labelText |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `SPECIALCONDITIONID` decimal(10,0), `SPECIALCONDITIONCODE` varchar(50), `SPECIALCONDITIONNAME` varchar(64), `OB_REFDETAILORDERNO` decimal(10,0), `STX_REFDETAILORDERNO` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
) · settlementtradediscount_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · settlementtradediscount_flow_refdocno_idx(FLOW_REFDOCNO
) · settlementtradediscount_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · settlementtradediscount_materialcode_idx(MATERIALCODE
) · settlementtradediscount_materialid_idx(MATERIALID
)

### ARConsignItem — `settlementsettlementarconsignitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| type_match | String | varchar(64) | NO |  |  | ประเภท OB / type_match | select |  | opt: type_match |
| ob_txno | String | varchar(64) | NO |  |  | เลขที่ OB / ob_txno | labelText |  |  |
| ob_txtype | String | varchar(64) | NO |  |  | ประเภท OB / ob_txtype | labelText |  |  |
| ob_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ OB / ob_detailorderno | eba_labelNumberR |  |  |
| ob_tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / Tag Price | eba_labelNumber2pR |  |  |
| ob_tag_discount_amount | Double | varchar(64) | NO |  |  | มูลค่าส่วนลด (Sell Out) / Discount (Sell Out) | eba_labelNumber2pR |  |  |
| ob_tag_discount_rate | String | varchar(64) | NO |  |  | %ส่วนลด (Sell Out) / % Discount (Sell Out) | labelText |  |  |
| ob_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย(OB) / Price(OB) | eba_labelNumber2pR |  |  |
| ob_discount_value | String | decimal(21,5) | NO | 0.00000 |  | GP(OB) / GP(OB) | labelText |  |  |
| stx_txno | String | varchar(64) | NO |  |  | เลขที่ STX / stx_txno | labelText |  |  |
| stx_txtype | String | varchar(64) | NO |  |  | ประเภท STX / stx_txtype | labelText |  |  |
| stx_detailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ STX / stx_detailorderno | eba_labelNumberR |  |  |
| stx_tag_discount_amount | String | varchar(64) | NO |  |  | มูลค่าส่วนลด (Sell In) / Discount (Sell In) | eba_labelNumber2pR |  |  |
| stx_tag_discount_rate | String | varchar(64) | NO |  |  | %ส่วนลด (Sell In) / % Discount (Sell In) | labelText |  |  |
| stx_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย(STX) / Price(STX) | eba_labelNumber2pR |  |  |
| stx_discount_value | String | varchar(64) | NO |  |  | GP(STX) / GP(STX) | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| clr_status | String | varchar(20) | NO | 1 |  | สถานะทำใบวางบิล / clr_status | labelText |  |  |
| ob5_txno | String | varchar(50) | NO |  |  | เลขที่ OB5 / ob5_txno | labelText | Y |  |
| ob5_txtype | String | varchar(20) | NO |  |  | ประเภท OB5 / ob5_txtype | labelText |  |  |
| ob5_detailorderno | Integer | decimal(10,0) | NO |  |  | ลำดับที่ OB5 / ob5_detailorderno | eba_labelNumberR | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | promotion / promotion | labelText |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `OB_AMOUNT` decimal(21,5), `STX_AMOUNT` decimal(21,5), `OB_REFDETAILORDERNO` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
)

### ReturnItem — `settlementsettlementreturnitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| ob5_txno | String | varchar(64) | YES |  |  | เลขที่ OB5 / ob5_txno | labelText | Y |  |
| ob5_txtype | String | varchar(64) | NO |  |  | ประเภท OB5 / ob5_txtype | labelText |  |  |
| ob5_txdate | Date | date | NO |  |  | วันที่ OB5 / ob5_txdate | labelDate |  |  |
| ob5_detailorderno | Integer | decimal(10,0) | YES | 0 |  | ลำดับที่ OB5 / ob5_detailorderno | eba_labelNumberR | Y |  |
| ob5_tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / ob5_tag_price | eba_labelNumber2pR |  |  |
| ob5_tag_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / ob5_tag_discount_amount | eba_labelNumber2pR |  |  |
| ob5_tag_discount_rate | String | varchar(64) | NO |  |  | %ส่วนลด / ob5_tag_discount_rate | labelText |  |  |
| ob5_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขาย / ob5_price_per_unit | eba_labelNumber2pR |  |  |
| ob5_discount_value | String | varchar(64) | NO |  |  | GP / ob5_discount_value | labelText |  |  |
| ob5_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / ob5_amount | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | promotion / promotion | labelText |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SETTLEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SETTLEMENTID
,DETAILORDERNO
) · UNIQUE SETTLEMENT_UIL(SETTLEMENTID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Settlementap_prepaid_amount(){_setValue_From_Field('ap_prepaid_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormAPPrepaidItem')));}

/*calculate*/function Settlementap_unpaid_amount(){_setValue_From_Field('ap_unpaid_amount', _get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormAPItem')));}

/*calculate*/function Settlementrv_payment_medium_amount(){_setValue_From_Field('rv_payment_medium_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormReceiveItem')));}

/*calculate*/function Settlementar_prepaid_amount(){_setValue_From_Field('ar_prepaid_amount', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARPrepaidItem')));}

/*calculate*/function Settlementar_unpaid_amount(){_setValue_From_Field('ar_unpaid_amount', _get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormARItem')));}

/*calculate*/function Settlementrv_witholdingtax_amount(){_setValue_From_Field('rv_witholdingtax_amount', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormRVWitholdingtaxItem')));}

/*calculate*/function Settlementtotal_ap_amount(){_setValue_From_Field('total_ap_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormAPPrepaidItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormAPItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormPVWitholdingtaxItem')))*1.0)+(_getValue_From_Field('purchase_discount_amount')*1.0)));}

/*calculate*/function Settlementar_netamount_before_vat(){_setValue_From_Field('ar_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormARItem')));}

/*calculate*/function Settlementnewap_discount_amount(){_setValue_From_Field('newap_discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormAPNewInvoiceItem')));}

/*calculate*/function Settlementpv_payment_medium_amount(){_setValue_From_Field('pv_payment_medium_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')));}

/*calculate*/function Settlementap_netamount_after_vat(){_setValue_From_Field('ap_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormAPItem')));}

/*calculate*/function Settlementrv_pay_amount(){_setValue_From_Field('rv_pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormARItem')));}

/*calculate*/function Settlementnewap_vat_amount(){_setValue_From_Field('newap_vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormAPNewInvoiceItem')));}

/*calculate*/function Settlementar_vat(){_setValue_From_Field('ar_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormARItem')));}

/*calculate*/function Settlementap_vat(){_setValue_From_Field('ap_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormAPItem')));}

/*calculate*/function Settlementar_netamount_after_vat(){_setValue_From_Field('ar_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARItem')));}

/*calculate*/function Settlementnewap_amount(){_setValue_From_Field('newap_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormAPNewInvoiceItem')));}

/*calculate*/function Settlementpv_pay_amount(){_setValue_From_Field('pv_pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormAPItem')));}

/*calculate*/function Settlementnewar_netamount_after_vat(){_setValue_From_Field('newar_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARNewInvoiceItem')));}

/*calculate*/function Settlementar_prepaid_amount_remain(){_setValue_From_Field('ar_prepaid_amount_remain', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormARPrepaidItem')));}

/*calculate*/function Settlementnewap_netamount_before_vat(){_setValue_From_Field('newap_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormAPNewInvoiceItem')));}

/*calculate*/function Settlementnewar_amount(){_setValue_From_Field('newar_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormARNewInvoiceItem')));}

/*calculate*/function Settlementnewap_netamount_after_vat(){_setValue_From_Field('newap_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormAPNewInvoiceItem')));}

/*calculate*/function Settlementpv_witholdingtax_amount(){_setValue_From_Field('pv_witholdingtax_amount', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormPVWitholdingtaxItem')));}

/*calculate*/function Settlementnewar_netamount_before_vat(){_setValue_From_Field('newar_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormARNewInvoiceItem')));}

/*calculate*/function Settlementnewar_discount_amount(){_setValue_From_Field('newar_discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormARNewInvoiceItem')));}

/*calculate*/function Settlementap_netamount_before_vat(){_setValue_From_Field('ap_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormAPItem')));}

/*calculate*/function Settlementnewar_vat_amount(){_setValue_From_Field('newar_vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormARNewInvoiceItem')));}

/*calculate*/function Settlementtotal_ar_amount(){_setValue_From_Field('total_ar_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARPrepaidItem')))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormARItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormReceiveItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormRVWitholdingtaxItem')))*1.0)+(_getValue_From_Field('sales_discount_amount')*1.0)));}

/*calculate*/function Settlementap_prepaid_amount_remain(){_setValue_From_Field('ap_prepaid_amount_remain', _get_Round_Number(_get_Summation_Field('remain_amount','DeleteItemFormAPPrepaidItem')));}

/*calculate*/function SettlementAPItemSettlementAPItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0));}

/*calculate*/function SettlementAPItemSettlementAPItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function SettlementAPCreditNoteItemSettlementAPCreditNoteItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function SettlementAPCreditNoteItemSettlementAPCreditNoteItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)));}

/*calculate*/function SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerCode(){_setValue_From_Field('customerCode', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerName(){_setValue_From_Field('customerName', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerID(){_setValue_From_Field('customerID', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function SettlementPVWitholdingtaxItemSettlementPVWitholdingtaxItemwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number((_getValue_From_Field('witholdingtax_rate')*0.01)*(_getValue_From_Field('pay_amount_before_vat')*1.0)));}

/*calculate*/function SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))));}

/*calculate*/function SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))));}

/*calculate*/function SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)));}

/*constrain*/function SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('APNewInvoiceItem.quantity','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('APNewInvoiceItem.quantity','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function SettlementARItemSettlementARItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0));}

/*calculate*/function SettlementARItemSettlementARItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function SettlementARPrepaidItemSettlementARPrepaidItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function SettlementARCreditNoteItemSettlementARCreditNoteItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)-((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)-(_getValue_From_Field('vat_amount')*1.0)))*1.0)));}

/*calculate*/function SettlementARCreditNoteItemSettlementARCreditNoteItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number((((_get_Round_Number(((_getValue_From_Field('netamount_after_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))))*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0))));}

/*calculate*/function SettlementARInvoiceItemSettlementARInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function SettlementARNewInvoiceItemSettlementARNewInvoiceItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))));}

/*calculate*/function SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))));}

/*calculate*/function SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0") || (getValueMAT('updateMaster', 'vat_type')=="2"))?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)):(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)-(_getValue_From_Field('vat_value')*1.0)):((((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0))*100/(100+(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0))))))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)));}

/*constrain*/function SettlementARNewInvoiceItemSettlementARNewInvoiceItemquantityconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('ARNewInvoiceItem.quantity','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('ARNewInvoiceItem.quantity','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Settlementtotal_ar_amount(); }catch(Exception){}try {Settlementar_netamount_after_vat(); }catch(Exception){}try {Settlementap_netamount_after_vat(); }catch(Exception){}try {Settlementnewar_netamount_before_vat(); }catch(Exception){}try {Settlementar_netamount_before_vat(); }catch(Exception){}try {Settlementnewap_amount(); }catch(Exception){}try {Settlementnewar_discount_amount(); }catch(Exception){}try {Settlementnewar_netamount_after_vat(); }catch(Exception){}try {Settlementap_netamount_before_vat(); }catch(Exception){}try {Settlementnewap_vat_amount(); }catch(Exception){}try {SettlementARCreditNoteItemSettlementARCreditNoteItemvat_amount(); }catch(Exception){}try {Settlementnewap_netamount_before_vat(); }catch(Exception){}try {Settlementnewap_discount_amount(); }catch(Exception){}try {Settlementpv_witholdingtax_amount(); }catch(Exception){}try {Settlementnewar_amount(); }catch(Exception){}try {SettlementARItemSettlementARItemnetamount_after_vat(); }catch(Exception){}try {Settlementnewar_vat_amount(); }catch(Exception){}try {Settlementnewap_netamount_after_vat(); }catch(Exception){}try {SettlementAPItemSettlementAPItemnetamount_after_vat(); }catch(Exception){}try {Settlementtotal_ap_amount(); }catch(Exception){}try {Settlementap_vat(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat(); }catch(Exception){}try {Settlementar_unpaid_amount(); }catch(Exception){}try {SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerID(); }catch(Exception){}try {Settlementrv_pay_amount(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat(); }catch(Exception){}try {SettlementARInvoiceItemSettlementARInvoiceItemnetamount_before_vat(); }catch(Exception){}try {SettlementPVWitholdingtaxItemSettlementPVWitholdingtaxItemwitholdingtax_amount(); }catch(Exception){}try {SettlementAPCreditNoteItemSettlementAPCreditNoteItemvat_amount(); }catch(Exception){}try {Settlementrv_witholdingtax_amount(); }catch(Exception){}try {SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerCode(); }catch(Exception){}try {Settlementar_prepaid_amount(); }catch(Exception){}try {SettlementAPItemSettlementAPItemnetamount_before_vat(); }catch(Exception){}try {Settlementpv_payment_medium_amount(); }catch(Exception){}try {Settlementar_prepaid_amount_remain(); }catch(Exception){}try {SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerName(); }catch(Exception){}try {Settlementap_prepaid_amount_remain(); }catch(Exception){}try {SettlementARItemSettlementARItemnetamount_before_vat(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemamount(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemamount(); }catch(Exception){}try {Settlementap_unpaid_amount(); }catch(Exception){}try {SettlementAPCreditNoteItemSettlementAPCreditNoteItemnetamount_before_vat(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount(); }catch(Exception){}try {Settlementap_prepaid_amount(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount(); }catch(Exception){}try {SettlementARCreditNoteItemSettlementARCreditNoteItemnetamount_after_vat(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat(); }catch(Exception){}try {SettlementARPrepaidItemSettlementARPrepaidItemnetamount_before_vat(); }catch(Exception){}try {Settlementpv_pay_amount(); }catch(Exception){}try {Settlementrv_payment_medium_amount(); }catch(Exception){}try {Settlementar_vat(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount(); }catch(Exception){}}if(field == 'DeleteItemFormAPItem.vat_amount'){Settlementap_vat();SettlementAPItemSettlementAPItemnetamount_before_vat();SettlementAPItemSettlementAPItemnetamount_after_vat();Settlementap_netamount_before_vat();Settlementtotal_ap_amount();Settlementap_netamount_after_vat();}if(field == 'DeleteItemFormPaymentItem.medium_amount'){Settlementtotal_ap_amount();Settlementpv_payment_medium_amount();}if(field == 'DeleteItemFormAPCreditNoteItem.netamount_after_vat'){SettlementAPCreditNoteItemSettlementAPCreditNoteItemvat_amount();SettlementAPCreditNoteItemSettlementAPCreditNoteItemnetamount_before_vat();}if(field == 'DeleteItemFormARPrepaidItem.netamount_after_vat'){Settlementar_prepaid_amount();Settlementtotal_ar_amount();SettlementARPrepaidItemSettlementARPrepaidItemnetamount_before_vat();}if(field == 'DeleteItemFormARNewInvoiceItem.quantity'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemamount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();Settlementnewar_netamount_before_vat();Settlementnewar_discount_amount();Settlementnewar_vat_amount();Settlementnewar_netamount_after_vat();Settlementnewar_amount();}if(field == 'DeleteItemFormAPNewInvoiceItem.discount_value'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();Settlementnewap_vat_amount();Settlementnewap_discount_amount();Settlementnewap_netamount_after_vat();Settlementnewap_netamount_before_vat();}if(field == 'DeleteItemFormPVWitholdingtaxItem.pay_amount_before_vat'){SettlementPVWitholdingtaxItemSettlementPVWitholdingtaxItemwitholdingtax_amount();Settlementtotal_ap_amount();Settlementpv_witholdingtax_amount();}if(field == 'updateMaster.sales_discount_amount'){Settlementtotal_ar_amount();}if(field == 'DeleteItemFormARNewInvoiceItem.discount_value'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();Settlementnewar_netamount_before_vat();Settlementnewar_discount_amount();Settlementnewar_vat_amount();Settlementnewar_netamount_after_vat();}if(field == 'DeleteItemFormAPPrepaidItem.netamount_after_vat'){Settlementap_prepaid_amount();Settlementtotal_ap_amount();}if(field == 'DeleteItemFormAPCreditNoteItem.vat_rate'){SettlementAPCreditNoteItemSettlementAPCreditNoteItemvat_amount();SettlementAPCreditNoteItemSettlementAPCreditNoteItemnetamount_before_vat();}if(field == 'DeleteItemFormARInvoiceItem.vat_amount'){SettlementARInvoiceItemSettlementARInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormAPItem.unpaid_amount'){Settlementap_unpaid_amount();}if(field == 'DeleteItemFormAPItem.pay_amount'){Settlementpv_pay_amount();}if(field == 'DeleteItemFormARInvoiceItem.netamount_after_vat'){SettlementARInvoiceItemSettlementARInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormReceiveItem.medium_amount'){Settlementrv_payment_medium_amount();Settlementtotal_ar_amount();}if(field == 'DeleteItemFormARItem.unpaid_amount'){Settlementar_unpaid_amount();}if(field == 'DeleteItemFormAPPrepaidItem.remain_amount'){Settlementap_prepaid_amount_remain();}if(field == 'DeleteItemFormARCreditNoteItem.vat_rate'){SettlementARCreditNoteItemSettlementARCreditNoteItemvat_amount();SettlementARCreditNoteItemSettlementARCreditNoteItemnetamount_after_vat();}if(field == 'updateMaster.purchase_discount_amount'){Settlementtotal_ap_amount();}if(field == 'DeleteItemFormRVWitholdingtaxItem.witholdingtax_amount'){Settlementrv_witholdingtax_amount();Settlementtotal_ar_amount();}if(field == 'DeleteItemFormARNewInvoiceItem.extra_discount_amount'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();Settlementnewar_netamount_before_vat();Settlementnewar_vat_amount();Settlementnewar_netamount_after_vat();}if(field == 'DeleteItemFormAPNewInvoiceItem.price_per_unit'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemamount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();Settlementnewap_vat_amount();Settlementnewap_discount_amount();Settlementnewap_amount();Settlementnewap_netamount_after_vat();Settlementnewap_netamount_before_vat();}if(field == 'DeleteItemFormARNewInvoiceItem.price_per_unit'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemamount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();Settlementnewar_netamount_before_vat();Settlementnewar_discount_amount();Settlementnewar_vat_amount();Settlementnewar_netamount_after_vat();Settlementnewar_amount();}if(field == 'DeleteItemFormARPrepaidItem.vat_amount'){SettlementARPrepaidItemSettlementARPrepaidItemnetamount_before_vat();}if(field == 'DeleteItemFormAPNewInvoiceItem.quantity'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemamount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();Settlementnewap_vat_amount();Settlementnewap_discount_amount();Settlementnewap_amount();Settlementnewap_netamount_after_vat();Settlementnewap_netamount_before_vat();}if(field == 'DeleteItemFormAPNewInvoiceItem.vat_value'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();Settlementnewap_vat_amount();Settlementnewap_netamount_after_vat();Settlementnewap_netamount_before_vat();}if(field == 'DeleteItemFormARItem.pay_amount'){Settlementrv_pay_amount();}if(field == 'DeleteItemFormARItem.vat_amount'){Settlementar_vat();SettlementARItemSettlementARItemnetamount_before_vat();SettlementARItemSettlementARItemnetamount_after_vat();Settlementar_netamount_after_vat();Settlementtotal_ar_amount();Settlementar_netamount_before_vat();}if(field == 'DeleteItemFormAPInvoiceItem.netamount_after_vat'){SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerCode();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerName();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerID();}if(field == 'DeleteItemFormARNewInvoiceItem.vat_value'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();Settlementnewar_netamount_before_vat();Settlementnewar_vat_amount();Settlementnewar_netamount_after_vat();}if(field == 'DeleteItemFormAPNewInvoiceItem.extra_discount_amount'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();Settlementnewap_vat_amount();Settlementnewap_netamount_after_vat();Settlementnewap_netamount_before_vat();}if(field == 'DeleteItemFormARPrepaidItem.remain_amount'){Settlementar_prepaid_amount_remain();}if(field == 'DeleteItemFormPVWitholdingtaxItem.witholdingtax_rate'){SettlementPVWitholdingtaxItemSettlementPVWitholdingtaxItemwitholdingtax_amount();Settlementtotal_ap_amount();Settlementpv_witholdingtax_amount();}if(field == 'DeleteItemFormAPInvoiceItem.vat_amount'){SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerCode();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerName();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerID();} 
 
 try { flushAllField('DeleteItemFormAPPrepaidItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormARPrepaidItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAPCreditNoteItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormARNewInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormARInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormRVWitholdingtaxItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormRVWitholdingtaxItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAPNewInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAPInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormARItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAPItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormARCreditNoteItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReceiveItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPVWitholdingtaxItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAPPrepaidItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormARPrepaidItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAPCreditNoteItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormARNewInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormARInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormRVWitholdingtaxItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormRVWitholdingtaxItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAPNewInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAPInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormARItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAPItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormARCreditNoteItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPVWitholdingtaxItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormAPNewInvoiceItem.quantity') {
  SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemquantityconstrain();
}if(field == 'DeleteItemFormARNewInvoiceItem.quantity') {
  SettlementARNewInvoiceItemSettlementARNewInvoiceItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemquantityconstrain();/*validate*/SettlementARNewInvoiceItemSettlementARNewInvoiceItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementAPItemSettlementAPItemnetamount_after_vat(); }catch(Exception){}try {SettlementAPItemSettlementAPItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_amount'){SettlementAPItemSettlementAPItemnetamount_before_vat();SettlementAPItemSettlementAPItemnetamount_after_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementAPCreditNoteItemSettlementAPCreditNoteItemvat_amount(); }catch(Exception){}try {SettlementAPCreditNoteItemSettlementAPCreditNoteItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){SettlementAPCreditNoteItemSettlementAPCreditNoteItemvat_amount();SettlementAPCreditNoteItemSettlementAPCreditNoteItemnetamount_before_vat();}if(field == 'updateMaster.netamount_after_vat'){SettlementAPCreditNoteItemSettlementAPCreditNoteItemvat_amount();SettlementAPCreditNoteItemSettlementAPCreditNoteItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerID(); }catch(Exception){}try {SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerCode(); }catch(Exception){}try {SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerName(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerCode();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerName();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerID();}if(field == 'updateMaster.vat_amount'){SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerCode();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerName();SettlementAPInvoiceItemSettlementAPInvoiceItemcustomerID();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementPVWitholdingtaxItemSettlementPVWitholdingtaxItemwitholdingtax_amount(); }catch(Exception){}}if(field == 'updateMaster.pay_amount_before_vat'){SettlementPVWitholdingtaxItemSettlementPVWitholdingtaxItemwitholdingtax_amount();}if(field == 'updateMaster.witholdingtax_rate'){SettlementPVWitholdingtaxItemSettlementPVWitholdingtaxItemwitholdingtax_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemamount(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount(); }catch(Exception){}try {SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemamount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemamount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemdiscount_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemvat_amount();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_before_vat();SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
SettlementAPNewInvoiceItemSettlementAPNewInvoiceItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementARItemSettlementARItemnetamount_after_vat(); }catch(Exception){}try {SettlementARItemSettlementARItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_amount'){SettlementARItemSettlementARItemnetamount_before_vat();SettlementARItemSettlementARItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementARPrepaidItemSettlementARPrepaidItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){SettlementARPrepaidItemSettlementARPrepaidItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){SettlementARPrepaidItemSettlementARPrepaidItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementARCreditNoteItemSettlementARCreditNoteItemvat_amount(); }catch(Exception){}try {SettlementARCreditNoteItemSettlementARCreditNoteItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){SettlementARCreditNoteItemSettlementARCreditNoteItemvat_amount();SettlementARCreditNoteItemSettlementARCreditNoteItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementARInvoiceItemSettlementARInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){SettlementARInvoiceItemSettlementARInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){SettlementARInvoiceItemSettlementARInvoiceItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemamount(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat(); }catch(Exception){}try {SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemamount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemamount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemdiscount_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){SettlementARNewInvoiceItemSettlementARNewInvoiceItemvat_amount();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_before_vat();SettlementARNewInvoiceItemSettlementARNewInvoiceItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  SettlementARNewInvoiceItemSettlementARNewInvoiceItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
SettlementARNewInvoiceItemSettlementARNewInvoiceItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Settlement
  standard
    states
    task-list
  business-document name=Settlement type=Settlement version=1
    states
    validation enable=true end-date=unbound start-date=18/11/2015 suspend=false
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
  business-document name=STM type=STM version=1
    validation enable=true end-date=unbound start-date=18/11/2015 suspend=false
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
        attributes class-name=red.inf.settlement.settlement.SettlementARItemModel name=ARItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_025
        attributes class-name=red.inf.settlement.settlement.SettlementAPItemModel name=APItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_026
        attributes class-name=red.inf.settlement.settlement.SettlementSalesTaxInvoiceItemModel name=SalesTaxInvoiceItem
        attributes class-name=red.inf.settlement.settlement.SettlementPurchaseTaxInvoiceItemModel name=PurchaseTaxInvoiceItem
        attributes class-name=red.inf.settlement.settlement.SettlementAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.settlement.settlement.SettlementModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=notuse name=ap_netamount_before_vat
        attribute hiddentype=notuse name=ap_vat
        attribute hiddentype=notuse name=ap_netamount_after_vat
        attribute hiddentype=notuse name=ap_prepaid_amount
        attribute hiddentype=notuse name=ap_prepaid_amount_remain
        attribute hiddentype=notuse name=ap_unpaid_amount
        attribute hiddentype=notuse name=pv_pay_amount
        attribute hiddentype=notuse name=ar_netamount_before_vat
        attribute hiddentype=notuse name=ar_vat
        attribute hiddentype=notuse name=ar_netamount_after_vat
        attribute hiddentype=notuse name=ar_prepaid_amount
        attribute hiddentype=notuse name=ar_prepaid_amount_remain
        attribute hiddentype=notuse name=ar_unpaid_amount
        attribute hiddentype=notuse name=rv_pay_amount
        attribute hiddentype=notuse name=sales_discount_amount
        attribute hiddentype=notuse name=newap_amount
        attribute hiddentype=notuse name=newap_discount_amount
        attribute hiddentype=notuse name=newap_netamount_before_vat
        attribute hiddentype=notuse name=newap_vat_amount
        attribute hiddentype=notuse name=newar_amount
        attribute hiddentype=notuse name=newar_discount_amount
        attribute hiddentype=notuse name=newar_netamount_before_vat
        attribute hiddentype=notuse name=newar_vat_amount
        attributes class-name=red.inf.settlement.settlement.SettlementAPItemModel name=APItem
        attributes class-name=red.inf.settlement.settlement.SettlementAPPrepaidItemModel name=APPrepaidItem
        attributes class-name=red.inf.settlement.settlement.SettlementAPCreditNoteItemModel name=APCreditNoteItem
        attributes class-name=red.inf.settlement.settlement.SettlementAPInvoiceItemModel name=APInvoiceItem
        attributes class-name=red.inf.settlement.settlement.SettlementPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.settlement.settlement.SettlementPVWitholdingtaxItemModel name=PVWitholdingtaxItem
        attributes class-name=red.inf.settlement.settlement.SettlementAPNewInvoiceItemModel name=APNewInvoiceItem
        attributes class-name=red.inf.settlement.settlement.SettlementARItemModel name=ARItem
        attributes class-name=red.inf.settlement.settlement.SettlementARPrepaidItemModel name=ARPrepaidItem
        attributes class-name=red.inf.settlement.settlement.SettlementARCreditNoteItemModel name=ARCreditNoteItem
        attributes class-name=red.inf.settlement.settlement.SettlementARInvoiceItemModel name=ARInvoiceItem
        attributes class-name=red.inf.settlement.settlement.SettlementReceiveItemModel name=ReceiveItem
        attributes class-name=red.inf.settlement.settlement.SettlementRVWitholdingtaxItemModel name=RVWitholdingtaxItem
        attributes class-name=red.inf.settlement.settlement.SettlementARNewInvoiceItemModel name=ARNewInvoiceItem
        attributes class-name=red.inf.settlement.settlement.SettlementReferencePTXItemModel name=ReferencePTXItem
        attributes class-name=red.inf.settlement.settlement.SettlementReferenceSTXItemModel name=ReferenceSTXItem
        attributes class-name=red.inf.settlement.settlement.SettlementAttachItemModel name=AttachItem
        attributes class-name=red.inf.settlement.settlement.SettlementSharedexpenseItemModel name=SharedexpenseItem
        attributes class-name=red.inf.settlement.settlement.SettlementTradediscountItemModel name=TradediscountItem
    init-attribute
      init-attribute-member data-type=red.inf.settlement.settlement.SettlementModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_SETTLEMENT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_36_01_02_Update_STM_RefPTX`, `F_36_01_03_Update_FIFO_Payment_to_RefPTX_STM`, `F_36_01_04_Update_STM_RefSTX`, `F_36_01_05_Update_FIFO_Payment_to_RefSTX_STM`, `F_36_01_06_Update_FIFO_PaymentAmount_to_APPrepaid_STM`, `F_36_01_07_Update_FIFO_PaymentAmount_to_ARPrepaid_STM`, `F_36_08_02_Update_STM_ARNewInvoice_TxNo`, `F_36_08_04_Update_STM_Tradediscount_TxNo`, `GEN_FI_INITIAL_SETTLEMENT`, `updateStatusConsigmentlogBySTM`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

