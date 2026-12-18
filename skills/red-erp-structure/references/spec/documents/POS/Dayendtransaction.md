# Dayendtransaction — dayendtransaction / ใบปิดสิ้นวัน (DayEnd)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DayendtransactionFacade |
| โมดูล | POS |
| ตารางหลัก | `dayendtransactiondayendtransaction` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | DE,Dayendtransaction |
| ใช้ใน BP | GEN_SD_007_Dayend |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `dayendtransactiondayendtransaction` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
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
| saledate | Date | date | NO |  |  | ประจำวันที่ / saledate | textDate |  |  |
| total_material_amount_cash | Double | decimal(21,5) | NO | 0.00000 |  | รวมเงินจากรายการ(เงินสด) / total_material_amount_cash | textNumber2p |  |  |
| total_material_amount_creditcard | Double | decimal(21,5) | NO | 0.00000 |  | รวมเงินจากรายการ(บัตรเครดิต) / total_material_amount_creditcard | textNumber2p |  |  |
| total_amount_dayend | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมทั้งหมดปิดสิ้นวัน / total_amount_dayend | labelNumber2pR |  |  |
| remark_info | String | text | NO |  |  | คำอธิบายยอดรวมปิดสิ้นวัน / remark_info | textarea |  |  |
| total_material_amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมเงินจากรายการ / total_material_amount | textNumber2p |  |  |
| total_deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมทั้งหมดจากบิล / total_deposit_amount | labelNumber2pR |  |  |
| diff_total_amount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างรวม / diff_total_amount | textNumber2p |  |  |
| pos_cash | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมเงินสดจากบิล / pos_cash | labelNumber2pR |  |  |
| total_cash_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมเงินสดปิดสิ้นวัน / total_cash_amount | textNumber2p |  |  |
| diff_cash | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างเงินสด / diff_cash | textNumber2p |  |  |
| remark_cash | String | varchar(64) | NO |  |  | คำอธิบายเงินสดปิดสิ้นวัน / remark_cash | textarea |  |  |
| pos_creditcard | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมเงินบัตรเครดิตจากบิล / pos_creditcard | labelNumber2pR |  |  |
| total_creditcard_account_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมเงินบัตรเครดิตปิดสิ้นวัน / total_creditcard_account_amount | textNumber2p |  |  |
| diff_creditcard | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างบัตรเครดิต / diff_creditcard | textNumber2p |  |  |
| remark_creditcard_account | String | text | NO |  |  | คำอธิบายบัญชีบัตรเครดิตปิดสิ้นวัน / remark_creditcard_account | textarea |  |  |
| pos_voucher | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมเงินบัตรกำนัลจากบิล / pos_voucher | textNumber2p |  |  |
| total_voucher_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมเงินบัตรกำนัลปิดสิ้นวัน / total_voucher_amount | textNumber2p |  |  |
| diff_voucher | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างบัตรกำนัล / diff_voucher | textNumber2p |  |  |
| remark_voucher | String | text | NO |  |  | คำอธิบายบัตรกำนัลปิดสิ้นวัน / remark_voucher | textarea |  |  |
| total_voucher_quantity | Integer | decimal(10,0) | NO | 0 |  | จำนวนบัตรกำนัลปิดสิ้นวัน / total_voucher_quantity | textNumber |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| outletCode | String | varchar(64) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL | Y |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `TOTAL_CREDITCARD_AMOUNT` decimal(21,5), `REMARK_CREDITCARD` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · dayendtransaction_txdate_outletid(TXDATE
,OUTLETID
) · UNIQUE dayendtransactiondayendtransaction_UIL(TXNO
)

### MaterialItem — `dayendtransactiondayendtransactionmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DAYENDTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DAYENDTRANSACTION_UIL(DAYENDTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DAYENDTRANSACTIONID
,DETAILORDERNO
)

### CreditcardItem — `dayendtransactiondayendtransactioncreditcarditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditcard_type | String | varchar(64) | NO |  |  | ประเภทบัตรเครดิต / creditcard_type | labelText |  |  |
| creditcard_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / creditcard_amount | eba_labelNumber2pR |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DAYENDTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DAYENDTRANSACTION_UIL(DAYENDTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DAYENDTRANSACTIONID
,DETAILORDERNO
)

### CreditcardaccountItem — `dayendtransactiondayendtransactioncreditcardaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditcard_account_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินบัญชีบัตรเครดิต / creditcard_account_amount | eba_labelNumber2pR |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| accountnumberCode | String | varchar(64) | NO |  |  | บัญชีบัตรเครดิต / creditcard_account_amount | labelText |  |  |
| accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DAYENDTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DAYENDTRANSACTION_UIL(DAYENDTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DAYENDTRANSACTIONID
,DETAILORDERNO
)

### CashItem — `dayendtransactiondayendtransactioncashitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| depositdate | Date | date | NO |  |  | วันที่ฝาก / depositdate | labelDate |  |  |
| cash_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / cash_amount | eba_labelNumber2pR |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| accountnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| accountnumberCode | String | varchar(64) | NO |  |  | บัญชีบัตรเครดิต / creditcard_account_amount | labelText |  |  |
| accountnumberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DAYENDTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DAYENDTRANSACTION_UIL(DAYENDTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DAYENDTRANSACTIONID
,DETAILORDERNO
)

### VoucherItem — `dayendtransactiondayendtransactionvoucheritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| voucher_type | String | varchar(64) | NO |  |  | ประเภทบัตรกํานัล / voucher_type | labelText |  |  |
| voucher_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนบัตร / voucher_quantity | eba_labelNumber2pR |  |  |
| voucher_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / voucher_amount | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DAYENDTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DAYENDTRANSACTION_UIL(DAYENDTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DAYENDTRANSACTIONID
,DETAILORDERNO
)

### DepositItem — `dayendtransactiondayendtransactiondeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / parent_refdetailorderno | eba_labelNumberR |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DAYENDTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DAYENDTRANSACTION_UIL(DAYENDTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DAYENDTRANSACTIONID
,DETAILORDERNO
)

### AttachItem — `dayendtransactiondayendtransactionattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DAYENDTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DAYENDTRANSACTION_UIL(DAYENDTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DAYENDTRANSACTIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Dayendtransactiontotal_voucher_amount(){_setValue_From_Field('total_voucher_amount', _get_Round_Number(_get_Summation_Field('voucher_amount','DeleteItemFormCashItem')));}

/*calculate*/function Dayendtransactiontotal_cash_amount(){_setValue_From_Field('total_cash_amount', _get_Round_Number(_get_Summation_Field('cash_amount','DeleteItemFormCashItem')));}

/*calculate*/function Dayendtransactiontotal_creditcard_account_amount(){_setValue_From_Field('total_creditcard_account_amount', _get_Round_Number(_get_Summation_Field('creditcard_account_amount','DeleteItemFormCashItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Dayendtransactiontotal_voucher_amount(); }catch(Exception){}try {Dayendtransactiontotal_creditcard_account_amount(); }catch(Exception){}try {Dayendtransactiontotal_cash_amount(); }catch(Exception){}}if(field == 'DeleteItemFormCashItem.cash_amount'){Dayendtransactiontotal_cash_amount();}if(field == 'DeleteItemFormCashItem.voucher_amount'){Dayendtransactiontotal_voucher_amount();}if(field == 'DeleteItemFormCashItem.creditcard_account_amount'){Dayendtransactiontotal_creditcard_account_amount();} 
 
 try { flushAllField('DeleteItemFormCashItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCashItem'); } catch (Exception){ } 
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

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Dayendtransaction
  standard
    states
    task-list
  business-document name=Dayendtransaction type=Dayendtransaction version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2016 suspend=false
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
  business-document name=DE type=DE version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2016 suspend=false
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
      init-attribute-member data-type=red.inf.dayendtransaction.dayendtransaction.DayendtransactionModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
```

