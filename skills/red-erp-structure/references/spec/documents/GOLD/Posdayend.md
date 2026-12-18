# Posdayend — POS DayEnd / POS DayEnd

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PosdayendFacade |
| โมดูล | GOLD |
| ตารางหลัก | `posdayendposdayend` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | PDE,Posdayend |
| ใช้ใน BP | GEN_SD_008_POSDayend |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `posdayendposdayend` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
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
| saledate | Date | date | NO |  |  | ประจำวันที่ / saledate | labelDate |  |  |
| remark_info | String | text | NO |  |  | คำอธิบายยอดรวมปิดสิ้นวัน / remark_info | labelTextL |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| pos_cash_initial | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดตั้งต้น / pos_cash_initial | textNumber2p |  |  |
| pos_cash_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดรับตามบิล / pos_cash_in | textNumber2p |  |  |
| pos_cash_out | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดจ่ายตามบิล / pos_cash_out | textNumber2p |  |  |
| pos_cash | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดคงเหลือตามบิล / pos_cash | textNumber2p |  |  |
| material_amount_cash | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดจากรายการ / material_amount_cash | textNumber2p |  |  |
| diff_cash | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างเงินสด / diff_cash | labelNumber2pR |  |  |
| deposit_cash | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดนำฝาก | textNumber2p |  |  |
| total_cash | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดคงเหลือนับจริงปิดสิ้นวัน / total_cash | textNumber2p |  |  |
| remark_cash | String | text | NO |  |  | คำอธิบายเงินสดปิดสิ้นวัน / remark_cash | labelTextL |  |  |
| pos_creditcard_in | Double | decimal(21,5) | NO | 0.00000 |  | บัตรเครดิตรับตามบิล / pos_creditcard_in | textNumber2p |  |  |
| material_amount_creditcard | Double | decimal(21,5) | NO | 0.00000 |  | เงินบัตรเครดิตจากรายการ / material_amount_creditcard | textNumber2p |  |  |
| pos_creditcard | Double | decimal(21,5) | NO | 0.00000 |  | เงินบัตรเครดิตจากบิล / pos_creditcard | labelNumber2pR |  |  |
| diff_creditcard | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างบัตรเครดิต / diff_creditcard | textNumber2p |  |  |
| total_creditcard | Double | decimal(21,5) | NO | 0.00000 |  | เงินบัตรเครดิตปิดสิ้นวัน / total_creditcard | textNumber2p |  |  |
| remark_creditcard | String | text | NO |  |  | คำอธิบายบัตรเครดิตปิดสิ้นวัน / remark_creditcard | textarea |  |  |
| pos_transfer_out | Double | decimal(21,5) | NO | 0.00000 |  | เงินโอนจ่ายตามบิล / pos_transfer_out | textNumber2p |  |  |
| pos_transfer_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินโอนรับตามบิล / pos_transfer_in | textNumber2p |  |  |
| pos_transfer | Double | decimal(21,5) | NO |  |  | เงินโอนจากบิล / pos_transfer | labelNumber2pR |  |  |
| metarial_amount_transfer | Double | decimal(21,5) | NO |  |  | เงินโอนจากรายการ | textNumber2p |  |  |
| diff_transfer | Double | decimal(21,5) | NO |  |  | ผลต่างเงินโอน / dif_transfer | textNumber2p |  |  |
| total_transfer | Double | decimal(21,5) | NO |  |  | เงินโอนปิดสิ้นวัน / total_transfer | labelNumber2pR |  |  |
| remark_transfer | String | text | NO |  |  | คำอธิบายเงินโอนปิดสิ้นวัน / remark_transfer | labelTextL |  |  |
| pos_other_out | Double | decimal(21,5) | NO | 0.00000 |  | เงินอื่นจ่ายตามบิล | textNumber2p |  |  |
| pos_other_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินอื่นรับตามบิล | textNumber2p |  |  |
| pos_other | Double | decimal(21,5) | NO | 0.00000 |  | เงินอื่นๆจากบิล / pos_other | textNumber2p |  |  |
| material_amount_other | Double | decimal(21,5) | NO | 0.00000 |  | เงินอื่นๆจากรายการ / material_amount_other | textNumber2p |  |  |
| diff_other | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างอื่นๆ / diff_total_amount | labelNumber2pR |  |  |
| total_other | Double | decimal(21,5) | NO | 0.00000 |  | เงินอื่นๆปิดสิ้นวัน / total_other | textNumber2p |  |  |
| remark_other | String | text | NO |  |  | คำอธิบายอื่นๆปิดสิ้นวัน / remark_other | labelTextL |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| outletCode | String | varchar(64) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL | Y |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL | Y |  |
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
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสหน่วยงาน / departmentCode | labelTextL | Y |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อหน่วยงาน / departmentName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `TOTAL_CASH_AMOUNT` decimal(21,5), `TOTAL_VOUCHER_QUANTITY` decimal(10,0), `TOTAL_VOUCHER_AMOUNT` decimal(21,5), `REMARK_VOUCHER` text, `TOTAL_CREDITCARD_ACCOUNT_AMOUNT` decimal(21,5), `REMARK_CREDITCARD_ACCOUNT` text, `TOTAL_MATERIAL_AMOUNT` decimal(21,5), `TOTAL_AMOUNT_DAYEND` decimal(21,5), `TOTAL_DEPOSIT_AMOUNT` decimal(21,5), `POS_VOUCHER` decimal(21,5), `DIFF_VOUCHER` decimal(21,5), `DIFF_TOTAL_AMOUNT` decimal(21,5), `TOTAL_MATERIAL_AMOUNT_CASH` decimal(21,5), `TOTAL_MATERIAL_AMOUNT_CREDITCARD` decimal(21,5), `TOTAL_VOUCHER` decimal(21,5), `MATERIAL_AMOUNT_VOUCHER` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE posdayendposdayend_UIL(TXNO
)

### PaymentItem — `posdayendposdayendpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| diff_amount | String | varchar(64) | NO |  |  | มูลค่าส่วนต่าง / diff_amount | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง  / flowrefdetailorderno | eba_labelNumberR |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | จ่ายโดย / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### ReturnPaymentItem — `posdayendposdayendreturnpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| diff_amount | String | varchar(64) | NO |  |  | มูลค่าส่วนต่าง / diff_amount | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง  / flowrefdetailorderno | eba_labelNumberR |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | จ่ายโดย / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### CashItem — `posdayendposdayendcashitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| depositdate | Date | date | NO |  |  | วันที่ฝาก / depositdate | labelDate |  |  |
| cash_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / cash_amount | eba_labelNumber2pR |  |  |
| accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| accountnumberCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / accountnumber | labelText |  |  |
| accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### CreditcardItem — `posdayendposdayendcreditcarditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditcard_type | String | varchar(64) | NO |  |  | ประเภทบัตรเครดิต / creditcard_type | labelText |  |  |
| creditcard_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / creditcard_amount | eba_labelNumber2pR |  |  |
| creditcard_account_receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| creditcard_account_receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย(บัตรเครดิต) / creditcard_account_amount | labelText | Y |  |
| creditcard_account_receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| accountnumberCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / accountnumber | labelText |  |  |
| accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `RECEIVEMETHODID` decimal(10,0), `RECEIVEMETHODCODE` varchar(64), `RECEIVEMETHODNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### OtherItem — `posdayendposdayendotheritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| other_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / other_amount | eba_labelNumber2pR |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| accountnumberCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / accountnumber | labelText |  |  |
| accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### RevenueItem — `posdayendposdayendrevenueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### ExpenseItem — `posdayendposdayendexpenseitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | จ่ายโดย / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `RECEIVEMETHODID` decimal(10,0), `RECEIVEMETHODCODE` varchar(64), `RECEIVEMETHODNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### OtherpaymentItem — `posdayendposdayendotherpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| other_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / other_amount | eba_labelNumber2pR |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | จ่ายโดย / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| accountnumberCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / accountnumber | labelText |  |  |
| accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### TransferinItem — `posdayendposdayendtransferinitem` (UAT ~27 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| transferdate | Date | date | NO |  |  | วันที่โอน / transferdate | labelDate |  |  |
| transfer_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินโอน / transfer_amount | eba_labelNumber2pR |  |  |
| transfer_accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| transfer_accountnumberCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / transfer_accountnumber | labelText |  |  |
| transfer_accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| transfer_receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| transfer_receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / transfer_receivemethod | labelText |  |  |
| transfer_receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### TransferoutItem — `posdayendposdayendtransferoutitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| transferdate | Date | date | NO |  |  | วันที่โอน / transferdate | labelDate |  |  |
| transfer_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินโอน / transfer_amount | eba_labelNumber2pR |  |  |
| transfer_accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| transfer_accountnumberCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / transfer_accountnumber | labelText |  |  |
| transfer_accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| transfer_paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| transfer_paymentmethodCode | String | varchar(64) | NO |  |  | ชำระโดย / transfer_paymentmethod | labelText |  |  |
| transfer_paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

### AttachItem — `posdayendposdayendattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSDAYENDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSDAYEND_UIL(POSDAYENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSDAYENDID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Posdayendtotal_other(){_setValue_From_Field('total_other', _get_Summation_Field('other_amount','DeleteItemFormOtherItem')-_get_Summation_Field('other_amount','DeleteItemFormOtherpaymentItem'));}

/*calculate*/function Posdayendtotal_transfer(){_setValue_From_Field('total_transfer', _get_Summation_Field('transfer_amount','DeleteItemFormTransferinItem')-_get_Summation_Field('transfer_amount','DeleteItemFormTransferoutItem'));}

/*calculate*/function Posdayendpos_cash(){_setValue_From_Field('pos_cash', (_getValue_From_Field('pos_cash_initial')*1.0)+(_getValue_From_Field('pos_cash_in')*1.0)-(_getValue_From_Field('pos_cash_out')*1.0)+(_getValue_From_Field('material_amount_cash')*1.0)-(_getValue_From_Field('deposit_cash')*1.0));}

/*calculate*/function Posdayendtotal_cash(){_setValue_From_Field('total_cash', _get_Summation_Field('cash_amount','DeleteItemFormCashItem'));}

/*calculate*/function Posdayendtotal_creditcard(){_setValue_From_Field('total_creditcard', _get_Summation_Field('creditcard_amount','DeleteItemFormCreditcardItem'));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Posdayendtotal_transfer(); }catch(Exception){}try {Posdayendtotal_cash(); }catch(Exception){}try {Posdayendtotal_creditcard(); }catch(Exception){}try {Posdayendpos_cash(); }catch(Exception){}try {Posdayendtotal_other(); }catch(Exception){}}if(field == 'updateMaster.pos_cash_initial'){Posdayendpos_cash();}if(field == 'updateMaster.deposit_cash'){Posdayendpos_cash();}if(field == 'updateMaster.pos_cash_in'){Posdayendpos_cash();}if(field == 'DeleteItemFormTransferoutItem.transfer_amount'){Posdayendtotal_transfer();}if(field == 'DeleteItemFormTransferinItem.transfer_amount'){Posdayendtotal_transfer();}if(field == 'DeleteItemFormOtherItem.other_amount'){Posdayendtotal_other();}if(field == 'DeleteItemFormCashItem.cash_amount'){Posdayendtotal_cash();}if(field == 'updateMaster.pos_cash_out'){Posdayendpos_cash();}if(field == 'DeleteItemFormOtherpaymentItem.other_amount'){Posdayendtotal_other();}if(field == 'DeleteItemFormCreditcardItem.creditcard_amount'){Posdayendtotal_creditcard();}if(field == 'updateMaster.material_amount_cash'){Posdayendpos_cash();} 
 
 try { flushAllField('DeleteItemFormCashItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormCreditcardItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormOtherItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormOtherpaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormTransferinItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormTransferoutItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormTransferoutItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCashItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCreditcardItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOtherItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOtherpaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormTransferinItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormTransferoutItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormTransferoutItem'); } catch (Exception){ } 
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
business-documents type=Posdayend
  standard
    states
    task-list
  business-document name=Posdayend type=Posdayend version=1
    states
    validation enable=true end-date=unbound start-date=26/06/2018 suspend=false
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
  business-document name=PDE type=PDE version=1
    validation enable=true end-date=unbound start-date=26/06/2018 suspend=false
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
      attribute-member data-type=red.inf.posdayend.posdayend.PosdayendModel
        attributes class-name=red.inf.posdayend.posdayend.PosdayendPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendReturnPaymentItemModel name=ReturnPaymentItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendCashItemModel name=CashItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendCreditcardItemModel name=CreditcardItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendOtherItemModel name=OtherItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendRevenueItemModel name=RevenueItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendExpenseItemModel name=ExpenseItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendOtherpaymentItemModel name=OtherpaymentItem
        attributes class-name=red.inf.posdayend.posdayend.PosdayendAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.posdayend.posdayend.PosdayendModel
        predefine-mappings
          predefine-mapping ⇒ GEN_POS_INITIAL_POSDAYEND
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_POS_INITIAL_POSDAYEND`, `undoposdayend_shift`, `undoposdayend_update_dayend_status`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

