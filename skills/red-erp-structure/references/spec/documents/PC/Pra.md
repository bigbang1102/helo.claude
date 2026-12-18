# Pra — PC-เอกสารแนบใบขอซื้อ (PRA) / pra

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PraFacade |
| โมดูล | PC |
| ตารางหลัก | `prapra` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | PRA,Pra |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `prapra` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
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
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | labelNumber2pR |  |  |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | labelTextL |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| shipment_type | String | varchar(64) | NO |  |  | วิธีการส่งของ / shipment_type | select |  | opt: shipment_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | labelNumber2pR |  |  |
| discount_value | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_value | textNumber2p |  |  |
| extra_discount_value | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| cost_assignment | String | varchar(64) | NO |  |  | กลุ่มต้นทุน / cost_assignment | select |  | opt: cost_assignment |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| purchasegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasegroupCode | String | varchar(64) | NO |  |  | หน่วยงานจัดซื้อ / purchasegroup | text |  |  |
| purchasegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(64) | NO |  |  | ผู้ขอซื้อ / request_person | text |  |  |
| request_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| present_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| present_toCode | String | varchar(64) | NO |  |  | เสนอ / present_to | text |  |  |
| present_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| marketlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketlistCode | String | varchar(64) | NO |  |  | รายการสินค้าซื้อประจำ / marketlist | text |  |  |
| marketlistName | String | varchar(64) | NO |  |  |  |  |  |  |
| colletion_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| colletion_categoryCode | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / colletion_category | text |  |  |
| colletion_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสผู้ขายประจำ / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อผู้ขายประจำ / businesspartnerName | labelTextL |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขาย / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | สถานที่ส่งสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงานขอซื้อ / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DOCUMENTTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · pra_index_createbyname(CREATEBYNAME
) · pra_index_status(STATUS
) · pra_index_txdate(TXDATE
) · pra_index_txtype(TXTYPE
) · UNIQUE prapra_UIL(TXNO
)

### MaterialItem — `prapramaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่รับ / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลดรายการ / discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| approve_status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะการอนุมัติ / approve_status | labelText |  | opt: approve_status |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| receive_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับ / receive_unit | eba_labelNumber2pR |  |  |
| receive_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับ / receive_value | eba_labelNumber2pR |  |  |
| standdard_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคามาตรฐาน / standdard_price | eba_labelNumber2pR |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vat_businesspartner_name | text |  |  |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสผู้ขายประจำ / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อผู้ขายประจำ / businesspartnerName | labelTextL |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_departmentCode | String | varchar(64) | NO |  |  | หน่วยงานที่ขอซื้อ / request_department | labelText |  |  |
| request_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | รูปแบบสินค้า / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(64) | NO |  |  | ผู้ขอซื้อ / request_person | text |  |  |
| request_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงานขอซื้อ / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRA_UIL(PRAID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRAID
,DETAILORDERNO
)

### DeliveryItem — `prapradeliveryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plan_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้า / plan_quantity | eba_labelNumber2pR |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | สินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการรับสินค้า / delivery_status | select |  | opt: delivery_status |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | สถานะที่จัดเก็บ / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | สถานที่ส่งสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRA_UIL(PRAID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRAID
,DETAILORDERNO
)

### PaymentItem — `praprapaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| colletion_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| colletion_categoryCode | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / colletion_category | text |  |  |
| colletion_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRA_UIL(PRAID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRAID
,DETAILORDERNO
)

### PistatusItem — `praprapistatusitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| approve_status | String | varchar(64) | NO |  |  | สถานะการอนุมัติ / approve_status | labelText |  | opt: approve_status |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRA_UIL(PRAID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRAID
,DETAILORDERNO
)

### DistributecostcenterItem — `prapradistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRA_UIL(PRAID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRAID
,DETAILORDERNO
)

### DistributeinternalorderItem — `prapradistributeinternalorderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRA_UIL(PRAID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRAID
,DETAILORDERNO
)

### AttachItem — `prapraattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRA_UIL(PRAID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRAID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Praextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)));}

/*calculate*/function Praamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pravat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)+((_get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)+(_getValue_From_Field('vat_amount')*1.0))))*1.0))));}

/*calculate*/function Praduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Pranetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Praextra_discount_value(){_setValue_From_Field('extra_discount_value', _get_Round_Number((((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))).indexOf("%"))<0?((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0):((((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))).substr(0,((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function PraMaterialItemPraMaterialItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function PraMaterialItemPraMaterialItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function PraMaterialItemPraMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function PraMaterialItemPraMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function PraMaterialItemPraMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*calculate*/function PraDistributecostcenterItemPraDistributecostcenterItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*calculate*/function PraDistributeinternalorderItemPraDistributeinternalorderItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Praamount(); }catch(Exception){}try {Pranetamount_before_vat(); }catch(Exception){}try {Praextra_discount_amount(); }catch(Exception){}try {Pravat_amount(); }catch(Exception){}try {Praextra_discount_value(); }catch(Exception){}try {PraDistributeinternalorderItemPraDistributeinternalorderItemdistribute_amount(); }catch(Exception){}try {PraMaterialItemPraMaterialItemvat_amount(); }catch(Exception){}try {PraMaterialItemPraMaterialItemnetamount_before_vat(); }catch(Exception){}try {PraMaterialItemPraMaterialItemdiscount_amount(); }catch(Exception){}try {PraDistributecostcenterItemPraDistributecostcenterItemdistribute_amount(); }catch(Exception){}try {PraMaterialItemPraMaterialItemamount(); }catch(Exception){}try {Praduedate(); }catch(Exception){}try {PraMaterialItemPraMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Pravat_amount();}if(field == 'DeleteItemFormDistributeinternalorderItem.distribute_value'){PraDistributeinternalorderItemPraDistributeinternalorderItemdistribute_amount();}if(field == 'DeleteItemFormMaterialItem.vat_value'){PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemnetamount_after_vat();Pravat_amount();Pranetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){PraMaterialItemPraMaterialItemamount();PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemdiscount_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();Praextra_discount_amount();Praamount();Praextra_discount_value();Pravat_amount();Pranetamount_before_vat();}if(field == 'updateMaster.txDate'){Praduedate();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PraMaterialItemPraMaterialItemamount();PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemdiscount_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();Praextra_discount_amount();Praamount();Praextra_discount_value();Pravat_amount();Pranetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();Pravat_amount();Pranetamount_before_vat();}if(field == 'updateMaster.credit_term'){Praduedate();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemdiscount_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();Pravat_amount();Pranetamount_before_vat();}if(field == 'DeleteItemFormDistributecostcenterItem.distribute_value'){PraDistributecostcenterItemPraDistributecostcenterItemdistribute_amount();} 
 
 try { flushAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDistributeinternalorderItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDistributeinternalorderItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributeinternalorderItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributeinternalorderItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PraMaterialItemPraMaterialItemdiscount_amount(); }catch(Exception){}try {PraMaterialItemPraMaterialItemamount(); }catch(Exception){}try {PraMaterialItemPraMaterialItemnetamount_before_vat(); }catch(Exception){}try {PraMaterialItemPraMaterialItemvat_amount(); }catch(Exception){}try {PraMaterialItemPraMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemdiscount_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PraMaterialItemPraMaterialItemamount();PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemdiscount_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PraMaterialItemPraMaterialItemamount();PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemdiscount_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){PraMaterialItemPraMaterialItemvat_amount();PraMaterialItemPraMaterialItemnetamount_before_vat();PraMaterialItemPraMaterialItemnetamount_after_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {PraDistributecostcenterItemPraDistributecostcenterItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){PraDistributecostcenterItemPraDistributecostcenterItemdistribute_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PraDistributeinternalorderItemPraDistributeinternalorderItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){PraDistributeinternalorderItemPraDistributeinternalorderItemdistribute_amount();} 
 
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
business-documents type=Pra
  standard
    states
    task-list
  business-document name=Pra type=Pra version=1
    states
    validation enable=true end-date=unbound start-date=02/11/2015 suspend=false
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
  business-document name=PRA type=PRA version=1
    states
    validation enable=true end-date=unbound start-date=02/11/2015 suspend=false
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

`GEN_PC_Create_PRA_BY_PR`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

