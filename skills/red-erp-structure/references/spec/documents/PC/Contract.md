# Contract — Contract / ใบสัญญา (CONTRACT)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ContractFacade |
| โมดูล | PC |
| ตารางหลัก | `contractcontract` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CO,Contract |
| ใช้ใน BP | GEN_PC_004 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `contractcontract` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| valid_from | Date | date | NO |  |  | validfrom / valid_from | textDate |  |  |
| valid_to | Date | date | NO |  |  | validto / valid_to | textDate |  |  |
| shipment_type | String | varchar(64) | NO |  |  | วิธีการส่งของ  / shipment_type | select |  | opt: shipment_type |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| update_sourcelist | String | varchar(64) | NO |  |  | บันทึก Source List / update_sourcelist | select |  | opt: update_sourcelist |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | varchar(64) | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | textarea |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | textarea |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_value | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| purchasegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasegroupCode | String | varchar(64) | NO |  |  | หน่วยงานจัดซื้อ / purchasegroup | text |  |  |
| purchasegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(64) | NO |  |  | ผู้ขอซื้อ / request_person | text |  |  |
| request_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| present_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| present_toCode | String | varchar(64) | NO |  |  | เสนอ / present_to | text |  |  |
| present_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| marketlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketlistCode | String | varchar(64) | NO |  |  | รายการสินค้าซื้อประจำ / marketlist | text |  |  |
| marketlistName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขายประจำ / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขาย / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | สถานที่ส่งสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงานขอซื้อ / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DELIVERY_PLACE` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(64), `COSTCENTERNAME` varchar(64), `COST_ASSIGNMENT` varchar(64), `VALIDTO` date, `VALIDFROM` date, `CREDITTERM` decimal(10,0), `DOCUMENTTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · contract_index_branchname(BRANCHNAME
) · contract_index_createbyname(CREATEBYNAME
) · contract_index_partner(BUSINESSPARTNERNAME
) · contract_index_status(STATUS
) · contract_index_txdate(TXDATE
) · contract_index_txtype(TXTYPE
) · contract_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · UNIQUE contractcontract_UIL(TXNO
)

### MaterialItem — `contractcontractmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่รับ / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| open_po_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับ / open_po_unit | eba_labelNumber2pR |  |  |
| open_po_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับ / open_po_value | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สั่งซื้อสินค้าขาดได้  / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สั่งซื้อสินค้าขาดได้  / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สั่งซื้อสินค้าเกินได้  / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สั่งซื้อสินค้าเกินได้  / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| tolerance_value_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สั่งซื้อสินค้ามูลค่าต่ำกว่าได้  / tolerance_value_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_value_loss_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้สั่งซื้อสินค้ามูลค่าต่ำกว่าได้  / tolerance_value_loss_amount | eba_labelNumber2pR |  |  |
| tolerance_value_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สั่งซื้อสินค้ามูลค่าสูงกว่าได้  / tolerance_value_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_value_gain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้สั่งซื้อสินค้ามูลค่าสูงกว่าได้  / tolerance_value_gain_amount | eba_labelNumber2pR |  |  |
| check_tolerance | String | varchar(64) | NO |  |  | ตรวสอบ tolerance / check_tolerance | select |  | opt: check_tolerance |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | สถานที่ส่งสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | รูปแบบสินค้า / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงานขอซื้อ / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTRACTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTRACT_UIL(CONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTRACTID
,DETAILORDERNO
)

### DeliveryItem — `contractcontractdeliveryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plan_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้า / plan_quantity | eba_labelNumber2pR |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการรับสินค้า / delivery_status | select |  | opt: delivery_status |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | สินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTRACTID` decimal(10,0), `DELIVERY_PLACE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTRACT_UIL(CONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTRACTID
,DETAILORDERNO
)

### PaymentItem — `contractcontractpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| colletion_category | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / colletion_category | labelText |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTRACTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTRACT_UIL(CONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTRACTID
,DETAILORDERNO
)

### ToleranceItem — `contractcontracttoleranceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| over_tolerance | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สูงกว่าได้  / over_tolerance | eba_labelNumber2pR |  |  |
| under_tolerance | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้ต่ำกว่าได้  / under_tolerance | eba_labelNumber2pR |  |  |
| over_tolerance_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สูงกว่าได้  / over_tolerance_unit | eba_labelNumber2pR |  |  |
| under_tolerance_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้ต่ำกว่าได้  / under_tolerance_unit | eba_labelNumber2pR |  |  |
| over_tolerance_percentage | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สูงกว่าได้  / over_tolerance_percentage | eba_labelNumber2pR |  |  |
| under_tolerance_percentage | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้ต่ำกว่าได้  / under_tolerance_percentage | eba_labelNumber2pR |  |  |
| over_tolerance_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ยอมให้สูงกว่าได้  / over_tolerance_amount | eba_labelNumber2pR |  |  |
| under_tolerance_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ยอมให้ต่ำกว่าได้ / under_tolerance_amount | eba_labelNumber2pR |  |  |
| receive_unlimit | Double | decimal(21,5) | NO | 0.00000 |  | สามารถรับของเกินไม่จำกัดได้ / receive_unlimit | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTRACTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTRACT_UIL(CONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTRACTID
,DETAILORDERNO
)

### DistributecostcenterItem — `contractcontractdistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTRACTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTRACT_UIL(CONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTRACTID
,DETAILORDERNO
)

### AttachItem — `contractcontractattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTRACTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTRACT_UIL(CONTRACTID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTRACTID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Contractextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)));}

/*calculate*/function Contractamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Contractvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)+((_get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)+(_getValue_From_Field('vat_amount')*1.0))))*1.0))));}

/*calculate*/function Contractduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Contractnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Contractextra_discount_value(){_setValue_From_Field('extra_discount_value', _get_Round_Number((((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))).indexOf("%"))<0?((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0):((((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))).substr(0,((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function ContractMaterialItemContractMaterialItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function ContractMaterialItemContractMaterialItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function ContractMaterialItemContractMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function ContractMaterialItemContractMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function ContractMaterialItemContractMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*calculate*/function ContractDistributecostcenterItemContractDistributecostcenterItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ContractMaterialItemContractMaterialItemvat_amount(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemnetamount_after_vat(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemamount(); }catch(Exception){}try {Contractduedate(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemdiscount_amount(); }catch(Exception){}try {ContractDistributecostcenterItemContractDistributecostcenterItemdistribute_amount(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemnetamount_before_vat(); }catch(Exception){}try {Contractextra_discount_value(); }catch(Exception){}try {Contractextra_discount_amount(); }catch(Exception){}try {Contractvat_amount(); }catch(Exception){}try {Contractnetamount_before_vat(); }catch(Exception){}try {Contractamount(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Contractvat_amount();}if(field == 'DeleteItemFormMaterialItem.quantity'){ContractMaterialItemContractMaterialItemamount();ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemdiscount_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();Contractextra_discount_amount();Contractamount();Contractextra_discount_value();Contractvat_amount();Contractnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemnetamount_after_vat();Contractvat_amount();Contractnetamount_before_vat();}if(field == 'updateMaster.txDate'){Contractduedate();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){ContractMaterialItemContractMaterialItemamount();ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemdiscount_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();Contractextra_discount_amount();Contractamount();Contractextra_discount_value();Contractvat_amount();Contractnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();Contractvat_amount();Contractnetamount_before_vat();}if(field == 'updateMaster.credit_term'){Contractduedate();}if(field == 'DeleteItemFormMaterialItem.discount_value'){ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemdiscount_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();Contractvat_amount();Contractnetamount_before_vat();}if(field == 'DeleteItemFormDistributecostcenterItem.distribute_value'){ContractDistributecostcenterItemContractDistributecostcenterItemdistribute_amount();} 
 
 try { flushAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {ContractMaterialItemContractMaterialItemnetamount_after_vat(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemvat_amount(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemamount(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemdiscount_amount(); }catch(Exception){}try {ContractMaterialItemContractMaterialItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemdiscount_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){ContractMaterialItemContractMaterialItemamount();ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemdiscount_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){ContractMaterialItemContractMaterialItemamount();ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemdiscount_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){ContractMaterialItemContractMaterialItemvat_amount();ContractMaterialItemContractMaterialItemnetamount_before_vat();ContractMaterialItemContractMaterialItemnetamount_after_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {ContractDistributecostcenterItemContractDistributecostcenterItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){ContractDistributecostcenterItemContractDistributecostcenterItemdistribute_amount();} 
 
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
business-documents type=Contract
  standard
    states
    task-list
  business-document name=Contract type=Contract version=1
    states
    validation enable=true end-date=unbound start-date=20/11/2013 suspend=false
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
      init-attribute-member businessdocument-from=PR001 data-type=red.inf.contract.contract.ContractModel documenttype-from=Pr item-from=Master
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Board data-type=red.inf.contract.contract.ContractModel
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Quotation data-type=red.inf.contract.contract.ContractModel documenttype-from=Quotation item-from=Master
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
  business-document name=CO type=CO version=1
    validation enable=true end-date=unbound start-date=20/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.contract.contract.ContractModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=update_sourcelist data-type=java.lang.String isGroup=false process-expression="Y"
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=purchasegroupCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=purchasegroupName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentCode")
        attribute data-to=departmentName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentName")
    states
    hidden
      attribute-member data-type=red.inf.contract.contract.ContractModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.contract.contract.ContractMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.contract.contract.ContractDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.contract.contract.ContractPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.contract.contract.ContractToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.contract.contract.ContractDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.contract.contract.ContractAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.contract.contract.ContractMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.contract.contract.ContractDeliveryItemModel name=DeliveryItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_010
        attributes class-name=red.inf.contract.contract.ContractPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_011
        attributes class-name=red.inf.contract.contract.ContractToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.contract.contract.ContractDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.contract.contract.ContractAttachItemModel name=AttachItem
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Contract_Projectno.xml

```
lookup name=Contract
  sent
    attribute-member data-type=red.inf.contract.contract.ContractModel
      attributes class-name=red.inf.contract.contract.ContractHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.contract.contract.ContractAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.contract.contract.ContractCollectionItemModel fill-type=append name=CollectionItem
      attributes class-name=red.inf.contract.contract.ContractDeliveryItemModel fill-type=append name=DeliveryItem
      attributes class-name=red.inf.contract.contract.ContractMaterialItemModel fill-type=append name=MaterialItem
  get
    attribute-member data-type=red.inf.contract.contract.ContractModel lookup=QUERYDATA("select txno from jobformjobform where status= 'active' order by txno","")
      attribute data-type=java.lang.String name=projectno process-expression=$RESULT.{"txno"} value-type=formula
      attributes class-name=red.inf.contract.contract.ContractHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.contract.contract.ContractAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.contract.contract.ContractCollectionItemModel fill-type=append name=CollectionItem
      attributes class-name=red.inf.contract.contract.ContractDeliveryItemModel fill-type=append name=DeliveryItem
      attributes class-name=red.inf.contract.contract.ContractMaterialItemModel fill-type=append name=MaterialItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_10_01_Contract_Update_Open_unit`, `F_10_02_Contract_Update_RevertOpen_unit `, `GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT`, `GEN_PC_P_CT_010_UPDATE_STATUS_ITEM_CONTRACT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/contract/form/contract/contract/contractcontract_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  contractcontract A , employeeemployee C, businesspartnerbusinesspartner D, purchasegrouppurchasegroup B, businesspartnerbusinesspartner E WHERE  A.VENDORID = D.ID AND  A.PURCHASE_PERSONID = C.ID AND  A.PURCHASEGROUPID = B.ID AND  A.PAYEEID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/contract/form/contract/contract/contractcontract_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/contract/form/contract/contract/contractcontract_L.jrxml`

### `WEB-INF/jsp/contract/form/contract/contract/contractcontractmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.contractID  FROM  contractcontractmaterialitem A , batchprofilebatchprofile D, materialmaterial B, unitofmeasureunitofmeasure C, serialprofileserialprofile E, unitofmeasureunitofmeasure F, unitofmeasureunitofmeasure G WHERE  A.BATCHPROFILEID = D.ID AND  A.WEIGHT_UNITID = F.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.BASE_COST_UNITID = G.ID AND  A.SERIALPROFILEID = E.ID AND CONTRACTID=$P{masterid}
```

### `WEB-INF/jsp/contract/form/contract/contract/contractcontractmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/contract/form/contract/contract/contractcontractmaterialitem_L.jrxml`

### `WEB-INF/jsp/contract/form/contract/contract/contractcontractshippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.contractID  FROM  contractcontractshippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND CONTRACTID=$P{masterid}
```

### `WEB-INF/jsp/contract/form/contract/contract/contractcontractshippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/contract/form/contract/contract/contractcontractshippingitem_L.jrxml`

### `WEB-INF/jsp/contract/report/contract/contract/contractcontract_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/contract/form/contract/contract/contractcontract_L.jrxml`

### `WEB-INF/jsp/contract/report/contract/contract/contractcontract_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/contract/form/contract/contract/contractcontract_L.jrxml`

### `WEB-INF/jsp/contract/report/contract/contract/contractcontractmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CONTRACTID  FROM  contractcontractmaterialitem A , batchprofilebatchprofile D, materialmaterial B, unitofmeasureunitofmeasure C, serialprofileserialprofile E, unitofmeasureunitofmeasure F, unitofmeasureunitofmeasure G WHERE  A.BATCHPROFILEID = D.ID AND  A.WEIGHT_UNITID = F.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.BASE_COST_UNITID = G.ID AND  A.SERIALPROFILEID = E.ID AND CONTRACTID=$P{masterid}
```

### `WEB-INF/jsp/contract/report/contract/contract/contractcontractmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/contract/report/contract/contract/contractcontractmaterialitem_L.jrxml`

### `WEB-INF/jsp/contract/report/contract/contract/contractcontractshippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CONTRACTID  FROM  contractcontractshippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND CONTRACTID=$P{masterid}
```

### `WEB-INF/jsp/contract/report/contract/contract/contractcontractshippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/contract/report/contract/contract/contractcontractshippingitem_L.jrxml`

