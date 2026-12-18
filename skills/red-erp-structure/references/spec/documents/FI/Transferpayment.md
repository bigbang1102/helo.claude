# Transferpayment — รายการโอนเงินระหว่างธนาคาร (MTR) / รายการโอนเงินระหว่างธนาคาร (MTR)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | TransferpaymentFacade |
| โมดูล | FI |
| ตารางหลัก | `transferpaymenttransferpayment` (UAT ~8 แถว) |
| รุ่นย่อย (businessdocumentextend) | MTR,Transferpayment |
| ใช้ใน BP | GEN_FI_019_TransferPayment |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `transferpaymenttransferpayment` (UAT ~8 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| post_remark | String | text | YES |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL | Y |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| transfer_payment_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดโอนเงิน / transfer_payment_amount | labelNumber2pR |  |  |
| transfer_receive_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับโอนเงิน / transfer_receive_amount | labelNumber2pR |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| payee_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payee_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อผู้โอนเงิน / payee_businesspartnerCode | labelTextL | Y |  |
| payee_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อผู้โอนเงิน / payee_businesspartnerName | labelTextL | Y |  |
| payer_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payer_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อผู้รับโอนเงิน / payer_businesspartnerCode | labelTextL | Y |  |
| payer_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อผู้รับโอนเงิน / payer_businesspartnerName | labelTextL | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE transferpaymenttransferpayment_UIL(TXNO
)

### PaymentItem — `transferpaymenttransferpaymentpaymentitem` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ชำระโดย / paymentmethod | labelText | Y |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| paymedium_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymedium_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / paymedium_bookno | labelText |  |  |
| paymedium_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERPAYMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERPAYMENTID
,DETAILORDERNO
) · UNIQUE TRANSFERPAYMENT_UIL(TRANSFERPAYMENTID
,DETAILORDERNO
)

### ReceiveItem — `transferpaymenttransferpaymentreceiveitem` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| receivemethodCode | String | varchar(64) | NO |  |  | รับชำระโดย / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| cheque_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cheque_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / cheque_bookno | labelText |  |  |
| cheque_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText | Y |  |
| payeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERPAYMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERPAYMENTID
,DETAILORDERNO
) · UNIQUE TRANSFERPAYMENT_UIL(TRANSFERPAYMENTID
,DETAILORDERNO
)

### GLAccountItem — `transferpaymenttransferpaymentglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERPAYMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERPAYMENTID
,DETAILORDERNO
) · UNIQUE TRANSFERPAYMENT_UIL(TRANSFERPAYMENTID
,DETAILORDERNO
)

### SubLedgerItem — `transferpaymenttransferpaymentsubledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / vat_businesspartner | labelText |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERPAYMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERPAYMENTID
,DETAILORDERNO
) · UNIQUE TRANSFERPAYMENT_UIL(TRANSFERPAYMENTID
,DETAILORDERNO
)

### SpecialLedgerItem — `transferpaymenttransferpaymentspecialledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(64) | NO |  |  | DR / dr | labelText |  |  |
| cr | String | varchar(64) | NO |  |  | CR / cr | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| specialledgerview | String | varchar(64) | NO |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(64) | NO |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERPAYMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERPAYMENTID
,DETAILORDERNO
) · UNIQUE TRANSFERPAYMENT_UIL(TRANSFERPAYMENTID
,DETAILORDERNO
)

### ProfitCenterGLItem — `transferpaymenttransferpaymentprofitcenterglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(64) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(64) | NO |  |  | ProfitCenter ระดับสุดท้าย / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERPAYMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERPAYMENTID
,DETAILORDERNO
) · UNIQUE TRANSFERPAYMENT_UIL(TRANSFERPAYMENTID
,DETAILORDERNO
)

### CostCenterGLItem — `transferpaymenttransferpaymentcostcenterglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(64) | NO |  |  | CostCenter ระดับสุดท้าย / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERPAYMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERPAYMENTID
,DETAILORDERNO
) · UNIQUE TRANSFERPAYMENT_UIL(TRANSFERPAYMENTID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Transferpaymenttransfer_payment_amount(){_setValue_From_Field('transfer_payment_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormPaymentItem')));}

/*calculate*/function Transferpaymentduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Transferpaymenttransfer_receive_amount(){_setValue_From_Field('transfer_receive_amount', _get_Round_Number(_get_Summation_Field('medium_amount','DeleteItemFormReceiveItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Transferpaymenttransfer_payment_amount(); }catch(Exception){}try {Transferpaymentduedate(); }catch(Exception){}try {Transferpaymenttransfer_receive_amount(); }catch(Exception){}}if(field == 'DeleteItemFormPaymentItem.medium_amount'){Transferpaymenttransfer_payment_amount();}if(field == 'updateMaster.txDate'){Transferpaymentduedate();}if(field == 'updateMaster.credit_term'){Transferpaymentduedate();}if(field == 'DeleteItemFormReceiveItem.medium_amount'){Transferpaymenttransfer_receive_amount();} 
 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReceiveItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveItem'); } catch (Exception){ } 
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
business-documents type=Transferpayment
  standard
    states
    task-list
  business-document name=Transferpayment type=Transferpayment version=1
    states
    validation enable=true end-date=unbound start-date=18/04/2022 suspend=false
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
  business-document name=MTR type=MTR version=1
    validation enable=true end-date=unbound start-date=18/04/2022 suspend=false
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
      init-attribute-member data-type=red.inf.transferpayment.transferpayment.TransferpaymentModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_MTR
    init-value
      init-attribute-member
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_019
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentReceiveItemModel name=ReceiveItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_020
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentCostCenterGLItemModel name=CostCenterGLItem
    states
    hidden
      attribute-member data-type=red.inf.transferpayment.transferpayment.TransferpaymentModel
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentReceiveItemModel name=ReceiveItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.transferpayment.transferpayment.TransferpaymentCostCenterGLItemModel name=CostCenterGLItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_M_MTR_UPDATE_RECEIVEITEM`, `GEN_FI_M_QP_Update_MTR_PaymentItem_Status`, `GEN_FI_M_QP_Update_MTR_PaymentItem_Status_undo`, `GEN_FI_M_QR_Update_MTR_PaymentItem_Status`, `GEN_FI_M_QR_Update_MTR_PaymentItem_Status_undo`, `GEN_PC_INITIAL_MTR`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

