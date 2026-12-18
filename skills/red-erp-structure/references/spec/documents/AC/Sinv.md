# Sinv — sinv / ใบรับวางบิล

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SinvFacade |
| โมดูล | AC |
| ตารางหลัก | `sinvsinv` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | SVD,SVG,SVS,Sinv,Sinv501,Sinv502 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `sinvsinv` (UAT ~0 แถว)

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
| purchase_type | Integer | decimal(10,0) | NO | 0 |  | ชนิดของการซื้อ / purchase_type | select |  | opt: purchase_type |
| material_input_type | Integer | decimal(10,0) | NO | 0 |  | รายละเอียดสินค้า/บริการ / material_input_type | radio |  | opt: material_input_type |
| have_taxinvoice | Integer | decimal(10,0) | NO | 0 |  | ได้ใบกำกับภาษีจากผู้ขาย / have_taxinvoice | radio |  | opt: have_taxinvoice |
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
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| purchase_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสด (ระบุ) / purchase_discount_value | text |  |  |
| purchase_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด / purchase_discount_amount | textNumber2p |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_byID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| request_byCode | String | varchar(64) | NO |  |  | รหัสพนักงานผู้ขอซื้อ / request_byCode | labelTextL | Y |  |
| request_byName | String | varchar(64) | NO |  |  | ชื่อพนักงานผู้ขอซื้อ / request_byName | labelTextL | Y |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vendorCode | String | varchar(64) | NO |  |  | รหัสผู้ขาย / vendorCode | labelTextL | Y |  |
| vendorName | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vendorName | labelTextL | Y |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | ผู้ขาย / เจ้าหนี้ / payee | text | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนกที่ขอซื้อ / departmentCode | labelTextL | Y |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนกที่ขอซื้อ / departmentName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE sinvsinv_UIL(TXNO
)

### MaterialItem — `sinvsinvmaterialitem` (UAT ~0 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SINVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SINVID
,DETAILORDERNO
) · UNIQUE SINV_UIL(SINVID
,DETAILORDERNO
)

### DepositItem — `sinvsinvdeposititem` (UAT ~0 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SINVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SINVID
,DETAILORDERNO
) · UNIQUE SINV_UIL(SINVID
,DETAILORDERNO
)

### InvoiceItem — `sinvsinvinvoiceitem` (UAT ~0 แถว)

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
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SINVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SINVID
,DETAILORDERNO
) · UNIQUE SINV_UIL(SINVID
,DETAILORDERNO
)

### PaymentItem — `sinvsinvpaymentitem` (UAT ~0 แถว)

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
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ชำระโดย / paymentmethod | labelText | Y |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | ผู้ขาย / เจ้าหนี้ / payee | text | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SINVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SINVID
,DETAILORDERNO
) · UNIQUE SINV_UIL(SINVID
,DETAILORDERNO
)

### CreditNoteItem — `sinvsinvcreditnoteitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditnote_txno | String | varchar(64) | NO |  |  | เลขที่ใบลดหนี้ / creditnote_txno | labelText |  |  |
| creditnote_txdate | Date | date | NO | 0000-00-00 |  | วันที่ใบลดหนี้ / creditnote_txdate | labelDate |  |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SINVID` decimal(10,0), `WITHOLDINGTAX_VALUE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SINVID
,DETAILORDERNO
) · UNIQUE SINV_UIL(SINVID
,DETAILORDERNO
)

### WitholdingTaxItem — `sinvsinvwitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | NO |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | labelText | Y |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตัดชำระแล้ว / pay_amount | textNumber2p |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จะคำนวณภาษี / pay_amount_before_vat | eba_labelNumber2pR |  |  |
| witholdingtax_rate | String | varchar(64) | NO |  |  | อัตราภาษีที่หัก / witholdingtax_rate | labelText |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | หักณ.ที่จ่าย (บาท) / witholdingtax_amount | eba_labelNumber2pR |  |  |
| witholdingtax_condition | String | varchar(64) | NO |  |  | เงื่อนไขการหัก / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| witholdingtax_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่น / witholdingtax_year | eba_labelNumberR |  |  |
| witholdingtax_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่น / witholdingtax_month | eba_labelNumberR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_vendorCode | String | varchar(64) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก / witholdingtax_vendor | labelText |  |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxtypeCode | String | varchar(64) | NO |  |  | หมวดภาษีหักณ ที่จ่าย / taxtype | labelText |  |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ประเภทเงินได้ทีจ่าย / witholdingtax | labelText | Y |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทการบันทึกบัญชี / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SINVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SINVID
,DETAILORDERNO
) · UNIQUE SINV_UIL(SINVID
,DETAILORDERNO
)

### AttachItem — `sinvsinvattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_file | String | varchar(64) | NO |  |  | ไฟล์แนบ / attach_file | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| attach_date | Date | date | NO |  |  | วันที่แนบ / attach_date | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SINVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SINVID
,DETAILORDERNO
) · UNIQUE SINV_UIL(SINVID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Sinvextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

function Sinvamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

function Sinvdeposit_before_vat(){_setValue_From_Field('deposit_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')));}

function Sinvpayment_medium_amount(){_setValue_From_Field('payment_medium_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')));}

function Sinvvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))*1.0)));}

function Sinvpay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormMaterialItem')));}

function Sinvdue_date(){_setValue_From_Field('due_date', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('creditterm')*1.0)));}

function Sinvpurchase_discount_amount(){_setValue_From_Field('purchase_discount_amount', _get_Round_Number(((_getValue_From_Field('purchase_discount_value')).indexOf("%"))<0?(_getValue_From_Field('purchase_discount_value')*1.0):(((_getValue_From_Field('purchase_discount_value')).substr(0,(_getValue_From_Field('purchase_discount_value')).indexOf("%"))*0.01)*((_get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))*1.0)))*1.0))))*1.0))));}

function Sinvnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)));}

function Sinvdeposit_vat(){_setValue_From_Field('deposit_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')));}

function Sinvnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormDepositItem')))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormDepositItem')))*1.0)))*1.0))));}

function Sinvpay_amountconstrain(){if(((_getValue_From_Field('pay_amount')*1.0)==((_getValue_From_Field('payment_medium_amount')*1.0)+(_getValue_From_Field('creditnote_amount')*1.0)+(_getValue_From_Field('witholdingtax_amount')*1.0)+(_getValue_From_Field('purchase_discount_amount')*1.0)-(_getValue_From_Field('payment_fee_amount')*1.0))) || ((_getValue_From_Field('is_payment')*1.0)==1)){removeConstrainError('pay_amount','(($pay_amount$*1.0)==(($payment_medium_amount$*1.0)+($creditnote_amount$*1.0)+($witholdingtax_amount$*1.0)+($purchase_discount_amount$*1.0)-($payment_fee_amount$*1.0))) || (($is_payment$*1.0)==1)');}else{addConstrainError('pay_amount','(($pay_amount$*1.0)==(($payment_medium_amount$*1.0)+($creditnote_amount$*1.0)+($witholdingtax_amount$*1.0)+($purchase_discount_amount$*1.0)-($payment_fee_amount$*1.0))) || (($is_payment$*1.0)==1)');}}

function Sinvpurchase_typeconstrain(){ if((_getValue_From_Field('purchase_type')*1.0)>0.0 /*identify_purchase_type*/){  removeConstrainError('purchase_type','($purchase_type$*1.0)>0 /*identify_purchase_type*/');}else{  addConstrainError('purchase_type','($purchase_type$*1.0)>0 /*identify_purchase_type*/');}}

function SinvMaterialItemSinvMaterialItemamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)));}

function SinvMaterialItemSinvMaterialItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

function SinvMaterialItemSinvMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

function SinvMaterialItemSinvMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

function SinvMaterialItemSinvMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number(((_getValue_From_Field('discount_value')).indexOf("%"))<0?(_getValue_From_Field('discount_value')*1.0):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

function SinvMaterialItemSinvMaterialItemquantityconstrain(){if((_getValue_From_Field('quantity')*1.0)>0){removeConstrainError('MaterialItem.quantity','($quantity$*1.0)>0');}else{addConstrainError('MaterialItem.quantity','($quantity$*1.0)>0');}}

function SinvDepositItemSinvDepositItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

function SinvInvoiceItemSinvInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

function SinvCreditNoteItemSinvCreditNoteItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)));}

function recal(field) {if(field=='all'){try {SinvCreditNoteItemSinvCreditNoteItemnetamount_after_vat(); }catch(Exception){}try {Sinvdue_date(); }catch(Exception){}try {Sinvpayment_medium_amount(); }catch(Exception){}try {Sinvdeposit_before_vat(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemnetamount_after_vat(); }catch(Exception){}try {Sinvdeposit_vat(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemvat_amount(); }catch(Exception){}try {Sinvpay_amount(); }catch(Exception){}try {SinvDepositItemSinvDepositItemnetamount_after_vat(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemnetamount_before_vat(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemdiscount_amount(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemamount(); }catch(Exception){}try {SinvInvoiceItemSinvInvoiceItemnetamount_before_vat(); }catch(Exception){}try {Sinvamount(); }catch(Exception){}try {Sinvnetamount_before_vat(); }catch(Exception){}try {Sinvextra_discount_amount(); }catch(Exception){}try {Sinvvat_amount(); }catch(Exception){}try {Sinvnetamount_after_vat(); }catch(Exception){}try {Sinvpurchase_discount_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemnetamount_after_vat();Sinvvat_amount();Sinvpurchase_discount_amount();Sinvnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){SinvMaterialItemSinvMaterialItemamount();SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemdiscount_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();Sinvextra_discount_amount();Sinvamount();Sinvpurchase_discount_amount();Sinvnetamount_before_vat();Sinvnetamount_after_vat();Sinvvat_amount();}if(field == 'updateMaster.vat_type'){Sinvpurchase_discount_amount();Sinvnetamount_after_vat();}if(field == 'DeleteItemFormPaymentItem.medium_amount'){Sinvpayment_medium_amount();}if(field == 'updateMaster.txDate'){Sinvdue_date();}if(field == 'DeleteItemFormInvoiceItem.vat_amount'){SinvInvoiceItemSinvInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.pay_amount'){Sinvpay_amount();}if(field == 'DeleteItemFormDepositItem.vat_amount'){Sinvvat_amount();Sinvpurchase_discount_amount();Sinvdeposit_vat();Sinvnetamount_after_vat();SinvDepositItemSinvDepositItemnetamount_after_vat();}if(field == 'updateMaster.purchase_discount_value'){Sinvpurchase_discount_amount();}if(field == 'DeleteItemFormCreditNoteItem.vat_amount'){SinvCreditNoteItemSinvCreditNoteItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_value'){Sinvextra_discount_amount();Sinvpurchase_discount_amount();Sinvnetamount_before_vat();Sinvnetamount_after_vat();}if(field == 'DeleteItemFormDepositItem.netamount_before_vat'){Sinvdeposit_before_vat();Sinvpurchase_discount_amount();Sinvnetamount_before_vat();Sinvnetamount_after_vat();SinvDepositItemSinvDepositItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){SinvMaterialItemSinvMaterialItemamount();SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemdiscount_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();Sinvextra_discount_amount();Sinvamount();Sinvpurchase_discount_amount();Sinvnetamount_before_vat();Sinvnetamount_after_vat();Sinvvat_amount();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){SinvInvoiceItemSinvInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();Sinvvat_amount();Sinvpurchase_discount_amount();Sinvnetamount_after_vat();}if(field == 'updateMaster.creditterm'){Sinvdue_date();}if(field == 'DeleteItemFormMaterialItem.discount_value'){SinvMaterialItemSinvMaterialItemamount();SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemdiscount_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();Sinvextra_discount_amount();Sinvamount();Sinvpurchase_discount_amount();Sinvnetamount_before_vat();Sinvnetamount_after_vat();Sinvvat_amount();}if(field == 'DeleteItemFormCreditNoteItem.netamount_before_vat'){SinvCreditNoteItemSinvCreditNoteItemnetamount_after_vat();} 
 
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
Sinvpay_amountconstrain();Sinvpurchase_typeconstrain();SinvMaterialItemSinvMaterialItemquantityconstrain();}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {SinvMaterialItemSinvMaterialItemdiscount_amount(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemnetamount_before_vat(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemnetamount_after_vat(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemamount(); }catch(Exception){}try {SinvMaterialItemSinvMaterialItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){SinvMaterialItemSinvMaterialItemamount();SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemdiscount_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SinvMaterialItemSinvMaterialItemamount();SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemdiscount_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SinvMaterialItemSinvMaterialItemamount();SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemdiscount_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){SinvMaterialItemSinvMaterialItemvat_amount();SinvMaterialItemSinvMaterialItemnetamount_before_vat();SinvMaterialItemSinvMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
SinvMaterialItemSinvMaterialItemquantityconstrain();}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {SinvDepositItemSinvDepositItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_amount'){SinvDepositItemSinvDepositItemnetamount_after_vat();}if(field == 'updateMaster.netamount_before_vat'){SinvDepositItemSinvDepositItemnetamount_after_vat();} 
 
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

function recal(field) {if(field=='all'){try {SinvInvoiceItemSinvInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){SinvInvoiceItemSinvInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){SinvInvoiceItemSinvInvoiceItemnetamount_before_vat();} 
 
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

function recal(field) {if(field=='all'){try {SinvCreditNoteItemSinvCreditNoteItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_amount'){SinvCreditNoteItemSinvCreditNoteItemnetamount_after_vat();}if(field == 'updateMaster.netamount_before_vat'){SinvCreditNoteItemSinvCreditNoteItemnetamount_after_vat();} 
 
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
business-documents type=Sinv
  standard
    states
    task-list
  business-document name=Sinv type=Sinv version=1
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
      attribute-member data-type=red.inf.sinv.sinv.SinvModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
  business-document name=Sinv501 type=Sinv501 version=1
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
      attribute-member data-type=red.inf.sinv.sinv.SinvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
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
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=netamount_before_vat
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
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=witholdingtax_condition
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=witholdingtax_departmentID
          attribute hiddentype=hide name=witholdingtax_departmentCode
          attribute hiddentype=hide name=witholdingtax_departmentName
          attribute hiddentype=hide name=taxtypeID
          attribute hiddentype=hide name=taxtypeCode
          attribute hiddentype=hide name=taxtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.sinv.sinv.SinvModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Sinv_Initial_From_SystemParameter
  business-document name=Sinv502 type=Sinv502 version=1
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.sinv.sinv.SinvModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Sinv_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.sinv.sinv.SinvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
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
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=netamount_before_vat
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
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=witholdingtax_condition
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=witholdingtax_departmentID
          attribute hiddentype=hide name=witholdingtax_departmentCode
          attribute hiddentype=hide name=witholdingtax_departmentName
          attribute hiddentype=hide name=taxtypeID
          attribute hiddentype=hide name=taxtypeCode
          attribute hiddentype=hide name=taxtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
  business-document name=SVG type=SVG version=1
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.sinv.sinv.SinvModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Sinv_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.sinv.sinv.SinvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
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
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=netamount_before_vat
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
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=witholdingtax_condition
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=witholdingtax_departmentID
          attribute hiddentype=hide name=witholdingtax_departmentCode
          attribute hiddentype=hide name=witholdingtax_departmentName
          attribute hiddentype=hide name=taxtypeID
          attribute hiddentype=hide name=taxtypeCode
          attribute hiddentype=hide name=taxtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
  business-document name=SVS type=SVS version=1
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.sinv.sinv.SinvModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Sinv_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.sinv.sinv.SinvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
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
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=netamount_before_vat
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
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=witholdingtax_condition
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=witholdingtax_departmentID
          attribute hiddentype=hide name=witholdingtax_departmentCode
          attribute hiddentype=hide name=witholdingtax_departmentName
          attribute hiddentype=hide name=taxtypeID
          attribute hiddentype=hide name=taxtypeCode
          attribute hiddentype=hide name=taxtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
  business-document name=SVD type=SVD version=1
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.sinv.sinv.SinvModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Sinv_Initial_From_SystemParameter
    states
    hidden
      attribute-member data-type=red.inf.sinv.sinv.SinvModel
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=collection_type
        attribute hiddentype=hide name=collection_remark
        attribute hiddentype=hide name=purchase_type
        attribute hiddentype=hide name=material_input_type
        attribute hiddentype=hide name=have_taxinvoice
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
        attribute hiddentype=hide name=payment_fee_amount
        attribute hiddentype=hide name=pay_amount
        attribute hiddentype=hide name=purchase_discount_value
        attribute hiddentype=hide name=purchase_discount_amount
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=movementtypeID
        attribute hiddentype=hide name=movementtypeCode
        attribute hiddentype=hide name=movementtypeName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.sinv.sinv.SinvMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=extra_discount_amount
          attribute hiddentype=hide name=netamount_before_vat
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
        attributes class-name=red.inf.sinv.sinv.SinvDepositItemModel name=DepositItem
        attributes class-name=red.inf.sinv.sinv.SinvInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvCreditNoteItemModel name=CreditNoteItem
        attributes class-name=red.inf.sinv.sinv.SinvWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=witholdingtax_condition
          attribute hiddentype=hide name=remark
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocno
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=witholdingtax_departmentID
          attribute hiddentype=hide name=witholdingtax_departmentCode
          attribute hiddentype=hide name=witholdingtax_departmentName
          attribute hiddentype=hide name=taxtypeID
          attribute hiddentype=hide name=taxtypeCode
          attribute hiddentype=hide name=taxtypeName
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.sinv.sinv.SinvAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_P_AP_001_Update_Sinv_Apopenitem`, `GEN_AC_P_AP_007_Update_Sinv_Payamount`, `GEN_AC_P_AP_008_Update_Sinv_Payamount_Undo`, `GEN_AC_P_GL_014_Update_Sinv_Material`, `GEN_AC_P_GL_015_Update_Sinv_Difference`, `GEN_FI_P_Sinv_001_UpdateAfterExchange`, `GEN_FI_P_Sinv_002_Update_Sinv_Payamount_From_Pv`, `GEN_FI_P_Sinv_003_Update_Sinv_Payamount_From_Pv_Undo`, `GEN_FI_P_Sinv_Initial_From_SystemParameter`, `GEN_FI_P_Sinv_Update_MovementType`, `GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv`, `GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv_Undo`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinv_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, FLOW_REFDOCTYPE, VENDOR_NAME, AMOUNT, NETAMOUNT_AFTER_VAT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.POSTDATE,B.CODE AS BCODE,B.NAME AS BNAME,C.CODE AS CCODE,C.NAME AS CNAME,A.EXTERNAL_REFDOCTYPE,A.EXTERNAL_REFDOCNO,A.EXTERNAL_REFDOCDATE,A.FLOW_REFDOCTYPE,A.VENDOR_NAME,A.AMOUNT,A.NETAMOUNT_AFTER_VAT FROM  sinvsinv A , businesspartnerbusinesspartner D, businesspartnertypebusinesspartnertype F, currencycurrency G, departmentdepartment C, branchbranch B, businesspartnerbusinesspartner E WHERE  A.VENDORID = D.ID AND  A.BUSINESSPARTNERTYPEID = F.ID AND  A.DEPARTMENTID = C.ID AND  A.BRANCHID = B.ID AND  A.CURRENCYID = G.ID AND  A.PAYEEID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinv_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, FLOW_REFDOCTYPE, VENDOR_NAME, AMOUNT, NETAMOUNT_AFTER_VAT
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinv_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvapopenitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvapproveitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvaropenitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvcenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvcenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvcenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvcenteritem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvglitem A , postingtypepostingtype C, currencycurrency D, glaccountglaccount B WHERE  A.CURRENCYID = D.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvglitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvmaterialitem A , vatvat F, materialmaterial B, termofpaymentkeytermofpaymentkey G, currencycurrency D, unitofmeasureunitofmeasure C, witholdingtaxwitholdingtax E WHERE  A.CURRENCYID = D.ID AND  A.VATID = F.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.TERMOFPAYMENTKEYID = G.ID AND  A.WITHOLDINGTAXID = E.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvmaterialitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvprintitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvtransportitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvvatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvvatitem A , vatvat B WHERE  A.VATID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvvatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvvatitem_L.jrxml`

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvwitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.sinvID  FROM  sinvsinvwitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvwitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinvwitholdingtaxitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinv_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, FLOW_REFDOCTYPE, VENDOR_NAME, AMOUNT, NETAMOUNT_AFTER_VAT
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinv_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinv_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, POSTDATE, BCODE, BNAME, CCODE, CNAME, EXTERNAL_REFDOCTYPE, EXTERNAL_REFDOCNO, EXTERNAL_REFDOCDATE, FLOW_REFDOCTYPE, VENDOR_NAME, AMOUNT, NETAMOUNT_AFTER_VAT
- query: เหมือน `WEB-INF/jsp/sinv/form/sinv/sinv/sinvsinv_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvapopenitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvapproveitem A , employeeemployee C, releaseprofilereleaseprofile B WHERE  A.APPROVE_BYID = C.ID AND  A.RELEASE_PROFILEID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvapproveitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvaropenitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvcenteritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvcenteritem A , centercenter B WHERE  A.CENTERID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvcenteritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvcenteritem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvglitem A , postingtypepostingtype C, currencycurrency D, glaccountglaccount B WHERE  A.CURRENCYID = D.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvglitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvmaterialitem A , vatvat F, materialmaterial B, termofpaymentkeytermofpaymentkey G, currencycurrency D, unitofmeasureunitofmeasure C, witholdingtaxwitholdingtax E WHERE  A.CURRENCYID = D.ID AND  A.VATID = F.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.TERMOFPAYMENTKEYID = G.ID AND  A.WITHOLDINGTAXID = E.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvmaterialitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvprintitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvtransportitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvvatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvvatitem A , vatvat B WHERE  A.VATID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvvatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvvatitem_L.jrxml`

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvwitholdingtaxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.SINVID  FROM  sinvsinvwitholdingtaxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND SINVID=$P{masterid}
```

### `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvwitholdingtaxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/sinv/report/sinv/sinv/sinvsinvwitholdingtaxitem_L.jrxml`

