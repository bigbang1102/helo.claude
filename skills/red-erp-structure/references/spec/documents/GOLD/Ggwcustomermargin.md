# Ggwcustomermargin — เมนูรับฝากหลักประกัน / เมนูรับฝากหลักประกัน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GgwcustomermarginFacade |
| โมดูล | GOLD |
| ตารางหลัก | `ggwcustomermarginggwcustomermargin` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CMG,CMGS,CMGT,Ggwcustomermargin |
| ใช้ใน BP | GEN_GGW_CUSTOMERMargin, GEN_GGW_CUSTOMERMargin_2level, GEN_GGW_CUSTOMERMargin_GOLD, GEN_GGW_CUSTOMERMargin_Group, GEN_GGW_CUSTOMERMargin_MONEY, GEN_GGW_CUSTOMERMargin_Special, GEN_GGW_CUSTOMERMargin_Special_2level, GEN_GGW_CUSTOMERMargin_Temporally, GEN_GGW_CUSTOMERMargin_Temporally_2level |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `ggwcustomermarginggwcustomermargin` (UAT ~0 แถว)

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
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | labelNumberR | Y |  |
| namemargin_cust_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / namemargin_cust_name | labelTextL |  |  |
| margin_cust_date | Date | date | NO |  |  | วันที่ / margin_cust_date | textDate |  |  |
| margin_cust_type | String | varchar(64) | NO |  |  | ประเภทการทำรายการ / margin_cust_type | labelTextL |  | opt: margin_cust_type |
| officer_marketing | String | varchar(64) | NO |  |  | เจ้าหน้าที่การตลาดชื่อ / officer_marketing | text |  |  |
| creditterm_buy | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม ซื้อ / creditterm_buy | textNumber |  |  |
| creditterm_sell | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม ขาย / creditterm_sell | textNumber |  |  |
| default_interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย กรณีผิดนัดชำระ / default_interest_rate | textNumber2p |  |  |
| margin_cal_type | String | varchar(64) | NO |  |  | การคำนวณวงเงิน / collateral_per_baht | select |  | opt: margin_cal_type |
| current_gold_price | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าทองปัจจุบัน / collateral_per_baht | textNumber2p |  |  |
| collateral_per_baht | Double | decimal(21,5) | NO | 0.00000 |  | หลักประกันต่อบาททอง / collateral_per_baht | textNumber2p |  |  |
| iscustomer | Boolean | char(1) | NO | N |  | ลูกค้า / iscustomer | boolean |  |  |
| isvendor | Boolean | char(1) | NO | N |  | ผู้ขาย / isvendor | boolean |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| margin_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ / margin_amount | labelNumber2pR |  |  |
| margingold_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ (บาททอง) / margingold_amount | textNumber2p |  |  |
| margin_sum_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงินที่เทรดได้ / margin_sum_amount | textNumber2p |  |  |
| margingold965_sum_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินต่อบาททอง (965) / margingold965_sum_amount | textNumber2p |  |  |
| margingold999_sum_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินต่อบาททอง (999) / margingold999_sum_amount | textNumber2p |  |  |
| margin_deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินฝาก(บาท) / margin_deposit_amount | textNumber2p |  |  |
| margin_withdraw_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินถอน(บาท) / margin_withdraw_amount | textNumber2p |  |  |
| margin_gold | Double | decimal(21,5) | NO | 0.00000 |  | ทองที่เทรดได้ / margin_gold | textNumber2p |  |  |
| margin_gold_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้จากทอง / margin_gold_amount | textNumber2p |  |  |
| margin_gold965_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้จากทอง (965) / margin_gold965_amount | textNumber2p |  |  |
| margin_gold999_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้จากทอง (999) / margin_gold999_amount | textNumber2p |  |  |
| margin_gold965 | Double | decimal(21,5) | NO | 0.00000 |  | ทองหลักประกัน 96.5(บาททอง) / margin_gold965 | textNumber2p |  |  |
| margin_gold999 | Double | decimal(21,5) | NO | 0.00000 |  | ทองหลักประกัน 99.99(บาททอง) / margin_gold999 | textNumber2p |  |  |
| margin_gold_other | Double | decimal(21,5) | NO | 0.00000 |  | ทองหลักประกันอื่นๆ (บาททอง) / margin_gold_other | textNumber2p |  |  |
| company_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองแท่งขายออก 96.5 / company_sellprice | textNumber2p |  |  |
| company_buyprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองรูปพรรณรับซื้อคืน 96.5 / company_buyprice | textNumber2p |  |  |
| temporally_buy | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อชั่วคราว / temporally_buy | textNumber2p |  |  |
| temporally_sell | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายชั่วคราว / temporally_sell | textNumber2p |  |  |
| outstanding_temporally_buy | Double | decimal(21,5) | NO | 0.00000 |  | outstanding วงเงินซื้อชั่วคราว / outstanding_temporally_buy | textNumber2p |  |  |
| outstanding_temporally_sell | Double | decimal(21,5) | NO | 0.00000 |  | outstanding วงเงินขายชั่วคราว / outstanding_temporally_sell | textNumber2p |  |  |
| temporally_buy_965 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อชั่วคราว / temporally_buy_965 | textNumber2p |  |  |
| temporally_sell_965 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายชั่วคราว / temporally_sell_965 | textNumber2p |  |  |
| temporally_buy_999 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อชั่วคราว / temporally_buy_999 | textNumber2p |  |  |
| temporally_sell_999 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายชั่วคราว / temporally_sell_999 | textNumber2p |  |  |
| special_buy | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อพิเศษ / special_buy | textNumber2p |  |  |
| special_sell | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายพิเศษ / special_sell | textNumber2p |  |  |
| special_buy_965 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อพิเศษ / special_buy_965 | textNumber2p |  |  |
| special_sell_965 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายพิเศษ / special_sell_965 | textNumber2p |  |  |
| special_buy_999 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อพิเศษ / special_buy_999 | textNumber2p |  |  |
| special_sell_999 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายพิเศษ / special_sell_999 | textNumber2p |  |  |
| marketprice_buy | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อตามราคาตลาด / marketprice_buy | textNumber2p |  |  |
| marketprice_sell | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายตามราคาตลาด / marketprice_sell | textNumber2p |  |  |
| marketprice_buy_965 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อตามราคาตลาด / marketprice_buy_965 | textNumber2p |  |  |
| marketprice_sell_965 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายตามราคาตลาด / marketprice_sell_965 | textNumber2p |  |  |
| marketprice_buy_999 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินซื้อตามราคาตลาด / marketprice_buy_999 | textNumber2p |  |  |
| marketprice_sell_999 | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินขายตามราคาตลาด / marketprice_sell_999 | textNumber2p |  |  |
| margintype | String | varchar(250) | NO |  |  | ประเภทวงเงิน / margintype | select |  | opt: margintype |
| goldtype | String | varchar(250) | NO |  |  | ประเภททองที่คำนวณวงเงิน / goldtype | select |  | opt: goldtype |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(64) | NO |  |  | ประเภทลูกค้า* / customertype | text |  |  |
| customertypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendortypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendortypeCode | String | varchar(64) | NO |  |  | ประเภทผู้ขาย* / vendortype | text |  |  |
| vendortypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / businesspartnerName | labelTextL |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(64) | NO |  |  | กลุ่มผู้ขาย / vendorgroup | text |  |  |
| vendorgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE ggwcustomermarginggwcustomermargin_UIL(TXNO
)

### RvItem — `ggwcustomermarginggwcustomermarginrvitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| deposit_type | String | varchar(64) | NO |  |  | ฝากเงินโดย / deposit_type | select |  | opt: deposit_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าเงินหลักประกัน / amount | eba_labelNumber2pR |  |  |
| margin_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ / margin_amount | labelNumber2pR |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่รับเงิน / paymedium_date | labelDate |  |  |
| deposit_bankbranch | String | varchar(64) | NO |  |  | สาขา / deposit_bankbranch | labelText |  |  |
| deposit_bankacct_no | String | varchar(64) | NO |  |  | เลขที่บัญชี / deposit_bankacct_no | labelText |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| cash_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดรับ / cash_in | eba_labelNumber2pR |  |  |
| creditcardtypecharge | Double | decimal(21,5) | NO | 0.00000 |  | % ค่าธรรมเนียม / creditcardtypecharge | eba_labelNumber2pR |  |  |
| creditcardno | String | varchar(64) | NO |  |  | เลขที่บัตรเครดิต / creditcardno | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| margingold_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ (บาททอง) / margingold_amount | textNumber2p |  |  |
| amount_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| amount_currencyCode | String | varchar(64) | NO |  |  | สกุลเงินหลักประกัน / currency | labelText | Y |  |
| amount_currencyName | String | varchar(64) | NO |  |  |  |  | Y |  |
| margin_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| margin_currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน Margin / currency | labelText |  |  |
| margin_currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | เข้าบัญชีธนาคาร / bank | labelText |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| deposit_cheque_frombankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deposit_cheque_frombankCode | String | varchar(64) | NO |  |  | เช็คสั่งจ่ายธนาคาร / deposit_cheque_frombank | labelText |  |  |
| deposit_cheque_frombankName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentcardCode | String | varchar(64) | NO |  |  | ประเภทบัตรเครดิต / paymentcard | labelText |  |  |
| paymentcardName | String | varchar(64) | NO |  |  |  |  |  |  |
| issuebankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| issuebankCode | String | varchar(64) | NO |  |  | ธนาคารผู้ออกบัตร / issuebank | labelText |  |  |
| issuebankName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivableID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivableCode | String | varchar(64) | NO |  |  | ลูกหนี้การค้า / receivable | labelText |  |  |
| receivableName | String | varchar(64) | NO |  |  |  |  |  |  |
| creditcardtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| creditcardtypeCode | String | varchar(64) | NO |  |  | ชนิดบัตรเครดิต / creditcardtype | labelText |  |  |
| creditcardtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| thirdparty_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| thirdparty_businesspartnerCode | String | varchar(64) | NO |  |  | บริษัทผู้รับชำระเงินแทน / thirdparty_businesspartner | labelText |  |  |
| thirdparty_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWCUSTOMERMARGINID` decimal(10,0)

index: UNIQUE GGWCUSTOMERMARGIN_UIL(GGWCUSTOMERMARGINID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWCUSTOMERMARGINID
,DETAILORDERNO
)

### GrItem — `ggwcustomermarginggwcustomermargingritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| goldtype | String | varchar(64) | NO |  |  | ประเภททองที่คำนวณวงเงิน / goldtype | select |  | opt: goldtype |
| brand | String | varchar(64) | NO |  |  | ทองรูปพรรณ ยี่ห้อ / brand | labelText |  |  |
| gold_qty | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / gold_qty | eba_labelNumber2pR |  |  |
| goldprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทอง(บาท) / goldprice | eba_labelNumber2pR |  |  |
| margin_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ / margin_amount | labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber5pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber5pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber5pR |  |  |
| margin_amount_standard | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินMargin Standard / margin_amount_standard | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber5pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าเงินหลักประกัน / amount | eba_labelNumber2pR |  |  |
| margingold_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ (บาททอง) / margingold_amount | textNumber2p |  |  |
| goldprice_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| goldprice_currencyCode | String | varchar(64) | NO |  |  | สกุลเงินราคาทอง / currency | labelText | Y |  |
| goldprice_currencyName | String | varchar(64) | NO |  |  |  |  | Y |  |
| margin_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| margin_currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน Margin / currency | labelText |  |  |
| margin_currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL | Y |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ Stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| price_orderunitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| price_orderunitCode | String | varchar(64) | NO |  |  | หน่วยนับราคา / price_orderunit | labelText | Y |  |
| price_orderunitName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWCUSTOMERMARGINID` decimal(10,0)

index: UNIQUE GGWCUSTOMERMARGIN_UIL(GGWCUSTOMERMARGINID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWCUSTOMERMARGINID
,DETAILORDERNO
)

### PvItem — `ggwcustomermarginggwcustomermarginpvitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| withdraw_type | String | varchar(64) | NO |  |  | ช่องทางการรับเงิน / withdraw_type | select |  | opt: withdraw_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าเงินหลักประกัน / amount | eba_labelNumber2pR |  |  |
| margin_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ / margin_amount | labelNumber2pR |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่รับเงิน / paymedium_date | labelDate |  |  |
| withdraw_bankbranch | String | varchar(64) | NO |  |  | สาขา / withdraw_bankbranch | labelText |  |  |
| withdraw_bankacct_no | String | varchar(64) | NO |  |  | เลขที่บัญชี / withdraw_bankacct_no | labelText |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| margingold_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ (บาททอง) / margingold_amount | textNumber2p |  |  |
| amount_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| amount_currencyCode | String | varchar(64) | NO |  |  | สกุลเงินหลักประกัน / currency | labelText | Y |  |
| amount_currencyName | String | varchar(64) | NO |  |  |  |  | Y |  |
| margin_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| margin_currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน Margin / currency | labelText |  |  |
| margin_currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | วิธีการถอนเงิน / paymentmethod | labelText | Y |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | เข้าบัญชีธนาคาร / bank | labelText |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymedium_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymedium_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / paymedium_bookno | labelText |  |  |
| paymedium_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWCUSTOMERMARGINID` decimal(10,0)

index: UNIQUE GGWCUSTOMERMARGIN_UIL(GGWCUSTOMERMARGINID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWCUSTOMERMARGINID
,DETAILORDERNO
)

### GiItem — `ggwcustomermarginggwcustomermargingiitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| goldtype | String | varchar(64) | NO |  |  | ประเภททองที่คำนวณวงเงิน / goldtype | select |  | opt: goldtype |
| brand | String | varchar(64) | NO |  |  | ทองรูปพรรณ ยี่ห้อ / brand | labelText |  |  |
| gold_qty | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / gold_qty | eba_labelNumber2pR |  |  |
| goldprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทอง(บาท) / goldprice | eba_labelNumber2pR |  |  |
| margin_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ / margin_amount | labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber5pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber5pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber5pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber5pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าเงินหลักประกัน / amount | eba_labelNumber2pR |  |  |
| margingold_amount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินที่เทรดได้ (บาททอง) / margingold_amount | textNumber2p |  |  |
| goldprice_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| goldprice_currencyCode | String | varchar(64) | NO |  |  | สกุลเงินราคาทอง / currency | labelText | Y |  |
| goldprice_currencyName | String | varchar(64) | NO |  |  |  |  | Y |  |
| margin_currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| margin_currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน Margin / currency | labelText |  |  |
| margin_currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL | Y |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ Stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| price_orderunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| price_orderunitCode | String | varchar(64) | NO |  |  | หน่วยนับราคา / price_orderunit | labelText | Y |  |
| price_orderunitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWCUSTOMERMARGINID` decimal(10,0)

index: UNIQUE GGWCUSTOMERMARGIN_UIL(GGWCUSTOMERMARGINID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWCUSTOMERMARGINID
,DETAILORDERNO
)

### AttachItem — `ggwcustomermarginggwcustomermarginattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWCUSTOMERMARGINID` decimal(10,0)

index: UNIQUE GGWCUSTOMERMARGIN_UIL(GGWCUSTOMERMARGINID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWCUSTOMERMARGINID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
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
business-documents type=Ggwcustomermargin
  standard
    states
    task-list
  business-document name=Ggwcustomermargin type=Ggwcustomermargin version=1
    states
    validation enable=true end-date=unbound start-date=26/10/2023 suspend=false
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
  business-document name=CMG type=CMG version=1
    states
    validation enable=true end-date=unbound start-date=26/10/2023 suspend=false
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
      init-attribute-member businessdocument-from=KYC data-type=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginModel documenttype-from=Ggwkyccorporation inittype=many2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=ggwcustomerid data-to=ggwcustomerid data-type=java.lang.Integer isGroup=false
        attribute data-to=namemargin_cust_name data-type=java.lang.String isGroup=false process-expression=$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_name"):$M.getString("first_name_thai")
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="CMG-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-from=businesspartner_code data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-CMG-01"
        predefine-mappings
          predefine-mapping ⇒ GEN_TRADEX_INITIAL_CMG
        init-attribute-display
          attribute caption=คู่ค้า fieldname=businesspartner_code
          attribute caption=ประเภท fieldname=kyc_type
          attribute caption=ชื่อ fieldname=first_name_thai
          attribute caption=ชื่อนิติบุคคล fieldname=juristic_name
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=AttachItem
            attribute caption=ไฟล์ fieldname=attachfiletypeCode
            attribute caption=รายละเอียด fieldname=description
  business-document name=CMGT type=CMGT version=1
    validation enable=true end-date=unbound start-date=26/10/2023 suspend=false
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
      attribute-member data-type=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginModel
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginRvItemModel name=RvItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginGrItemModel name=GrItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginPvItemModel name=PvItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginGiItemModel name=GiItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=KYC data-type=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginModel documenttype-from=Ggwkyccorporation inittype=one2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=ggwcustomerid data-to=ggwcustomerid data-type=java.lang.Integer isGroup=false
        attribute data-to=namemargin_cust_name data-type=java.lang.String isGroup=false process-expression=$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_name"):$M.getString("first_name_thai")
        attribute data-to=margin_cust_type data-type=java.lang.String default-value="temporary" isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-from=businesspartner_code data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=""
        init-attribute-display
          attribute caption=คู่ค้า fieldname=businesspartner_code
          attribute caption=ประเภท fieldname=kyc_type
          attribute caption=ชื่อ fieldname=first_name_thai
          attribute caption=ชื่อนิติบุคคล fieldname=juristic_name
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=AttachItem
            attribute caption=ไฟล์ fieldname=attachfiletypeCode
            attribute caption=รายละเอียด fieldname=description
  business-document name=CMGS type=CMGS version=1
    validation enable=true end-date=unbound start-date=26/10/2023 suspend=false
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
      attribute-member data-type=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginModel
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginRvItemModel name=RvItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginGrItemModel name=GrItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginPvItemModel name=PvItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginGiItemModel name=GiItem
        attributes class-name=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=KYC data-type=red.inf.ggwcustomermargin.ggwcustomermargin.GgwcustomermarginModel documenttype-from=Ggwkyccorporation inittype=one2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-from=ggwcustomerid data-to=ggwcustomerid data-type=java.lang.Integer isGroup=false
        attribute data-to=namemargin_cust_name data-type=java.lang.String isGroup=false process-expression=$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_name"):$M.getString("first_name_thai")
        attribute data-to=margin_cust_type data-type=java.lang.String default-value="open" isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="CMGS-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-from=businesspartner_code data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-CMGS-01"
        init-attribute-display
          attribute caption=คู่ค้า fieldname=businesspartner_code
          attribute caption=ประเภท fieldname=kyc_type
          attribute caption=ชื่อ fieldname=first_name_thai
          attribute caption=ชื่อนิติบุคคล fieldname=juristic_name
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=AttachItem
            attribute caption=ไฟล์ fieldname=attachfiletypeCode
            attribute caption=รายละเอียด fieldname=description
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_GGW_CUSTOMERMargin_MONEY_clearGiItem`, `GEN_GGW_CUSTOMERMargin_MONEY_clearGrItem`, `GEN_GGW_CUSTOMERMargin_MONEY_clearPvItem`, `GEN_GGW_CUSTOMERMargin_MONEY_clearRvItem`, `GEN_GGW_Customermargin_AfterCreate`, `GEN_GGW_Margin_007_CreateBusinesspartnerO2O`, `GEN_GGW_Margin_008_TopupMarginBuy`, `GEN_GGW_Margin_008_TopupMarginSell`, `GEN_GGW_Margin_009_WithdrawMarginBuy`, `GEN_GGW_Margin_009_WithdrawMarginSell`, `GEN_GGW_Margin_010_ActiveAccMargin`, `GEN_GGW_Margin_010_ActiveAccMarginUSD`, `GEN_GGW_P_CMG_Special_002_TopupBUY`, `GEN_GGW_P_CMG_Special_002_TopupSELL`, `GEN_GGW_P_CMG_Special_002_WithdrawBUY`, `GEN_GGW_P_CMG_Special_002_WithdrawSELL`, `GEN_GGW_P_CMG_Temporally_002_TopupBUY`, `GEN_GGW_P_CMG_Temporally_002_TopupSELL`, `GEN_GGW_P_CUSTOMERMarginGroup_createCMGC`, `GEN_GGW_P_CUSTOMERMarginGroup_createCMGG`, `GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue`, `GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1`, `GEN_GGW_WEBHOOK_CUSTOMERMARGIN`, `GEN_TRADEX_INITIAL_CMG`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

