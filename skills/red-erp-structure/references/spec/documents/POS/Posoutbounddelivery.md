# Posoutbounddelivery — POS OB / POSOB5

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PosoutbounddeliveryFacade |
| โมดูล | POS |
| ตารางหลัก | `posoutbounddeliveryposoutbounddelivery` (UAT ~5 แถว) |
| รุ่นย่อย (businessdocumentextend) | POSOB,POSOB5,POSOBIV,POSOBIVS,Posoutbounddelivery |
| ใช้ใน BP | GEN_POS_001_POSOB, GEN_POS_003_POSOB5, GEN_POS_005_POSIV |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `posoutbounddeliveryposoutbounddelivery` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | YES |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | YES |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| businessplace_for_txno | String | varchar(64) | NO |  |  | ลำดับที่สาขาจดทะเบียน / businessplace_for_txno | text |  |  |
| araptype | String | varchar(64) | NO |  |  | ประเภทการตั้งหนี้ / paymenttype | select |  | opt: araptype |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| depstatus | String | varchar(50) | YES |  |  | สถานะหน่วยงาน / depstatus | select |  | opt: depstatus |
| status_stock | String | char(1) | YES | N | MUL | สถานะตัด stock / status_stock | select |  | opt: status_stock |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทลูกค้า / businesspartner_type | text |  |  |
| businesspartner_signature | String | varchar(250) | NO |  |  | ลายเซ็นต์ลูกค้า / businesspartner_signature | upload |  |  |
| downloadbusinesspartner_signature | String | varchar(250) | NO |  |  | downloadลายเซ็นต์ลูกค้า / downloadbusinesspartner_signature | downloadfromupload |  | opt: downloadbusinesspartner_signature |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / extra_discount_value | textNumber2p |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | textNumber2p |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| sales_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสดจากการขาย (ระบุ) / sales_discount_value | text |  |  |
| sales_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสดจากการขาย / sales_discount_amount | textNumber2p |  |  |
| pos_extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| expense_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค่าใช้จ่ายก่อนภาษี / expense_netamount_before_vat | textNumber2p |  |  |
| expense_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มค่าใช้จ่าย / expense_vat_amount | textNumber2p |  |  |
| expense_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค่าใช้จ่ายเงินรวมภาษี / expense_netamount_after_vat | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| all_point | Integer | decimal(10,0) | NO | 0 |  | คะแนนทั้งหมดก่อนหน้า / all_point | textNumber |  |  |
| point_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดจากการใช้คะแนน / point_discount | textNumber2p |  |  |
| point_discount_value | String | varchar(64) | NO |  |  | ส่วนลดจากการใช้คะแนน (ระบุ) / point_discount_value | text |  |  |
| use_point | Integer | decimal(10,0) | NO | 0 |  | คะแนนที่ใช้ครั้งนี้ / use_point | textNumber |  |  |
| points_this_bill | Integer | decimal(10,0) | NO | 0 |  | คะแนนจาก Bill นี้ / points_this_bill | textNumber |  |  |
| marketting_type | Integer | decimal(10,0) | NO | 0 |  | ประเภทรายการส่งเสริมการขาย / marketting_type | select |  | opt: marketting_type |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |
| gain_point | Integer | decimal(10,0) | NO | 0 |  | ยอดคะแนนที่ได้รับ / gain_point | textNumber |  |  |
| expire_date | Date | date | NO |  |  | วันที่หมดอายุ / expire_date | textDate |  |  |
| pos_variablegroupsave | String | varchar(64) | YES |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(64) | YES |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | labelTextL |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text |  |  |
| txdatetime | Timestamp | timestamp | YES |  | MUL | วันที่เวลาเอกสาร / txdatetime | textDateTimeHMS |  |  |
| company_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองแท่งขายออก 96.5 / company_sellprice | textNumber2p |  |  |
| company_buyprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองรูปพรรณรับซื้อคืน 96.5 / company_buyprice | textNumber2p |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(20) | YES |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | YES |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน610 / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| extra_field | String | varchar(64) | YES |  |  | ข้อมูลเพิ่มเติม / extra_field | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| salepersonCode | String | varchar(64) | YES |  | MUL | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| referenceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| referenceCode | String | varchar(50) | YES |  |  | Reference / reference | text |  |  |
| referenceName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | YES |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | YES |  |  | ลูกค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| vat_businesspartnerCode | String | varchar(50) | YES |  | MUL | รหัสข้อมูลลูกค้าตามใบกำกับภาษี / vat_businesspartnerCode | labelTextL | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อข้อมูลลูกค้าตามใบกำกับภาษี / vat_businesspartnerName | labelTextL | Y |  |
| promotion_pointID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotion_pointCode | String | varchar(50) | YES |  |  | Promotion ใช้คะแนน / promotion_point | text |  |  |
| promotion_pointName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(50) | YES |  |  | รายการ Promotion / promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotion_receive_pointID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotion_receive_pointCode | String | varchar(50) | YES |  |  | Promotion สะสมคะแนน / promotion_receive_point | text |  |  |
| promotion_receive_pointName | String | varchar(64) | NO |  |  |  |  |  |  |
| memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| memberCode | String | varchar(50) | YES |  |  | ข้อมูลสมาชิก / member | text |  |  |
| memberName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | YES |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | YES |  | MUL | คลังสินค้า / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoiceinfoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoiceinfoCode | String | varchar(50) | YES |  |  | ลูกค้าpos / taxinvoiceinfo | text |  |  |
| taxinvoiceinfoName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| outletCode | String | varchar(50) | YES |  | MUL | รหัสจุดขาย / outletCode | labelTextL | Y |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL | Y |  |
| rebate_listID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rebate_listCode | String | varchar(250) | NO |  |  | รายการ Rebate / rebate_list | text |  |  |
| rebate_listName | String | varchar(250) | NO |  |  |  |  |  |  |
| rebateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| rebateCode | String | varchar(50) | YES |  |  | รูปแบบคำนวณคะแนนสะสม / rebate | text |  |  |
| rebateName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(50) | YES |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | YES |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| campaignID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| campaignCode | String | varchar(50) | YES |  |  | รายการ Campaign / campaign | text |  |  |
| campaignName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | YES |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(50) | YES |  |  | กลุ่มการขาย / salegroup | text |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| posidID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| posidCode | String | varchar(50) | YES |  |  | หมายเลขเครื่องPOS / posid | text |  |  |
| posidName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COLLECTION_TYPE` varchar(64), `CREDIT_TERM` decimal(10,0), `DUEDATE` date, `SHIPPINGPOINT_NAME` varchar(64), `SHIPPINGPOINT_ADDRESS` varchar(64), `SHIPPINGPOINT_CITY` varchar(64), `SHIPPINGPOINT_ZIPCODE` varchar(64), `CONSIGMENT_STOCKSTATUS` varchar(64), `DISTRIBUTE_PROFIT` varchar(64), `INTERNALORDER` varchar(64), `PROJECTNO` varchar(64), `CONTACT_ADDRESSBOOK_NAME` varchar(64), `CONTACT_POSITION` varchar(64), `CONTACT_ADDRESSBOOK_ADDRESS` text, `CONTACT_ADDRESSBOOK_TEL` varchar(64), `CUR_AMOUNT` decimal(21,5), `CUR_DISCOUNT_AMOUNT` decimal(21,5), `CUR_NETAMOUNT_BEFORE_VAT` decimal(21,5), `CUR_VAT_AMOUNT` decimal(21,5), `CUR_NETAMOUNT_AFTER_VAT` decimal(21,5), `STORAGELOCATIONTOID` decimal(10,0), `STORAGELOCATIONTOCODE` varchar(50), `STORAGELOCATIONTONAME` varchar(64), `DELIVERYPLACEID` decimal(10,0), `DELIVERYPLACECODE` varchar(50), `DELIVERYPLACENAME` varchar(64), `import_status` varchar(50), `IMPORT_TIMESTAMP` timestamp, `DAYEND_STATUS` varchar(64), `REVENUE_NETAMOUNT_BEFORE_VAT` decimal(21,5), `REVENUE_VAT_AMOUNT` decimal(21,5), `REVENUE_NETAMOUNT_AFTER_VAT` decimal(21,5), `PURCHASE_AMOUNT` decimal(21,5), `PURCHASE_PRICE` decimal(21,5), `POS_AMOUNT` decimal(21,5), `POS_DISCOUNT_AMOUNT` decimal(21,5), `POS_NETAMOUNT_AFTER_VAT` decimal(21,5), `POS_VAT_AMOUNT` decimal(21,5), `POS_NETAMOUNT_BEFORE_VAT` decimal(21,5), `POS_EXTRA_DISCOUNT_AMOUNT` decimal(21,5), `VAT_BASE_AMOUNT_EXCLUDE` decimal(21,5), `VAT_BASE_AMOUNT_INCLUDE` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp, `ES_EXPORT_STATUS` varchar(2), `EC_EXPORT_STATUS` varchar(2), `CS_EXPORT_STATUS` varchar(2), `CC_EXPORT_STATUS` varchar(2), `PROMOTION_DISCOUNT_VALUE` varchar(64)

index: UNIQUE PRIMARY(id
) · posoutbounddelivery_flow_refdoctno_idx(FLOW_REFDOCNO
) · posoutbounddelivery_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · posoutbounddelivery_movementtypecode_idx(MOVEMENTTYPECODE
) · posoutbounddelivery_movementtypeid_idx(MOVEMENTTYPEID
) · posoutbounddelivery_outletcode_idx(OUTLETCODE
) · posoutbounddelivery_outletid_idx(OUTLETID
) · posoutbounddelivery_salepersoncode_idx(SALEPERSONCODE
) · posoutbounddelivery_salepersonid_idx(SALEPERSONID
) · posoutbounddelivery_status_idx(STATUS
) · posoutbounddelivery_status_stock_idx(STATUS_STOCK
) · posoutbounddelivery_storagelocationcode_idx(STORAGELOCATIONCODE
) · posoutbounddelivery_storagelocationid_idx(STORAGELOCATIONID
) · posoutbounddelivery_txdate_idx(TXDATE
) · posoutbounddelivery_txdatetime_idx(TXDATETIME
) · posoutbounddelivery_txtype_idx(TXTYPE
) · posoutbounddelivery_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · posoutbounddelivery_vat_businesspartnerid_idx(VAT_BUSINESSPARTNERID
) · UNIQUE posoutbounddeliveryposoutbounddelivery_UIL(TXNO
)

### MaterialItem — `posoutbounddeliveryposoutbounddeliverymaterialitem` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่ส่ง / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber5pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| promotion_discount | Double | decimal(21,5) | YES |  |  | ส่วนลดโปรโมชั่น / promotion_discount | eba_labelNumber2pR |  |  |
| promotion_extra_discount | Double | decimal(21,5) | YES |  |  | ส่วนลดโปรโมชั่นท้ายบิล / promotion_extra_discount | eba_labelNumber2pR |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามนโยบาย / policy_price | eba_labelNumber2pR |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามนโยบาย / policy_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| pos_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่ส่ง-pos / quantity | eba_labelNumber2pR |  |  |
| pos_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย-pos / price_per_unit | eba_labelNumber5pR |  |  |
| pos_discount_value | String | varchar(64) | NO |  |  | ส่วนลด-pos / discount_value | labelText |  |  |
| pos_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด-pos / discount_amount | eba_labelNumber2pR |  |  |
| actual_weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักชั่ง / actual_weight | eba_labelNumber5pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber5pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| cn_status | Integer | decimal(10,0) | NO | 1 |  | สถานะออกลดหนี้ / cn_status | eba_labelNumberR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| selling_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสำหรับคำนวณภาษี / selling_base_price | eba_labelNumber2pR |  |  |
| redemption_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / purchase_base_price | eba_labelNumber2pR |  |  |
| reference_base_price | String | varchar(64) | NO |  |  | เลขที่อ้างอิงราคาสำหรับคำนวณภาษี / reference_base_price | labelText |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| selling_association_price | Double | decimal(21,5) | YES | 0.00000 |  | ราคาขายสมาคม / selling_association_price | eba_labelNumber2pR |  |  |
| purchase_association_price | Double | decimal(21,5) | YES | 0.00000 |  | ราคารับซื้อสมาคม / purchase_association_price | eba_labelNumber2pR |  |  |
| line_item_refdetailorderno | Integer | decimal(10,0) | YES | 0 |  | ลำดับที่อ้างอิงสินค้าหลัก / line_item_refdetailorderno | eba_labelNumberR |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(50) | YES |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | YES |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(50) | YES |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | YES |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(50) | YES |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(50) | YES |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| stockstatusCode | String | varchar(50) | YES |  | MUL | สภาพสินค้า / stockstatus | labelText | Y |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(50) | YES |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(50) | YES |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | YES |  | MUL | คลังสินค้า / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| stocktypeCode | String | varchar(50) | YES |  | MUL | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| itemcategoryCode | String | varchar(50) | YES |  | MUL | itemcategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(50) | YES |  |  | กลุ่มสินค้า / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(50) | YES |  |  | รายการ Promotion / promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialconditionCode | String | varchar(50) | YES |  |  | รายการ special condition / specialcondition | labelText |  |  |
| specialconditionName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(50) | YES |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `IS_ASSET` varchar(64), `STATUS_ASSET` varchar(64), `APPROVE_GROUP` varchar(64), `CONSIGN_STATUS` varchar(64), `RECEIVE_UNIT` decimal(21,5), `BASE_COST_QUANTITY` decimal(21,5), `BASE_COST_PRICE` decimal(21,5), `ST_COST_PER_UNIT` decimal(21,5), `MA_COST_PER_UNIT` decimal(21,5), `FIFO_COST_PER_UNIT` decimal(21,5), `LIFO_COST_PER_UNIT` decimal(21,5), `COST_PER_UNIT` decimal(21,5), `COST_AMOUNT` decimal(21,5), `SETTLE_STATUS` decimal(10,0), `PREVIOUS_DISCOUNT_VALUE_PER_UNIT` decimal(21,5), `BASE_COST_UNITID` decimal(10,0), `BASE_COST_UNITCODE` varchar(50), `BASE_COST_UNITNAME` varchar(64), `IMPORT_STATUS` varchar(50), `IMPORT_TIMESTAMP` timestamp, `PURCHASE_BASE_PRICE` decimal(21,5), `POS_EXTRA_DISCOUNT_AMOUNT` decimal(21,5), `POS_AMOUNT` decimal(21,5), `POS_VAT_BASE` decimal(21,5), `POS_NETAMOUNT_AFTER_VAT` decimal(21,5), `POS_VAT_AMOUNT` decimal(21,5), `POS_NETAMOUNT_BEFORE_VAT` decimal(21,5), `POS_VAT_VALUE` varchar(64)

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · posoutbounddeliverymaterialitem_POSOUTBOUNDDELIVERYID_idx(POSOUTBOUNDDELIVERYID
) · posoutbounddeliverymaterialitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · posoutbounddeliverymaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · posoutbounddeliverymaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · posoutbounddeliverymaterialitem_itemcategorycode_idx(ITEMCATEGORYCODE
) · posoutbounddeliverymaterialitem_itemcategoryid_idx(ITEMCATEGORYID
) · posoutbounddeliverymaterialitem_materialcode_idx(MATERIALCODE
) · posoutbounddeliverymaterialitem_materialid_idx(MATERIALID
) · posoutbounddeliverymaterialitem_stockstatuscode_idx(STOCKSTATUSCODE
) · posoutbounddeliverymaterialitem_stockstatusid_idx(STOCKSTATUSID
) · posoutbounddeliverymaterialitem_stocktypecode_idx(STOCKTYPECODE
) · posoutbounddeliverymaterialitem_stocktypeid_idx(STOCKTYPEID
) · posoutbounddeliverymaterialitem_storagelocationcode_idx(STORAGELOCATIONCODE
) · posoutbounddeliverymaterialitem_storagelocationid_idx(STORAGELOCATIONID
)

### PromotionItem — `posoutbounddeliveryposoutbounddeliverypromotionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| promotion_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดรายการส่งเสริมการขาย / promotion_discount_amount | textNumber2p |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | รายการ Promotion / promotion | text |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### InvoiceItem — `posoutbounddeliveryposoutbounddeliveryinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### SerialNumberItem — `posoutbounddeliveryposoutbounddeliveryserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  | MUL | Serial Number / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | labelText |  |  |
| flow_refdoctype | String | varchar(30) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber5pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · posoutbounddeliveryserialnumberitem_POSOUTBOUNDDELIVERYID_idx(POSOUTBOUNDDELIVERYID
) · posoutbounddeliveryserialnumberitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · posoutbounddeliveryserialnumberitem_flow_refdocno_idx(FLOW_REFDOCNO
) · posoutbounddeliveryserialnumberitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · posoutbounddeliveryserialnumberitem_materialcode_idx(MATERIALCODE
) · posoutbounddeliveryserialnumberitem_materialid_idx(MATERIALID
) · posoutbounddeliveryserialnumberitem_serialnumber_idx(SERIALNUMBER
)

### PaymentItem — `posoutbounddeliveryposoutbounddeliverypaymentitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่รับเงิน / paymedium_date | labelDate | Y |  |
| serial_voucher | String | varchar(64) | NO |  |  | เลขที่บัตรกำนัล / serial_voucher | labelText |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| cash_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดรับ / cash_in | eba_labelNumber2pR |  |  |
| promotion | String | varchar(64) | NO |  |  | โปรโมชั่นบัตรเครดิต / promotion | labelText |  |  |
| creditcardtypecharge | Double | decimal(10,0) | NO |  |  | % ค่าธรรมเนียม / creditcardtypecharge | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| creditcardno | String | varchar(64) | NO |  |  | เลขที่บัตรเครดิต / creditcardno | labelText |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| voucherID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| voucherCode | String | varchar(64) | NO |  |  | ชนิดบัตรกำนัล / voucher_type | labelText |  |  |
| voucherName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentcardCode | String | varchar(64) | NO |  |  | ประเภทบัตรเครดิต / paymentcard | labelText |  |  |
| paymentcardName | String | varchar(64) | NO |  |  |  |  |  |  |
| issuebankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| issuebankCode | String | varchar(64) | NO |  |  | ธนาคารผู้ออกบัตร / issuebank | labelText |  |  |
| issuebankName | String | varchar(64) | NO |  |  |  |  |  |  |
| creditcardtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| creditcardtypeCode | String | varchar(64) | NO |  |  | ชนิดบัตรเครดิต / creditcardtype | labelText |  |  |
| creditcardtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| thirdparty_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| thirdparty_businesspartnerCode | String | varchar(64) | NO |  |  | บริษัทผู้รับชำระเงินแทน / thirdparty_businesspartner | labelText |  |  |
| thirdparty_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivableID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivableCode | String | varchar(64) | NO |  |  | ลูกหนี้การค้า / receivable | labelText |  |  |
| receivableName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `IMPORT_STATUS` varchar(1), `IMPORT_TIMESTAMP` timestamp

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### ReturnPaymentItem — `posoutbounddeliveryposoutbounddeliveryreturnpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | YES |  |  | วันที่เช็ค / วันที่รับเงิน / paymedium_date | labelDate | Y |  |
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
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### ExpenseItem — `posoutbounddeliveryposoutbounddeliveryexpenseitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ชำระโดย / paymentmethod | labelText | Y |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
)

### AttachItem — `posoutbounddeliveryposoutbounddeliveryattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSOUTBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSOUTBOUNDDELIVERY_UIL(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSOUTBOUNDDELIVERYID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Posoutbounddeliveryamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posoutbounddeliveryexpense_netamount_after_vat(){_setValue_From_Field('expense_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormRevenueItem')));}

/*calculate*/function Posoutbounddeliveryexpense_vat_amount(){_setValue_From_Field('expense_vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormRevenueItem')));}

/*calculate*/function Posoutbounddeliverypayment_medium_amount(){_setValue_From_Field('payment_medium_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormPaymentItem')));}

/*calculate*/function Posoutbounddeliveryvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posoutbounddeliverydiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posoutbounddeliverynetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Posoutbounddeliverynetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailorderno(){_setValue_From_Field('line_item_refdetailorderno', FURMULA);}

/*calculate*/function PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailordernoconstrain(){
try {
 if(CONSTRAIN){
  removeConstrainError('MaterialItem.line_item_refdetailorderno','CONSTRAIN');
 }else{
  addConstrainError('MaterialItem.line_item_refdetailorderno','CONSTRAIN');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*constrain*/function PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemquantityconstrain(){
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {Posoutbounddeliverynetamount_after_vat(); }catch(Exception){}try {PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailorderno(); }catch(Exception){}try {Posoutbounddeliverydiscount_amount(); }catch(Exception){}try {Posoutbounddeliveryvat_amount(); }catch(Exception){}try {Posoutbounddeliverynetamount_before_vat(); }catch(Exception){}try {PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat(); }catch(Exception){}try {Posoutbounddeliveryexpense_netamount_after_vat(); }catch(Exception){}try {Posoutbounddeliveryexpense_vat_amount(); }catch(Exception){}try {Posoutbounddeliveryamount(); }catch(Exception){}try {Posoutbounddeliverypayment_medium_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();Posoutbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();Posoutbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Posoutbounddeliveryvat_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Posoutbounddeliveryamount();}if(field == 'DeleteItemFormRevenueItem.netamount_after_vat'){Posoutbounddeliveryexpense_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();Posoutbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Posoutbounddeliverydiscount_amount();}if(field == 'DeleteItemFormRevenueItem.vat_amount'){Posoutbounddeliveryexpense_vat_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();Posoutbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormPaymentItem.amount'){Posoutbounddeliverypayment_medium_amount();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Posoutbounddeliverynetamount_before_vat();} 
 
 try { flushAllField('DeleteItemFormRevenueItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormRevenueItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.line_item_refdetailorderno') {
  PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailordernoconstrain();
}if(field == 'DeleteItemFormMaterialItem.quantity') {
  PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailordernoconstrain();/*validate*/PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailorderno(); }catch(Exception){}try {PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.line_item_refdetailorderno') {
  PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailordernoconstrain();
}if(field == 'updateMaster.quantity') {
  PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemline_item_refdetailordernoconstrain();/*validate*/PosoutbounddeliveryMaterialItemPosoutbounddeliveryMaterialItemquantityconstrain();/*validate*/}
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
business-documents type=Posoutbounddelivery
  standard
    states
    task-list
  business-document name=Posoutbounddelivery type=Posoutbounddelivery version=1
    states
    validation enable=true end-date=unbound start-date=06/07/2017 suspend=false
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
  business-document name=POSOB type=POSOB version=1
    validation enable=true end-date=unbound start-date=06/07/2017 suspend=false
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
      attribute-member data-type=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryModel
        attributes class-name=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryPromotionItemModel name=PromotionItem
        attributes class-name=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliverySerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryReturnPaymentItemModel name=ReturnPaymentItem
        attributes class-name=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryAttachItemModel name=AttachItem
  business-document name=POSOB5 type=POSOB5 version=1
    states
    validation enable=true end-date=unbound start-date=06/07/2017 suspend=false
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
  business-document name=POSOBIVS type=POSOBIVS version=1
    states
    validation enable=true end-date=unbound start-date=06/07/2017 suspend=false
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
  business-document name=POSOBIV type=POSOBIV version=1
    states
    validation enable=true end-date=unbound start-date=06/07/2017 suspend=false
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
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CopyPOSOB_To_OutletVat`, `GEN_FI_UPDATE_POSOB_from_POSDayend`, `GEN_FI_UPDATE_POSOB_from_POSDayend_undo`, `GEN_POS_003_UPDATE_POSOB_STATUS`, `GEN_POS_003_UPDATE_POSOB_STATUS_UNDO`, `GEN_POS_004_1_updateVatBusinesspartner_POSOB`, `GEN_POS_005_updateTaxInvoiceTxNo_POSOB`, `GEN_POS_006_P_UPDATE_POSOB5_ITEMSTATUS`, `UpdatePOSOB_internal_depstatus_vat`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

