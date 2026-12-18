# Invoice — invoice / ใบกำกับภาษี

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | InvoiceFacade |
| โมดูล | FI |
| ตารางหลัก | `invoiceinvoice` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | IV,IVD,IVG,IVS,Invoice |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `invoiceinvoice` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| creditterm | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / creditterm | textNumber |  |  |
| due_date | Date | date | NO |  |  | วันที่ครบกำหนดชำระ / due_date | textDate |  |  |
| collection_remark | String | varchar(64) | NO |  |  | หมายเหตุการเรียกเก็บเงิน / collection_remark | text |  |  |
| sales_type | Integer | decimal(10,0) | NO | 0 |  | ชนิดของการขาย / sales_type | select |  | opt: sales_type |
| material_input_type | Integer | decimal(10,0) | NO | 0 |  | รายละเอียดสินค้า/บริการ / material_input_type | radio |  | opt: material_input_type |
| is_payment | Integer | decimal(10,0) | NO | 0 |  | การชำระเงิน / is_payment | radio |  | opt: is_payment |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| deposit_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินมัดจำก่อนภาษี / deposit_before_vat | textNumber2p |  |  |
| deposit_vat | String | varchar(64) | NO |  |  | ยอดภาษีเงินมัดจำ / deposit_vat | text |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษีมูลค่าเพิ่ม / vat_value | text |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | textNumber2p |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| sales_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสด (ระบุ) / sales_discount_value | text |  |  |
| sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด / sales_discount_amount | textNumber2p |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| request_byCode | String | varchar(64) | NO |  |  | รหัสพนักงานขาย / request_byCode | labelTextL | Y |  |
| request_byName | String | varchar(64) | NO |  |  | ชื่อพนักงานขาย / request_byName | labelTextL | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / customerCode | labelTextL | Y |  |
| customerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / customerName | labelTextL | Y |  |
| payerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payerCode | String | varchar(64) | NO |  |  | ลูกค้า / ลูกหนี้ / payer | text |  |  |
| payerName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / departmentCode | labelTextL | Y |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE invoiceinvoice_UIL(TXNO
)

### MaterialItem — `invoiceinvoicematerialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษีมูลค่าเพิ่ม / vat_value | text |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INVOICE_UIL(INVOICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVOICEID
,DETAILORDERNO
)

### DepositItem — `invoiceinvoicedeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INVOICE_UIL(INVOICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVOICEID
,DETAILORDERNO
)

### InvoiceItem — `invoiceinvoiceinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / customerCode | labelTextL | Y |  |
| customerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / customerName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INVOICE_UIL(INVOICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVOICEID
,DETAILORDERNO
)

### PaymentItem — `invoiceinvoicepaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cheque_lotno | String | varchar(64) | NO |  |  | เล่มที่เช็ค / cheque_lotno | labelText |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| receivemethodCode | String | varchar(64) | NO |  |  | รับชำระโดย / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INVOICE_UIL(INVOICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVOICEID
,DETAILORDERNO
)

### CreditNoteItem — `invoiceinvoicecreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText |  |  |
| creditnote_txdate | Date | date | NO |  |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษีมูลค่าเพิ่ม / vat_value | text |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INVOICE_UIL(INVOICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVOICEID
,DETAILORDERNO
)

### WitholdingTaxItem — `invoiceinvoicewitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | NO |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | labelText | Y |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| witholdingtax_customer | Double | decimal(21,5) | NO | 0.00000 |  | ผู้มีหน้าที่หัก / witholdingtax_customer | eba_labelNumber2pR | Y |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_vendorCode | String | varchar(64) | NO |  |  | ผู้ถูกหัก / witholdingtax_vendor | labelText |  |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INVOICE_UIL(INVOICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVOICEID
,DETAILORDERNO
)

### AttachItem — `invoiceinvoiceattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_file | String | varchar(64) | NO |  |  | ไฟล์แนบ / attach_file | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| attach_date | Date | date | NO |  |  | วันที่แนบ / attach_date | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVOICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INVOICE_UIL(INVOICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVOICEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Invoiceextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

function Invoiceamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

function Invoicedeposit_before_vat(){_setValue_From_Field('deposit_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')));}

function Invoicepayment_medium_amount(){_setValue_From_Field('payment_medium_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')));}

function Invoicevat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))*1.0)));}

function Invoicepay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormMaterialItem')));}

function Invoicedue_date(){_setValue_From_Field('due_date', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('creditterm')*1.0)));}

function Invoicesales_discount_amount(){_setValue_From_Field('sales_discount_amount', _get_Round_Number(((_getValue_From_Field('sales_discount_value')).indexOf("%"))<0?(_getValue_From_Field('sales_discount_value')*1.0):(((_getValue_From_Field('sales_discount_value')).substr(0,(_getValue_From_Field('sales_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))*1.0)))*1.0))))*1.0))));}

function Invoicenetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)));}

function Invoicedeposit_vat(){_setValue_From_Field('deposit_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')));}

function Invoicenetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))*1.0)))*1.0))));}

function Invoicepay_amountconstrain(){if(((_getValue_From_Field('pay_amount')*1.0)==((_getValue_From_Field('payment_medium_amount')*1.0)+(_getValue_From_Field('creditnote_amount')*1.0)+(_getValue_From_Field('witholdingtax_amount')*1.0)+(_getValue_From_Field('sales_discount_amount')*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0))) || ((_getValue_From_Field('is_payment')*1.0)==1)){removeConstrainError('pay_amount','(($pay_amount$*1.0)==(($payment_medium_amount$*1.0)+($creditnote_amount$*1.0)+($witholdingtax_amount$*1.0)+($sales_discount_amount$*1.0)-($payment_fee_amount$*1.0))) || (($is_payment$*1.0)==1)');}else{addConstrainError('pay_amount','(($pay_amount$*1.0)==(($payment_medium_amount$*1.0)+($creditnote_amount$*1.0)+($witholdingtax_amount$*1.0)+($sales_discount_amount$*1.0)-($payment_fee_amount$*1.0))) || (($is_payment$*1.0)==1)');}}

function Invoicesales_typeconstrain(){if((_getValue_From_Field('sales_type')*1.0)>0 /*identify_sales_type*/){removeConstrainError('sales_type','($sales_type$*1.0)>0 /*identify_sales_type*/');}else{addConstrainError('sales_type','($sales_type$*1.0)>0 /*identify_sales_type*/');}}

function InvoiceMaterialItemInvoiceMaterialItemamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)));}

function InvoiceMaterialItemInvoiceMaterialItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

function InvoiceMaterialItemInvoiceMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

function InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

function InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

function InvoiceDepositItemInvoiceDepositItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

function InvoiceInvoiceItemInvoiceInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

function InvoiceCreditNoteItemInvoiceCreditNoteItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

function recal(field) {if(field=='all'){try {InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemamount(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemvat_amount(); }catch(Exception){}try {Invoicepay_amount(); }catch(Exception){}try {Invoicedeposit_vat(); }catch(Exception){}try {Invoicedeposit_before_vat(); }catch(Exception){}try {InvoiceCreditNoteItemInvoiceCreditNoteItemnetamount_after_vat(); }catch(Exception){}try {Invoicepayment_medium_amount(); }catch(Exception){}try {Invoicedue_date(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemdiscount_amount(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat(); }catch(Exception){}try {InvoiceDepositItemInvoiceDepositItemnetamount_after_vat(); }catch(Exception){}try {InvoiceInvoiceItemInvoiceInvoiceItemnetamount_before_vat(); }catch(Exception){}try {Invoiceextra_discount_amount(); }catch(Exception){}try {Invoiceamount(); }catch(Exception){}try {Invoicevat_amount(); }catch(Exception){}try {Invoicenetamount_before_vat(); }catch(Exception){}try {Invoicesales_discount_amount(); }catch(Exception){}try {Invoicenetamount_after_vat(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();Invoicevat_amount();Invoicesales_discount_amount();Invoicenetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){InvoiceMaterialItemInvoiceMaterialItemamount();InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemdiscount_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();Invoiceextra_discount_amount();Invoiceamount();Invoicesales_discount_amount();Invoicenetamount_before_vat();Invoicenetamount_after_vat();Invoicevat_amount();}if(field == 'updateMaster.vat_type'){Invoicesales_discount_amount();Invoicenetamount_after_vat();}if(field == 'DeleteItemFormPaymentItem.medium_amount'){Invoicepayment_medium_amount();}if(field == 'updateMaster.txDate'){Invoicedue_date();}if(field == 'DeleteItemFormInvoiceItem.vat_amount'){InvoiceInvoiceItemInvoiceInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.pay_amount'){Invoicepay_amount();}if(field == 'DeleteItemFormDepositItem.vat_amount'){Invoicevat_amount();Invoicesales_discount_amount();Invoicedeposit_vat();Invoicenetamount_after_vat();InvoiceDepositItemInvoiceDepositItemnetamount_after_vat();}if(field == 'DeleteItemFormCreditNoteItem.vat_amount'){InvoiceCreditNoteItemInvoiceCreditNoteItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_value'){Invoiceextra_discount_amount();Invoicesales_discount_amount();Invoicenetamount_before_vat();Invoicenetamount_after_vat();}if(field == 'DeleteItemFormDepositItem.netamount_before_vat'){Invoicedeposit_before_vat();Invoicesales_discount_amount();Invoicenetamount_before_vat();Invoicenetamount_after_vat();InvoiceDepositItemInvoiceDepositItemnetamount_after_vat();}if(field == 'updateMaster.sales_discount_value'){Invoicesales_discount_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){InvoiceMaterialItemInvoiceMaterialItemamount();InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemdiscount_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();Invoiceextra_discount_amount();Invoiceamount();Invoicesales_discount_amount();Invoicenetamount_before_vat();Invoicenetamount_after_vat();Invoicevat_amount();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){InvoiceInvoiceItemInvoiceInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();Invoicevat_amount();Invoicesales_discount_amount();Invoicenetamount_after_vat();}if(field == 'updateMaster.creditterm'){Invoicedue_date();}if(field == 'DeleteItemFormMaterialItem.discount_value'){InvoiceMaterialItemInvoiceMaterialItemamount();InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemdiscount_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();Invoiceextra_discount_amount();Invoiceamount();Invoicesales_discount_amount();Invoicenetamount_before_vat();Invoicenetamount_after_vat();Invoicevat_amount();}if(field == 'DeleteItemFormCreditNoteItem.netamount_before_vat'){InvoiceCreditNoteItemInvoiceCreditNoteItemnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCreditNoteItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
Invoicepay_amountconstrain();Invoicesales_typeconstrain();}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {InvoiceMaterialItemInvoiceMaterialItemdiscount_amount(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemamount(); }catch(Exception){}try {InvoiceMaterialItemInvoiceMaterialItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){InvoiceMaterialItemInvoiceMaterialItemamount();InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemdiscount_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){InvoiceMaterialItemInvoiceMaterialItemamount();InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemdiscount_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){InvoiceMaterialItemInvoiceMaterialItemamount();InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemdiscount_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){InvoiceMaterialItemInvoiceMaterialItemvat_amount();InvoiceMaterialItemInvoiceMaterialItemnetamount_before_vat();InvoiceMaterialItemInvoiceMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {InvoiceDepositItemInvoiceDepositItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_amount'){InvoiceDepositItemInvoiceDepositItemnetamount_after_vat();}if(field == 'updateMaster.netamount_before_vat'){InvoiceDepositItemInvoiceDepositItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {InvoiceInvoiceItemInvoiceInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){InvoiceInvoiceItemInvoiceInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){InvoiceInvoiceItemInvoiceInvoiceItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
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

function recal(field) {if(field=='all'){try {InvoiceCreditNoteItemInvoiceCreditNoteItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_amount'){InvoiceCreditNoteItemInvoiceCreditNoteItemnetamount_after_vat();}if(field == 'updateMaster.netamount_before_vat'){InvoiceCreditNoteItemInvoiceCreditNoteItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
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
business-documents type=Invoice
  standard
    states
    task-list
  business-document name=Invoice type=Invoice version=1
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
      init-attribute-member businessdocument-from=Sopupdate_Food data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate_Outlet data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=CLR data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Posrv data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=flow_refdocno data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocdate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$VG.getProperty("OUTPUT_TAX_TYPE")
        attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$VG.getDouble("OUTPUT_TAX_RATE")+"%"
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Invoice_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=is_payment
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=amount
        attribute hiddentype=hide name=extra_discount_value
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
  business-document name=IVG type=IVG version=1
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
      init-attribute-member businessdocument-from=Sopupdate_Food data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate_Outlet data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=CLR data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Posrv data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=flow_refdocno data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocdate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Invoice_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=is_payment
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=amount
        attribute hiddentype=hide name=extra_discount_value
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Outbounddelivery item-from=Master
        attribute data-from=netamount_after_vat data-to=amount data-type=java.lang.Double isGroup=false
        attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
        attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
        attribute data-from=customerCode data-to=customerCode data-type=java.lang.String isGroup=false
        attribute data-from=customerName data-to=customerName data-type=java.lang.String isGroup=false
        attribute data-from=payerCode data-to=payerCode data-type=java.lang.String isGroup=false
        attribute data-from=payerName data-to=payerName data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$ITEM.getProperty("vat_value")
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getString("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitName data-to=order_unitName data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
  business-document name=IVS type=IVS version=1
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
      init-attribute-member businessdocument-from=Sopupdate_Food data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate_Outlet data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=CLR data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Posrv data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=flow_refdocno data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocdate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Invoice_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=is_payment
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=amount
        attribute hiddentype=hide name=extra_discount_value
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=payeeID
          attribute hiddentype=hide name=payeeCode
          attribute hiddentype=hide name=payeeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
  business-document name=IVD type=IVD version=1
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
      init-attribute-member businessdocument-from=Sopupdate_Food data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate_Outlet data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=CLR data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Posrv data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=flow_refdocno data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocdate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Invoice_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=is_payment
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=amount
        attribute hiddentype=hide name=extra_discount_value
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=payeeID
          attribute hiddentype=hide name=payeeCode
          attribute hiddentype=hide name=payeeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
  business-document name=IV type=IV version=1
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
      init-attribute-member businessdocument-from=Sopupdate_Food data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate_Outlet data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=centerCode data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sopupdate data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Sopupdate inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
        attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
        attributes data-from=RevenueItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=actual_quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=actual_cost data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=actual_amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-to=currencyCode data-type=java.lang.String default-value=THB isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=CLR data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Posrv data-type=red.inf.invoice.invoice.InvoiceModel documenttype-from=Posrv inittype=many2one item-from=Master
        attribute data-from=flow_refdocno data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocdate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR
        init-attribute-display
          attribute caption=เลขที่อ้างอิง fieldname=flow_refdocno
          attribute caption=วันที่อ้างอิง fieldname=flow_refdocdate
          attribute caption=มูลค่า fieldname=amount
        attributes data-from=InvoiceItem data-to=MaterialItem data-type=red.inf.invoice.invoice.InvoiceMaterialItemModel
          attribute data-to=exchangerate data-type=java.lang.Double default-value=1 isGroup=false
          attribute data-from=amount data-to=after_exchange_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=after_exchange_discount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_cash data-to=after_exchange_discount_cash data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=after_exchange_discount_value data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount_before_vat data-to=after_exchange_netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=after_exchange_vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=after_exchange_netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=pay_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getProperty("txNo")
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.getProperty("txDate")
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$VG.getProperty("OUTPUT_TAX_TYPE")
        attribute data-to=vat_value data-type=java.lang.String isGroup=false process-expression=$VG.getDouble("OUTPUT_TAX_RATE")+"%"
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Invoice_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.invoice.invoice.InvoiceModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=sales_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=is_payment
        attribute hiddentype=hide name=vat_type
        attribute hiddentype=hide name=amount
        attribute hiddentype=hide name=extra_discount_value
        attribute hiddentype=hide name=extra_discount_amount
        attribute hiddentype=hide name=deposit_before_vat
        attribute hiddentype=hide name=deposit_vat
        attribute hiddentype=hide name=netamount_before_vat
        attribute hiddentype=hide name=vat_value
        attribute hiddentype=hide name=vat_amount
        attribute hiddentype=hide name=netamount_after_vat
        attribute hiddentype=hide name=payment_medium_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=sales_discount_value
        attribute hiddentype=hide name=sales_discount_amount
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payerID
        attribute hiddentype=hide name=payerCode
        attribute hiddentype=hide name=payerName
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=taxinvoice_vendorID
          attribute hiddentype=hide name=taxinvoice_vendorCode
          attribute hiddentype=hide name=taxinvoice_vendorName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.invoice.invoice.InvoiceMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoiceDepositItemModel name=DepositItem
        attributes class-name=red.inf.invoice.invoice.InvoiceInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.invoice.invoice.InvoicePaymentItemModel name=PaymentItem
        attributes class-name=red.inf.invoice.invoice.InvoiceCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.invoice.invoice.InvoiceWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.invoice.invoice.InvoiceAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_P_AR_001_Update_Inv_Aropenitem`, `GEN_AC_P_AR_007_Update_Inv_Payamout_From_Rv`, `GEN_AC_P_AR_008_Update_Inv_Payamout_From_Rv_Undo`, `GEN_AC_P_GL_007_Update_Inv_Material`, `GEN_AC_P_GL_008_Update_Inv_Difference`, `GEN_FI_P_Invoice_001_UpdateAfterCreate`, `GEN_FI_P_Invoice_001_UpdateAfterExchange`, `GEN_FI_P_Invoice_002_Update_Inv_Payamount_From_Rv`, `GEN_FI_P_Invoice_003_Update_Inv_Payamount_From_Rv_Undo`, `GEN_FI_P_Invoice_Initial_From_SystemParameter`, `GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv`, `GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv_Undo`, `GEN_FI_P_Invoice_Update_MovementType`, `Initial_Invoice_MVAT_From_Billing`, `Initial_Invoice_MVAT_From_CostofUtility`, `Initial_Invoice_MVAT_From_CostofUtility2`, `Initial_Invoice_MVAT_From_Salecontract`, `RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoice_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, CUSTOMER_NAME, AMOUNT, NETAMOUNT_AFTER_VAT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.POSTDATE,B.CODE AS BCODE,B.NAME AS BNAME,C.CODE AS CCODE,C.NAME AS CNAME,A.EXTERNAL_REFDOCTYPE,A.EXTERNAL_REFDOCNO,A.EXTERNAL_REFDOCDATE,A.CUSTOMER_NAME,A.AMOUNT,A.NETAMOUNT_AFTER_VAT FROM  invoiceinvoice A , businesspartnerbusinesspartner D, businesspartnertypebusinesspartnertype F, currencycurrency G, departmentdepartment C, branchbranch B, businesspartnerbusinesspartner E WHERE  A.CUSTOMERID = D.ID AND  A.BUSINESSPARTNERTYPEID = F.ID AND  A.DEPARTMENTID = C.ID AND  A.BRANCHID = B.ID AND  A.CURRENCYID = G.ID AND  A.PAYEEID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoice_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, CUSTOMER_NAME, AMOUNT, NETAMOUNT_AFTER_VAT
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoice_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoiceapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceapopenitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoiceapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceapproveitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicearaproomitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoicearaproomitem A , roomroom B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.ROOMID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicearaproomitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicearaproomitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicearopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoicearopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicearopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicearopenitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicecenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoicecenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicecenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicecenteritem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoiceglitem A , postingtypepostingtype C, currencycurrency D, glaccountglaccount B WHERE  A.CURRENCYID = D.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceglitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicematerialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoicematerialitem A , vatvat F, materialmaterial B, termofpaymentkeytermofpaymentkey G, currencycurrency D, unitofmeasureunitofmeasure C, witholdingtaxwitholdingtax E WHERE  A.CURRENCYID = D.ID AND  A.VATID = F.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.TERMOFPAYMENTKEYID = G.ID AND  A.WITHOLDINGTAXID = E.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicematerialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicematerialitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoiceprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoiceprintitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicetransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoicetransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicetransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicetransportitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicevatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoicevatitem A , vatvat B WHERE  A.VATID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicevatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicevatitem_L.jrxml`

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicewitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.invoiceID  FROM  invoiceinvoicewitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicewitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoicewitholdingtaxitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoice_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, CUSTOMER_NAME, AMOUNT, NETAMOUNT_AFTER_VAT
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoice_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoice_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, CUSTOMER_NAME, AMOUNT, NETAMOUNT_AFTER_VAT
- query: เหมือน `WEB-INF/jsp/invoice/form/invoice/invoice/invoiceinvoice_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoiceapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceapopenitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoiceapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceapproveitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicearaproomitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoicearaproomitem A , roomroom B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.ROOMID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicearaproomitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicearaproomitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicearopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoicearopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicearopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicearopenitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicecenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoicecenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicecenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicecenteritem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoiceglitem A , postingtypepostingtype C, currencycurrency D, glaccountglaccount B WHERE  A.CURRENCYID = D.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceglitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicematerialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoicematerialitem A , vatvat F, materialmaterial B, termofpaymentkeytermofpaymentkey G, currencycurrency D, unitofmeasureunitofmeasure C, witholdingtaxwitholdingtax E WHERE  A.CURRENCYID = D.ID AND  A.VATID = F.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.TERMOFPAYMENTKEYID = G.ID AND  A.WITHOLDINGTAXID = E.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicematerialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicematerialitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoiceprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoiceprintitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicetransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoicetransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicetransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicetransportitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicevatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoicevatitem A , vatvat B WHERE  A.VATID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicevatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicevatitem_L.jrxml`

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicewitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.INVOICEID  FROM  invoiceinvoicewitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND INVOICEID=$P{masterid}
```

### `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicewitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/invoice/report/invoice/invoice/invoiceinvoicewitholdingtaxitem_L.jrxml`

