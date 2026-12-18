# Clr —  ใบวางบิล (CLR) / ใบเคลียร์เงินทดลอง

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ClrFacade |
| โมดูล | FI |
| ตารางหลัก | `clrclr` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CLR,Clr |
| ใช้ใน BP | GEN_FI_007_CLR |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `clrclr` (UAT ~0 แถว)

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
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | labelNumber2pR |  |  |
| ar_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดลดหนี้ / ar_netamount_after_vat | labelNumber2pR |  |  |
| ar_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดลดหนี้คงค้าง / ar_unpaid_amount | labelNumber2pR |  |  |
| positive_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มหนี้การค้า / positive_adjust | textNumber2p |  |  |
| negative_adjust | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดหนี้การค้า / negative_adjust | textNumber2p |  |  |
| positive_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มหนี้อัตราแลกเปลี่ยน / positive_adjust_from_exchangerate | textNumber2p |  |  |
| negative_adjust_from_exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดหนี้อัตราแลกเปลี่ยน / negative_adjust_from_exchangerate | textNumber2p |  |  |
| positive_adjust_from_other | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงเพิ่มหนี้อื่นๆ / positive_adjust_from_other | textNumber2p |  |  |
| negative_adjust_from_other | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงลดหนี้อื่นๆ / negative_adjust_from_other | textNumber2p |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  | MUL | ลูกค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการย่อย / document_categoryCode | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการย่อย / document_categoryName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(50), `BUSINESSPARTNERNAME` varchar(64), `VAT_AMOUNT` decimal(21,5), `NETAMOUNT_BEFORE_VAT` decimal(21,5), `COLLECTION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · clr_index_branchname(BRANCHNAME
) · clr_index_createbyname(CREATEBYNAME
) · clr_index_partner(BUSINESSPARTNERNAME
) · clr_index_status(STATUS
) · clr_index_txdate(TXDATE
) · clr_index_txtype(TXTYPE
) · clr_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · clr_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · UNIQUE clrclr_UIL(TXNO
)

### InvoiceItem — `clrclrinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | labelNumber2pR |  |  |
| status | Integer | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLR_UIL(CLRID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLRID
,DETAILORDERNO
)

### ReferenceTaxInvoiceItem — `clrclrreferencetaxinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษีขาย / taxinvoice_txno | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีขาย / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | labelNumber2pR |  |  |
| unpaid_amount | Double | varchar(64) | NO |  |  | ยอดคงค้าง / unpaid_amount | labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระ / pay_amount | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| status | Integer | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซื้อตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLR_UIL(CLRID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLRID
,DETAILORDERNO
) · clrclrreferencetaxinvoiceitem_clrid_idx(CLRID
) · clrclrreferencetaxinvoiceitem_status_idx(STATUS
) · clrreferencetaxinvoiceitem_detailorderno_idx(DETAILORDERNO
) · clrreferencetaxinvoiceitem_flow_refdocno_idx(FLOW_REFDOCNO
) · clrreferencetaxinvoiceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · clrreferencetaxinvoiceitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### ArItem — `clrclraritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษีขาย / taxinvoice_txno | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีขาย / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| status | Integer | decimal(10,0) | NO | 0 |  | สถานะ / status | labelTextL |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซื้อตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLR_UIL(CLRID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLRID
,DETAILORDERNO
)

### ApItem — `clrclrapitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษีขาย / taxinvoice_txno | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษีขาย / taxinvoice_txdate | labelDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| status | Integer | decimal(10,0) | NO | 0 |  | สถานะ / status | labelTextL |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซื้อตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLR_UIL(CLRID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLRID
,DETAILORDERNO
)

### ReferenceItem — `clrclrreferenceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเรียกเก็บ / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| tax_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดก่อนภาษีตามใบกำกับ / tax_netamount_before_vat | eba_labelNumber2pR |  |  |
| tax_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดภาษีตามใบกำกับ / tax_vat_amount | eba_labelNumber2pR |  |  |
| tax_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสุทธิตามใบกำกับ / tax_netamount_after_vat | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระ / pay_amount | eba_labelNumber2pR |  |  |
| pay_status | Integer | decimal(10,0) | NO | 0 |  | สถานะการชำระเงิน / pay_status | eba_labelNumberR |  |  |
| billing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดวางบิล / billing_amount | eba_labelNumber2pR |  |  |
| billing_status | String | decimal(21,5) | NO | 0.00000 |  | สถานะการวางบิล / billing_status | labelText |  |  |
| settlement_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน settlement / settlement_amount | eba_labelNumber2pR |  |  |
| settlement_status | Integer | decimal(10,0) | NO |  |  | สถานะการ settlement / settlement_status | eba_labelNumberR |  |  |
| cn_status | Integer | decimal(10,0) | NO | 0 |  | สถานะออกลดหนี้ / cn_status | eba_labelNumberR |  |  |
| cn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดออกลดหนี้ / cn_amount | eba_labelNumber2pR |  |  |
| dn_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดการเพิ่มหนี้ / dn_amount | eba_labelNumber2pR |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLR_UIL(CLRID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLRID
,DETAILORDERNO
) · clrreferenceitem_clrid(CLRID
)

### SettlementItem — `clrclrsettlementitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLR_UIL(CLRID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLRID
,DETAILORDERNO
)

### AttachItem — `clrclrattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_file | String | varchar(64) | NO |  |  | ไฟล์แนบ / attach_file | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| attach_date | Date | date | NO |  |  | วันที่แนบ / attach_date | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLR_UIL(CLRID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLRID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Clrunpaid_amount(){_setValue_From_Field('unpaid_amount', _get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormInvoiceItem')));}

/*calculate*/function Clrar_unpaid_amount(){_setValue_From_Field('ar_unpaid_amount', _get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormArItem')));}

/*calculate*/function Clrduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Clrar_netamount_after_vat(){_setValue_From_Field('ar_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormArItem')));}

/*calculate*/function Clrnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormInvoiceItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Clrar_netamount_after_vat(); }catch(Exception){}try {Clrar_unpaid_amount(); }catch(Exception){}try {Clrunpaid_amount(); }catch(Exception){}try {Clrnetamount_after_vat(); }catch(Exception){}try {Clrduedate(); }catch(Exception){}}if(field == 'DeleteItemFormArItem.netamount_after_vat'){Clrar_netamount_after_vat();}if(field == 'updateMaster.txDate'){Clrduedate();}if(field == 'DeleteItemFormArItem.unpaid_amount'){Clrar_unpaid_amount();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){Clrnetamount_after_vat();}if(field == 'DeleteItemFormInvoiceItem.unpaid_amount'){Clrunpaid_amount();}if(field == 'updateMaster.credit_term'){Clrduedate();} 
 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormArItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormArItem'); } catch (Exception){ } 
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
business-documents type=Clr
  standard
    states
    task-list
  business-document name=Clr type=Clr version=1
    states
    validation enable=true end-date=unbound start-date=27/06/2014 suspend=false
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
  business-document name=CLR type=CLR version=1
    validation enable=true end-date=unbound start-date=27/06/2014 suspend=false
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
      attribute-member data-type=red.inf.clr.clr.ClrModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.clr.clr.ClrInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.clr.clr.ClrAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=AR data-type=red.inf.clr.clr.ClrModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attributes data-from=itemReferenceDoc data-to=InvoiceItem data-type=red.inf.clr.clr.ClrInvoiceItemModel
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=unpaid_amount data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.clr.clr.ClrModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "CLR" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_customerCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customerName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "CLR" , $M.{"document_categoryCode"})
        predefine-mappings
          predefine-mapping ⇒ F_32_02_09_01_after_create_CLR
        init-attribute-display
          attribute caption=ลูกค้า fieldname=taxinvoice_customerName
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=มูลค่า fieldname=tax_netamount_after_vat
          attributes filter-field=billing_status filter-field_1=pay_status filter-value=1 filter-value_1=1 filter-value_3=null name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=มูลค่ารวมภาษี fieldname=tax_netamount_after_vat
            attribute caption=ชำระแล้ว fieldname=billing_amount
        attributes data-from=MaterialItem data-to=InvoiceItem data-type=red.inf.clr.clr.ClrInvoiceItemModel
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=($M.{"txNo"}.indexOf("M04")>0|| $M.{"txNo"}.indexOf("M06")>0)?($ITEM.{"tax_netamount_after_vat"}*-1):$ITEM.{"tax_netamount_after_vat"}
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=($M.{"txNo"}.indexOf("M04")>0|| $M.{"txNo"}.indexOf("M06")>0)?(($ITEM.{"tax_netamount_after_vat"}-$ITEM.{"billing_amount"})*(-1)):($ITEM.{"tax_netamount_after_vat"}-$ITEM.{"billing_amount"})
          attribute data-to=status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=true process-expression=$M.{"txNo"}
        attributes data-from=MaterialItem data-to=ReferenceTaxInvoiceItem data-type=red.inf.clr.clr.ClrReferenceTaxInvoiceItemModel
          attribute data-to=taxinvoice_txno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false process-expression=$M.{"taxinvoice_txdate"}
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"tax_netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=($M.{"txNo"}.indexOf("M04")>0|| $M.{"txNo"}.indexOf("M06")>0)?"null":$M.{"txNo"}
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}
          attribute data-to=taxinvoice_vendorName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorName"}
          attribute data-to=customerCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}
          attribute data-to=customerName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerName"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ArItem data-type=red.inf.clr.clr.ClrArItemModel
          attribute data-to=taxinvoice_txno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false process-expression=$M.{"taxinvoice_txdate"}
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"tax_netamount_after_vat"}-($ITEM.{"cn_amount"}+$ITEM.{"check_used_amount"}+$ITEM.{"reserve_amount"})
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=($M.{"txNo"}.indexOf("M04")>0|| $M.{"txNo"}.indexOf("M06")>0)?$M.{"txNo"}:"null"
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=taxinvoice_vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorCode"}
          attribute data-to=taxinvoice_vendorName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_vendorName"}
          attribute data-to=customerCode data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerCode"}
          attribute data-to=customerName data-type=java.lang.String isGroup=false process-expression=$M.{"taxinvoice_customerName"}
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=ReferenceItem data-type=red.inf.clr.clr.ClrReferenceItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=pay_amount data-to=pay_amount data-type=java.lang.Double isGroup=false
          attribute data-from=pay_status data-to=pay_status data-type=java.lang.Integer isGroup=false
          attribute data-from=settlement_amount data-to=settlement_amount data-type=java.lang.Double isGroup=false
          attribute data-from=settlement_status data-to=settlement_status data-type=java.lang.Integer isGroup=false
          attribute data-from=billing_status data-to=billing_status data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.clr.clr.ClrModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+ $CURRENTUSERNAME).getString("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_CLR
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_32_02_09_01_after_create_CLR`, `F_32_04_01_Update_CLR_From_RV`, `F_32_04_01_Update_CLR_From_RV_UNDO`, `F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem`, `F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR`, `F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR_UNDO`, `GEN_FI_INITIAL_CLR`, `GEN_FI_P_RV_Update_CLR_Creditnote`, `GEN_FI_P_RV_Update_CLR_Creditnote_undo`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

