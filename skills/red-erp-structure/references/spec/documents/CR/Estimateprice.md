# Estimateprice — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | EstimatepriceFacade |
| โมดูล | CR |
| ตารางหลัก | `estimatepriceestimateprice` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | ESP,Estimateprice |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `estimatepriceestimateprice` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| customertype | String | varchar(64) | NO |  |  | บุคคลธรรมดา/นิติบุคคล / customertype | radio |  | opt: customertype |
| contact_date | Date | date | NO |  |  | วันที่ติดต่อครั้งแรก / contact_date | textDate |  |  |
| id_card | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน / id_card | text |  |  |
| customertel | String | varchar(64) | NO |  |  | เบอร์โทร / customertel | text |  |  |
| workplace_name | String | varchar(64) | NO |  |  | ชื่อสถานที่ทำงาน / workplace_name | text |  |  |
| workplace_position | String | varchar(64) | NO |  |  | ตำแหน่ง / workplace_position | text |  |  |
| workplace_address | String | text | NO |  |  | ที่อยู่ที่ทำงาน / workplace_address | textarea |  |  |
| workplace_tel | String | varchar(64) | NO |  |  | เบอร์โทรที่ทำงาน / workplace_tel | labelTextL |  |  |
| prospect_phone1 | String | varchar(64) | NO |  |  | เบอร์มือถือ #1 / prospect_phone1 | text |  |  |
| prospect_phone2 | String | varchar(64) | NO |  |  | เบอร์มือถือ #2 / prospect_phone2 | text |  |  |
| prospect_tel1 | String | varchar(64) | NO |  |  | เบอร์โทร #1 / prospect_tel1 | text |  |  |
| prospect_tel2 | String | varchar(64) | NO |  |  | เบอร์โทร #2 / prospect_tel2 | text |  |  |
| prospect_fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / prospect_fax | text |  |  |
| prospect_email | String | varchar(64) | NO |  |  | Email / prospect_email | text |  |  |
| prospect_line | String | varchar(64) | NO |  |  | ID Line / prospect_line | text |  |  |
| prospect_facebook | String | varchar(64) | NO |  |  | Facebook / prospect_facebook | text |  |  |
| prospect_twitter | String | varchar(64) | NO |  |  | Twitter / prospect_twitter | text |  |  |
| prospect_instragram | String | varchar(64) | NO |  |  | Instragram / prospect_instragram | text |  |  |
| current_address | String | text | NO |  |  | ที่อยู่ปัจจุบัน / current_address | labelTextL |  |  |
| current_postid | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / current_postid | text |  |  |
| senddoc_address | String | text | NO |  |  | ที่อยู่ส่งเอกสาร / senddoc_address | textarea |  |  |
| senddoc_postid | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / senddoc_postid | text |  |  |
| credit_limit | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินเครดิต / credit_limit | textNumber2p |  |  |
| customer_type | String | varchar(64) | NO |  |  | ประเภทลูกค้า / customer_type | select |  | opt: customer_type |
| discounttype | String | varchar(64) | NO |  |  | ประเภทส่วนลด / discounttype | select |  | opt: discounttype |
| vat_businesspartner_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อลูกค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | (ไม่มีคอลัมน์) |  |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | (ไม่มีคอลัมน์) |  |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | (ไม่มีคอลัมน์) |  |  |  | ที่อยู่ลูกค้า / vat_businesspartner_address | textarea | Y |  |
| vat_businesspartner_tel | String | (ไม่มีคอลัมน์) |  |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| tax | String | varchar(64) | NO |  |  | ภาษี / tax | text |  |  |
| branch_tax | String | varchar(64) | NO |  |  | สาขา(ตาม ภ.พ.20) / branch_tax | text |  |  |
| cu_customertype | String | varchar(64) | NO |  |  | บุคคลธรรมดา/นิติบุคคล / cu_customertype | radio |  | opt: cu_customertype |
| cu_contact_date | Date | date | NO |  |  | วันที่ติดต่อครั้งแรก / cu_contact_date | textDate |  |  |
| cu_id_card | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน / cu_id_card | text |  |  |
| cu_customertel | String | varchar(64) | NO |  |  | เบอร์โทร / cu_customertel | text |  |  |
| cu_remark | String | varchar(64) | NO |  |  | หมายเหตุ / cu_remark | text |  |  |
| cu_workplace_name | String | varchar(64) | NO |  |  | ชื่อสถานที่ทำงาน / cu_workplace_name | text |  |  |
| cu_workplace_position | String | varchar(64) | NO |  |  | ตำแหน่ง / cu_workplace_position | text |  |  |
| cu_workplace_address | String | text | NO |  |  | ที่อยู่ที่ทำงาน / cu_workplace_address | textarea |  |  |
| cu_workplace_tel | String | varchar(64) | NO |  |  | เบอร์โทรที่ทำงาน / cu_workplace_tel | text |  |  |
| cu_prospect_phone1 | String | varchar(64) | NO |  |  | เบอร์มือถือ #1 / cu_prospect_phone1 | text |  |  |
| cu_prospect_phone2 | String | varchar(64) | NO |  |  | เบอร์มือถือ #2 / cu_prospect_phone2 | text |  |  |
| cu_prospect_tel1 | String | varchar(64) | NO |  |  | เบอร์โทร #1 / cu_prospect_tel1 | text |  |  |
| cu_prospect_tel2 | String | varchar(64) | NO |  |  | เบอร์โทร #2 / cu_prospect_tel2 | text |  |  |
| cu_prospect_fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / cu_prospect_fax | text |  |  |
| cu_prospect_email | String | varchar(64) | NO |  |  | Email / cu_prospect_email | text |  |  |
| cu_prospect_line | String | varchar(64) | NO |  |  | ID Line / cu_prospect_line | text |  |  |
| cu_prospect_facebook | String | varchar(64) | NO |  |  | Facebook / cu_prospect_facebook | text |  |  |
| cu_prospect_twitter | String | varchar(64) | NO |  |  | Twitter / cu_prospect_twitter | text |  |  |
| cu_prospect_instragram | String | varchar(64) | NO |  |  | Instragram / cu_prospect_instragram | text |  |  |
| cu_current_address | String | text | NO |  |  | ที่อยู่ปัจจุบัน / cu_current_address | textarea |  |  |
| cu_current_postid | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cu_current_postid | text |  |  |
| cu_senddoc_address | String | text | NO |  |  | ที่อยู่ส่งเอกสาร / cu_senddoc_address | textarea |  |  |
| cu_senddoc_postid | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cu_senddoc_postid | text |  |  |
| cu_credit_limit | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินเครดิต / cu_credit_limit | textNumber2p |  |  |
| cu_customer_type | String | varchar(64) | NO |  |  | ประเภทลูกค้า / cu_customer_type | select |  | opt: cu_customer_type |
| cu_discounttype | String | varchar(64) | NO |  |  | ประเภทส่วนลด / cu_discounttype | select |  | opt: cu_discounttype |
| cu_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / cu_taxid | text |  |  |
| cu_tax | String | varchar(64) | NO |  |  | ภาษี / cu_tax | text |  |  |
| cu_branch | String | varchar(64) | NO |  |  | สาขา(ตาม ภ.พ.20) / cu_branch | text |  |  |
| senddoc_cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| senddoc_cityCode | String | varchar(64) | NO |  |  | จังหวัด / senddoc_city | text |  |  |
| senddoc_cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| current_countryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| current_countryCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / current_country | text |  |  |
| current_countryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| senddoc_countryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| senddoc_countryCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / senddoc_country | text |  |  |
| senddoc_countryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cu_current_countryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cu_current_countryCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / cu_current_country | text |  |  |
| cu_current_countryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cu_senddoc_countryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cu_senddoc_countryCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / cu_senddoc_country | text |  |  |
| cu_senddoc_countryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| current_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| current_districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ / current_district | text |  |  |
| current_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| senddoc_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| senddoc_districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ / senddoc_district | text |  |  |
| senddoc_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| cu_current_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cu_current_districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ / cu_current_district | text |  |  |
| cu_current_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| cu_senddoc_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cu_senddoc_districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ / cu_senddoc_district | text |  |  |
| cu_senddoc_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| prospectCode | String | varchar(64) | NO |  |  | เจ้าของรถ / code | text | Y |  |
| prospectName | String | varchar(64) | NO |  |  |  |  | Y |  |
| cu_prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cu_prospectCode | String | varchar(64) | NO |  |  | ผู้ใช้รถ / code | text |  |  |
| cu_prospectName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| current_cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| current_cityCode | String | varchar(64) | NO |  |  | จังหวัด / current_city | text |  |  |
| current_cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| cu_current_cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cu_current_cityCode | String | varchar(64) | NO |  |  | จังหวัด / cu_current_city | text |  |  |
| cu_current_cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| cu_senddoc_cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cu_senddoc_cityCode | String | varchar(64) | NO |  |  | จังหวัด / cu_senddoc_city | text |  |  |
| cu_senddoc_cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `CURRENT_COUNTRY` varchar(64), `SENDDOC_COUNTRY` varchar(64), `TAXID` varchar(64), `CU_CURRENT_COUNTRY` varchar(64), `CU_SENDDOC_COUNTRY` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE estimatepriceestimateprice_UIL(TXNO
)

### MaterialItem — `estimatepriceestimatepricematerialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vehicle_register | String | varchar(64) | NO |  |  | ทะเบียนรถ / vehicle_register | labelText |  |  |
| vehicle_county | String | varchar(64) | NO |  |  | จังหวัด / vehicle_county | labelText |  |  |
| serialnumber | String | varchar(64) | YES |  |  | เลขตัวถัง / serialnumber | labelText | Y |  |
| enginenumber | String | varchar(64) | NO |  |  | หมายเลขเครื่องยนต์ / enginenumber | labelText |  |  |
| series | String | varchar(64) | NO |  |  | ชื่อรุ่น / series | labelText |  |  |
| model | String | varchar(64) | NO |  |  | แบบรถ / model | labelText |  |  |
| color | String | varchar(64) | NO |  |  | สี / color | labelText |  |  |
| special_color | String | varchar(64) | NO |  |  | สีพิเศษ / special_color | select |  | opt: special_color |
| usecar | String | varchar(64) | NO |  |  | รถใช้แล้ว / usecar | labelText |  |  |
| departure_date | Date | date | NO |  |  | วันที่ออกรถ / departure_date | labelDate |  |  |
| non_oem | String | varchar(64) | NO |  |  | Non-OEM / non_oem | labelText |  |  |
| supplier_name | String | varchar(64) | NO |  |  | Supplier Name / supplier_name | labelText |  |  |
| sellerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sellerCode | String | varchar(64) | NO |  |  | รหัสผู้ขาย / seller | labelText |  |  |
| sellerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ESTIMATEPRICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ESTIMATEPRICE_UIL(ESTIMATEPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(ESTIMATEPRICEID
,DETAILORDERNO
)

### RepairItem — `estimatepriceestimatepricerepairitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| current_milelage | String | varchar(64) | NO |  |  | ไมล์เลจเข้าครั้งล่าสุด / current_milelage | labelText |  |  |
| mile | Double | decimal(21,5) | YES | 0.00000 |  | เลขไมล์ / mile | eba_labelNumber2pR | Y |  |
| mile_remark | String | varchar(64) | NO |  |  | เหตุผลการบันทึกเลขไมล์ / mile_remark | select |  | opt: mile_remark |
| discount_type | String | varchar(64) | NO |  |  | ประเภทการให้ส่วนลด / discount_type | select |  | opt: discount_type |
| limit_credit_balance | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินเครดิตคงเหลือ / limit_credit_balance | eba_labelNumber2pR |  |  |
| claim_type | String | varchar(64) | NO |  |  | ประเภทการเคลม / claim_type | select |  | opt: claim_type |
| insurance_number | String | varchar(64) | NO |  |  | หมายเลขกรรมธรรม์ / insurance_number | labelText |  |  |
| insurance_exp | Date | date | NO |  |  | วันหมดอายุ / insurance_exp | labelDate |  |  |
| notified_number | String | varchar(64) | YES |  |  | เลขที่รับแจ้ง / notified_number | labelText | Y |  |
| casualty_number | String | varchar(64) | NO |  |  | เลขที่อุบัติเหตุ / casualty_number | labelText |  |  |
| excess_value | String | varchar(64) | NO |  |  | ค่า Excess / excess_value | labelText |  |  |
| insurance_offer_date | Date | date | NO |  |  | วันที่เสนอประกัน / insurance_offer_date | labelDate |  |  |
| insurance_expective_approval_date | Date | date | NO |  |  | วันที่คาดว่าจะอนุมัติ / insurance_expective_approval_date | labelDate |  |  |
| repair_send | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันส่งซ่อม / repair_send | eba_textDateTimeHMS |  |  |
| repair_startdate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันเริ่มซ่อม / repair_startdate | eba_textDateTimeHMS |  |  |
| repair_deliver | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันส่งมอบรถ / repair_deliver | eba_textDateTimeHMS |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| recomment_last_time | String | text | NO |  |  | ข้อแนะนำจากการซ่อมครั้งที่แล้ว / recomment_last_time | textarea |  |  |
| worktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| worktypeCode | String | varchar(64) | NO |  |  | ประเภทงาน / worktype | labelText | Y |  |
| worktypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ประเภทการชำระเงิน / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงานรับรถ / employee | labelText | Y |  |
| employeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| insuranceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| insuranceCode | String | varchar(64) | NO |  |  | ชื่อบริษัทประกันฯ / insurance | labelText |  |  |
| insuranceName | String | varchar(64) | NO |  |  |  |  |  |  |
| communicationtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| communicationtypeCode | String | varchar(64) | NO |  |  | วิธีติดต่อลูกค้า / communicationtype | labelText |  |  |
| communicationtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ESTIMATEPRICEID` decimal(10,0)

index: UNIQUE ESTIMATEPRICE_UIL(ESTIMATEPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(ESTIMATEPRICEID
,DETAILORDERNO
)

### SchedulerepairItem — `estimatepriceestimatepriceschedulerepairitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| hr_car_body | Double | decimal(21,5) | NO | 0.00000 |  | ช.ม.ตัวถัง/GS / hr_car_body | eba_labelNumber2pR |  |  |
| hr_car_color | Double | decimal(21,5) | NO | 0.00000 |  | ช.ม.งานสี / hr_car_color | eba_labelNumber2pR |  |  |
| wage | Double | decimal(21,5) | NO | 0.00000 |  | ค่าแรง / wage | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| repairdate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่ / repairdate | eba_textDateTimeHMS |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| notified_casualty_number | String | varchar(64) | NO |  |  | เลขที่อุบัติเหตุ / รับแจ้ง / notified_casualty_number | labelText |  |  |
| repair_type | String | varchar(64) | NO |  |  | งานซ่อม / repair_type | select |  | opt: repair_type |
| repairworkID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| repairworkCode | String | varchar(64) | NO |  |  | งานซ่อม / repairwork | labelText | Y |  |
| repairworkName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ประเภทการชำระเงิน / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงานรับรถ / employee | labelText | Y |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ESTIMATEPRICEID` decimal(10,0)

index: UNIQUE ESTIMATEPRICE_UIL(ESTIMATEPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(ESTIMATEPRICEID
,DETAILORDERNO
)

### SparepartItem — `estimatepriceestimatepricesparepartitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา/หน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | รวม / price | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  | opt: status |
| sparepartdate | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่ / sparepartdate | eba_textDateTimeHMS |  |  |
| notified_casualty_number | String | varchar(64) | NO |  |  | เลขที่อุบัติเหตุ / รับแจ้ง / notified_casualty_number | labelText |  |  |
| repair_type | String | varchar(64) | NO |  |  | งานซ่อม / repair_type | select |  | opt: repair_type |
| repairworkID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| repairworkCode | String | varchar(64) | NO |  |  | งานซ่อม / repairwork | labelText | Y |  |
| repairworkName | String | varchar(64) | NO |  |  |  |  | Y |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มอะไหล่ / materialgroup | labelText | Y |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | หมายเลขอะไหล่ / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ประเภทการชำระเงิน / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงานรับรถ / employee | labelText | Y |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ESTIMATEPRICEID` decimal(10,0)

index: UNIQUE ESTIMATEPRICE_UIL(ESTIMATEPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(ESTIMATEPRICEID
,DETAILORDERNO
)

### RepairprocessItem — `estimatepriceestimatepricerepairprocessitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| progress_repair | String | varchar(64) | NO |  |  | แจ้งความคืบหน้างานซ่อม / progress_repair | labelText |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์มือถือ / mobile | labelText |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทร / tel | labelText |  |  |
| contact_time | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาติดต่อ / contact_time | eba_textDateTimeHMS |  |  |
| email | String | varchar(64) | NO |  |  | Email / email | labelText |  |  |
| line_id | String | varchar(64) | NO |  |  | Line ID / line_id | labelText |  |  |
| repair_level | String | text | NO |  |  | ระดับงานซ่อม / repair_level | textarea |  |  |
| job_level | String | text | NO |  |  | Job Level / job_level | textarea |  |  |
| repair_step_all | String | varchar(64) | NO |  |  | ทั้งหมด / repair_step_all | select |  | opt: repair_step_all |
| repair_step_disassemble | String | varchar(64) | NO |  |  | ถอดชิ้นส่วน / repair_step_disassemble | select |  | opt: repair_step_disassemble |
| repair_step_pull | String | varchar(64) | NO |  |  | ดึงตัวถัง / repair_step_pull | select |  | opt: repair_step_pull |
| repair_step_knock | String | varchar(64) | NO |  |  | เคาะตัวถัง / repair_step_knock | select |  | opt: repair_step_knock |
| repair_step_prepare | String | varchar(64) | NO |  |  | เตรียมพื้น / repair_step_prepare | select |  | opt: repair_step_prepare |
| repair_step_stick_paper | String | varchar(64) | NO |  |  | ติดกระดาษ / repair_step_stick_paper | select |  | opt: repair_step_stick_paper |
| repair_step_spray_paint | String | varchar(64) | NO |  |  | พ่นสี / repair_step_spray_paint | select |  | opt: repair_step_spray_paint |
| repair_step_baked_paint | String | varchar(64) | NO |  |  | อบสี / repair_step_baked_paint | select |  | opt: repair_step_baked_paint |
| repair_step_assemble | String | varchar(64) | NO |  |  | ประกอบ / repair_step_assemble | select |  | opt: repair_step_assemble |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| communicationtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| communicationtypeCode | String | varchar(64) | NO |  |  | วิธีติดต่อลูกค้า / communicationtype | labelText |  |  |
| communicationtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ESTIMATEPRICEID` decimal(10,0)

index: UNIQUE ESTIMATEPRICE_UIL(ESTIMATEPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(ESTIMATEPRICEID
,DETAILORDERNO
)

### AttachItem — `estimatepriceestimatepriceattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ESTIMATEPRICEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ESTIMATEPRICE_UIL(ESTIMATEPRICEID
,DETAILORDERNO
) · UNIQUE PRIMARY(ESTIMATEPRICEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Estimatepricecontact_date(){_setValue_From_Field('contact_date', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Estimatepricecontact_date(); }catch(Exception){}}if(field == 'updateMaster.txDate'){Estimatepricecontact_date();}if(field == 'updateMaster.credit_term'){Estimatepricecontact_date();} 
 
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
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Estimateprice
  standard
    states
    task-list
  business-document name=Estimateprice type=Estimateprice version=1
    states
    validation enable=true end-date=unbound start-date=09/12/2022 suspend=false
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
  business-document name=ESP type=ESP version=1
    states
    validation enable=true end-date=unbound start-date=09/12/2022 suspend=false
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

