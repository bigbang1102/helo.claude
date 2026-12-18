# Posinbounddelivery — POS IB / posib

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PosinbounddeliveryFacade |
| โมดูล | POS |
| ตารางหลัก | `posinbounddeliveryposinbounddelivery` (UAT ~5 แถว) |
| รุ่นย่อย (businessdocumentextend) | POSIB,POSIB5,POSIBIV,Posinbounddelivery |
| ใช้ใน BP | GEN_POS_006_POSIB, GEN_POS_007_POSIB5 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `posinbounddeliveryposinbounddelivery` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  | opt: status |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(64) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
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
| businessplace_for_txno | String | varchar(64) | NO |  |  | ลำดับที่สาขาจดทะเบียน / businessplace_for_txno | labelTextL |  |  |
| start_deposit_date | Date | date | NO |  |  | วันที่เริ่มต้น | textDate |  |  |
| end_deposit_date | Date | date | NO |  |  | วันที่สิ้นสุด | textDate |  |  |
| taxid_expire_date | Date | date | NO |  |  | วันที่หมดอายุบัตร / taxid_expire_date | textDate |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทลูกค้า / businesspartner_type | text |  |  |
| businesspartner_signature | String | text | YES |  |  | ลายเซ็นต์ลูกค้า / businesspartner_signature | text |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | labelTextL |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| vat_businesspartner_card_expiredate | Date | date | NO |  |  | วันที่หมดอายุบัตร / vat_businesspartner_card_expiredate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / extra_discount_value | textNumber2p |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| payment_medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / payment_medium_amount | textNumber2p |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | textNumber2p |  |  |
| purchase_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเงินสด(ระบุ) / purchase_discount_value | text |  |  |
| purchase_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเงินสด / purchase_discount_amount | textNumber2p |  |  |
| revenue_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษี / revenue_netamount_before_vat | textNumber2p |  |  |
| revenue_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / revenue_vat_amount | textNumber2p |  |  |
| revenue_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษี / revenue_netamount_after_vat | textNumber2p |  |  |
| txdatetime | Timestamp | timestamp | YES |  |  | วันที่เวลาเอกสาร / txdatetime | textDateTimeHMS |  |  |
| company_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองแท่งขายออก 96.5 / company_sellprice | textNumber2p |  |  |
| company_buyprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทองรูปพรรณรับซื้อคืน 96.5 / company_buyprice | textNumber2p |  |  |
| sold_whom | String | varchar(64) | NO |  |  | จำหน่ายแก่ใคร / sold_whom | text |  |  |
| sold_price | String | varchar(64) | NO |  |  | ราคาขาย / sold_price | text |  |  |
| sold_date | String | varchar(64) | NO |  |  | วัน เดือน ปี ที่ขาย / sold_date | text |  |  |
| sold_remark | String | varchar(64) | NO |  |  | หมายเหตุ / sold_remark | text |  |  |
| interrest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย / interrest_rate | textNumber2p |  |  |
| is_advance_interest | Boolean | char(1) | NO | N |  | หักดอกเบี้ยล่วงหน้า / is_advance_interest | boolean |  |  |
| interest | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบี้ย / interest | textNumber2p |  |  |
| interest_payamount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระดอกเบี้ย / interest_payamount | textNumber2p |  |  |
| interest_outstanding_payamount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างชำระดอกเบี้ย / interest_outstanding_payamount | textNumber2p |  |  |
| interest_calculate | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบียคำนวณ / interest_calculate | textNumber2p |  |  |
| interest_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดดอกเบี้ย / interest_discount | textNumber2p |  |  |
| c_month | Integer | decimal(10,0) | NO | 0 |  | จำนวนเดือน / c_month | textNumber |  |  |
| c_date | Integer | decimal(10,0) | NO | 0 |  | จำนวนวัน / c_date | textNumber |  |  |
| cal_fraction | String | varchar(64) | NO |  |  | เศษของวันคิดเป็น / cal_fraction | select |  | opt: cal_fraction |
| installment_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดค่างวด / installment_discount | textNumber2p |  |  |
| installment_overdue | Double | decimal(21,5) | NO | 0.00000 |  | ค่างวดเกินกำหนด / installment_overdue | textNumber2p |  |  |
| interest_discount_close | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดปิดสัญญาก่อนกำหนด / interest_discount_close | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| pos_variablegroupsave | String | varchar(64) | YES |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(64) | YES |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| init_type | String | varchar(250) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| araptype | String | varchar(64) | NO |  |  | ประเภทการตั้งหนี้ / paymenttype | select |  | opt: araptype |
| extra_field | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม / extra_field | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  | MUL | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  | MUL | ชื่อคู่ค้า (ใบกำกับภาษี) / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  | MUL | คลังสินค้า / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | สถานที่รับสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoiceinfoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoiceinfoCode | String | varchar(64) | NO |  |  | ลูกค้าpos / taxinvoiceinfo | text |  |  |
| taxinvoiceinfoName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงานขอซื้อ / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| outletCode | String | varchar(64) | NO |  | MUL | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| posidID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| posidCode | String | varchar(64) | NO |  |  | หมายเลขเครื่องPOS / posid | text |  |  |
| posidName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DAYEND_STATUS` varchar(64), `MARKETTING_TYPE` decimal(10,0), `PROMOTION_DISCOUNT_AMOUNT` decimal(21,5), `GAIN_POINT` decimal(10,0), `EXPIRE_DATE` date, `CAMPAIGNID` decimal(10,0), `CAMPAIGNCODE` varchar(64), `CAMPAIGNNAME` varchar(64), `MEMBERID` decimal(10,0), `MEMBERCODE` varchar(64), `MEMBERNAME` varchar(64), `THIRDPARTYID` decimal(10,0), `THIRDPARTYCODE` varchar(64), `THIRDPARTYNAME` varchar(64), `REBATEID` decimal(10,0), `REBATECODE` varchar(64), `REBATENAME` varchar(64), `PROMOTIONID` decimal(10,0), `PROMOTIONCODE` varchar(64), `PROMOTIONNAME` varchar(64), `import_status` char(1), `IMPORT_TIMESTAMP` timestamp, `MODIFIEDTIMESTAMP` timestamp, `DEPSTATUS` varchar(50), `VAT_BASE_AMOUNT_EXCLUDE` decimal(21,5), `VAT_BASE_AMOUNT_INCLUDE` decimal(21,5)

index: UNIQUE PRIMARY(id
) · posinbounddelivery_flow_refdoctno_idx(FLOW_REFDOCNO
) · posinbounddelivery_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · posinbounddelivery_movementtypecode_idx(MOVEMENTTYPECODE
) · posinbounddelivery_movementtypeid_idx(MOVEMENTTYPEID
) · posinbounddelivery_outletcode_idx(OUTLETCODE
) · posinbounddelivery_outletid_idx(OUTLETID
) · posinbounddelivery_salepersoncode_idx(SALEPERSONCODE
) · posinbounddelivery_salepersonid_idx(SALEPERSONID
) · posinbounddelivery_status_idx(STATUS
) · posinbounddelivery_storagelocationcode_idx(STORAGELOCATIONCODE
) · posinbounddelivery_storagelocationid_idx(STORAGELOCATIONID
) · posinbounddelivery_txdate_idx(TXDATE
) · posinbounddelivery_txtype_idx(TXTYPE
) · posinbounddelivery_vat_businesspartnercode_idx(VAT_BUSINESSPARTNERCODE
) · posinbounddelivery_vat_businesspartnerid_idx(VAT_BUSINESSPARTNERID
) · UNIQUE posinbounddeliveryposinbounddelivery_UIL(TXNO
)

### MaterialItem — `posinbounddeliveryposinbounddeliverymaterialitem` (UAT ~2 แถว)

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
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| pos_extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม-pos / pos_extra_discount_amount | eba_labelNumber2pR |  |  |
| promotion_discount | Double | decimal(21,5) | YES |  |  | ส่วนลดโปรโมชั่น / promotion_discount | eba_labelNumber2pR |  |  |
| promotion_extra_discount | Double | decimal(21,5) | YES |  |  | ส่วนลดโปรโมชั่นท้ายบิล / promotion_extra_discount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามนโยบาย / policy_price | eba_labelNumber2pR |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามนโยบาย / policy_discount | eba_labelNumber2pR |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| selling_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสำหรับคำนวณภาษี / selling_base_price | eba_labelNumber2pR |  |  |
| redemption_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / purchase_base_price | eba_labelNumber2pR |  |  |
| reference_base_price | String | varchar(64) | NO |  |  | เลขที่อ้างอิงราคาสำหรับคำนวณภาษี / reference_base_price | labelText |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| purchase_base_price | Double | decimal(21,5) unsigned | NO | 0.00000 |  | ราคารับซื้อบริษัท / purchase_base_price | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber5pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(20) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| status_asset | String | varchar(80) | NO |  |  | สถานะการทำทรัพย์สิน / status_asset | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| stockstatusCode | String | varchar(64) | NO |  | MUL | สภาพสินค้า / stockstatus | labelText | Y |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  | MUL | คลังสินค้า / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  | MUL | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 | MUL | ItemCategory / itemcategory | eba_labelNumberR | Y |  |
| itemcategoryCode | String | varchar(64) | NO |  | MUL | itemcategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `RECEIVE_UNIT` decimal(21,5), `PARENT_REFDOCNO` varchar(64), `PARENT_REFDOCTYPE` varchar(64), `PARENT_REFDETAILORDERNO` decimal(10,0), `REQUEST_PERSONID` decimal(10,0), `REQUEST_PERSONCODE` varchar(64), `REQUEST_PERSONNAME` varchar(64), `ADJUST_VAT` decimal(26,10), `ADJUST_BEFORE_VAT` decimal(26,10), `ADJUST_AFTER_VAT` decimal(26,10), `MODIFIEDTIMESTAMP` timestamp

index: POSINBOUNDDELIVERY_ID_IDX(POSINBOUNDDELIVERYID
) · UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · posinbounddeliverymaterialitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · posinbounddeliverymaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · posinbounddeliverymaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · posinbounddeliverymaterialitem_itemcategorycode_idx(ITEMCATEGORYCODE
) · posinbounddeliverymaterialitem_itemcategoryid_idx(ITEMCATEGORYID
) · posinbounddeliverymaterialitem_materialcode_idx(MATERIALCODE
) · posinbounddeliverymaterialitem_materialid_idx(MATERIALID
) · posinbounddeliverymaterialitem_stockstatuscode_idx(STOCKSTATUSCODE
) · posinbounddeliverymaterialitem_stockstatusid_idx(STOCKSTATUSID
) · posinbounddeliverymaterialitem_stocktypecode_idx(STOCKTYPECODE
) · posinbounddeliverymaterialitem_stocktypeid_idx(STOCKTYPEID
) · posinbounddeliverymaterialitem_storagelocationcode_idx(STORAGELOCATIONCODE
) · posinbounddeliverymaterialitem_storagelocationid_idx(STORAGELOCATIONID
)

### InvoiceItem — `posinbounddeliveryposinbounddeliveryinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | text | Y |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

### SerialNumberItem — `posinbounddeliveryposinbounddeliveryserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  | MUL | Serial Number / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(50) | NO |  |  | สถานะSerialNumber / status_SerialNumber | labelText |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(50) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · posinbounddeliveryserialnumberitem_POSOUTBOUNDDELIVERYID_idx(POSINBOUNDDELIVERYID
) · posinbounddeliveryserialnumberitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · posinbounddeliveryserialnumberitem_flow_refdocno_idx(FLOW_REFDOCNO
) · posinbounddeliveryserialnumberitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · posinbounddeliveryserialnumberitem_materialcode_idx(MATERIALCODE
) · posinbounddeliveryserialnumberitem_materialid_idx(MATERIALID
) · posinbounddeliveryserialnumberitem_serialnumber_idx(SERIALNUMBER
)

### ConsignmentItem — `posinbounddeliveryposinbounddeliveryconsignmentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| peroid | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / peroid | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| installment_overdue | Double | decimal(21,5) | NO | 0.00000 |  | ค่างวดเกินกำหนด / installment_overdue | textNumber2p |  |  |
| payamount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / payamount | eba_labelNumber2pR |  |  |
| installment_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดค่างวด / installment_discount | textNumber2p |  |  |
| interest_discount_close | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดปิดสัญญาก่อนกำหนด / interest_discount_close | textNumber2p |  |  |
| outstanding_payamount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างชำระ / outstanding_payamount | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| peroiddate | Date | date | NO |  |  | วันทีงวด / peroiddate | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: POSINBOUNDDELIVERYID_IDX(POSINBOUNDDELIVERYID
) · UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

### ConsignmenthistoryItem — `posinbounddeliveryposinbounddeliveryconsignmenthistoryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| payamount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / payamount | eba_labelNumber2pR |  |  |
| paydate | Date | date | NO |  |  | วันที่ชำระ / paydate | labelDate |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | เลขอ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| paymenttype | String | varchar(50) | NO |  |  | ประเภทการชำระ / paymenttype | select |  | opt: paymenttype |
| start_penalty | Date | date | NO |  |  | วันที่เริ่มเบี้ยปรับ / start_penalty | labelDate |  |  |
| installment_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดค่างวด / installment_discount | textNumber2p |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

### AdjustprincipalItm — `posinbounddeliveryposinbounddeliveryadjustprincipalitm` (UAT ~361 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| increase_amount | String | varchar(64) | NO |  |  | มูลค่าเพิ่มต้น / increase_amount | labelText |  |  |
| decrease_amount | String | varchar(64) | NO |  |  | มูลค่าลดต้น / decrease_amount | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

### ReceiveItem — `posinbounddeliveryposinbounddeliveryreceiveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cheque_lotno | String | varchar(80) | NO |  |  | เล่มที่เช็ค / cheque_lotno | labelText |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | YES |  |  | วันที่เช็ค / วันที่รับเงิน / paymedium_date | labelDate | Y |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| cash_in | Double | decimal(21,5) | NO | 0.00000 |  | เงินสดรับ / cash_in | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| paymentcardID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentcardCode | String | varchar(64) | NO |  |  | ประเภทบัตรเครดิต | labelText |  |  |
| paymentcardName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

### PaymentItem — `posinbounddeliveryposinbounddeliverypaymentitem` (UAT ~1 แถว)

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
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  | ItemCategory / itemcategory | eba_labelNumberR |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | สั่งจ่ายในนาม / payee | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ชำระโดย / paymentmethod | labelText | Y |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| paymedium_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymedium_booknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค / paymedium_bookno | labelText |  |  |
| paymedium_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivableID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivableCode | String | varchar(64) | NO |  |  | ลูกหนี้การค้า / receivable | labelText |  |  |
| receivableName | String | varchar(64) | NO |  |  |  |  |  |  |
| issuebankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| issuebankCode | String | varchar(64) | NO |  |  | ธนาคารผู้ออกบัตร / issuebank | labelText |  |  |
| issuebankName | String | varchar(64) | NO |  |  |  |  |  |  |
| thirdparty_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| thirdparty_businesspartnerCode | String | varchar(64) | NO |  |  | บริษัทผู้รับชำระเงินแทน / thirdparty_businesspartner | labelText |  |  |
| thirdparty_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

### RevenueItem — `posinbounddeliveryposinbounddeliveryrevenueitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / receivemethod | labelText | Y |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  | ItemCategory / itemcategory | eba_labelNumberR |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

### AttachItem — `posinbounddeliveryposinbounddeliveryattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| refdetailorderno | String | varchar(64) | YES |  |  | เลขอ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POSINBOUNDDELIVERYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE POSINBOUNDDELIVERY_UIL(POSINBOUNDDELIVERYID
,DETAILORDERNO
) · UNIQUE PRIMARY(POSINBOUNDDELIVERYID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Posinbounddeliveryamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posinbounddeliveryrevenue_netamount_before_vat(){_setValue_From_Field('revenue_netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormRevenueItem')));}

/*calculate*/function Posinbounddeliverypayment_medium_amount(){_setValue_From_Field('payment_medium_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormPaymentItem')));}

/*calculate*/function Posinbounddeliveryvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posinbounddeliverydiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Posinbounddeliverynetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Posinbounddeliveryrevenue_vat_amount(){_setValue_From_Field('revenue_vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormRevenueItem')));}

/*calculate*/function Posinbounddeliveryrevenue_netamount_after_vat(){_setValue_From_Field('revenue_netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormRevenueItem')));}

/*calculate*/function Posinbounddeliverynetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemquantityconstrain(){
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {Posinbounddeliverynetamount_after_vat(); }catch(Exception){}try {Posinbounddeliverynetamount_before_vat(); }catch(Exception){}try {Posinbounddeliverydiscount_amount(); }catch(Exception){}try {PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat(); }catch(Exception){}try {Posinbounddeliveryamount(); }catch(Exception){}try {Posinbounddeliverypayment_medium_amount(); }catch(Exception){}try {Posinbounddeliveryrevenue_netamount_after_vat(); }catch(Exception){}try {Posinbounddeliveryrevenue_vat_amount(); }catch(Exception){}try {Posinbounddeliveryrevenue_netamount_before_vat(); }catch(Exception){}try {Posinbounddeliveryvat_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();Posinbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();Posinbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Posinbounddeliveryvat_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Posinbounddeliveryamount();}if(field == 'DeleteItemFormRevenueItem.netamount_after_vat'){Posinbounddeliveryrevenue_netamount_after_vat();}if(field == 'DeleteItemFormRevenueItem.netamount_before_vat'){Posinbounddeliveryrevenue_netamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();Posinbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Posinbounddeliverydiscount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();Posinbounddeliverynetamount_after_vat();}if(field == 'DeleteItemFormRevenueItem.vat_amount'){Posinbounddeliveryrevenue_vat_amount();}if(field == 'DeleteItemFormPaymentItem.amount'){Posinbounddeliverypayment_medium_amount();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Posinbounddeliverynetamount_before_vat();} 
 
 try { flushAllField('DeleteItemFormRevenueItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormRevenueItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.quantity') {
  PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PosinbounddeliveryMaterialItemPosinbounddeliveryMaterialItemquantityconstrain();/*validate*/}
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
business-documents type=Posinbounddelivery
  standard
    states
    task-list
  business-document name=Posinbounddelivery type=Posinbounddelivery version=1
    states
    validation enable=true end-date=unbound start-date=14/02/2019 suspend=false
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
  business-document name=POSIB type=POSIB version=1
    states
    validation enable=true end-date=unbound start-date=14/02/2019 suspend=false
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
  business-document name=POSIB5 type=POSIB5 version=1
    states
    validation enable=true end-date=unbound start-date=14/02/2019 suspend=false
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
  business-document name=POSIBIV type=POSIBIV version=1
    states
    validation enable=true end-date=unbound start-date=14/02/2019 suspend=false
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

`Undo_POSIB_importstatus`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

