# Pri — PC-PRI / ใบแยกอนุมัติ(PRI)    

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PriFacade |
| โมดูล | PC |
| ตารางหลัก | `pripri` (UAT ~12 แถว) |
| รุ่นย่อย (businessdocumentextend) | PIA,PIB,PIC,PID,PIE,Pri |
| ใช้ใน BP | GEN_PC_002_1, GEN_PC_002_2, GEN_PC_002_3, GEN_PC_002_4, GEN_PC_002_5 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `pripri` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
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
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / extra_discount_value | textNumber2p |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | text |  | opt: approve_group |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | textarea |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| shipment_type | String | varchar(64) | NO |  |  | วิธีการรับของ  / shipment_type | select |  | opt: shipment_type |
| plan_delivery_date | Date | date | NO |  |  | วันที่รับสินค้า / plan_delivery_date | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทคู่ค้า / businesspartner_type | text |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการย่อย / document_categoryCode | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการย่อย / document_categoryName | labelTextL | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(250) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(250) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(250) | NO |  |  | รหัสจุดรับสินค้า / delivery_placeCode | labelTextL |  |  |
| deliveryplaceName | String | varchar(250) | NO |  |  | ชื่อจุดรับสินค้า / delivery_placeName | labelTextL |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| purchasegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasegroupCode | String | varchar(64) | NO |  |  | กลุ่มจัดซื้อ / purchasegroup | text |  |  |
| purchasegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(64) | NO |  |  | ผู้ขอซื้อ / request_person | text |  |  |
| request_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| present_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| present_toCode | String | varchar(64) | NO |  |  | เสนอ / present_to | text |  |  |
| present_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| marketlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketlistCode | String | varchar(64) | NO |  |  | รายการสินค้าซื้อประจำ / marketlist | text |  |  |
| marketlistName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DELIVERY_PLACE` varchar(64), `COST_ASSIGNMENT` varchar(64), `COLLETION_CATEGORYID` decimal(10,0), `COLLETION_CATEGORYCODE` varchar(64), `COLLETION_CATEGORYNAME` varchar(64), `DOCUMENTTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `APPROVE_STATUS` text, `DELIVERY_PLACENAME` varchar(250), `DELIVERY_PLACEID` decimal(10,0), `DELIVERY_PLACECODE` varchar(250)

index: UNIQUE PRIMARY(id
) · pri_index_createbyname(CREATEBYNAME
) · pri_index_status(STATUS
) · pri_index_txdate(TXDATE
) · pri_index_txtype(TXTYPE
) · UNIQUE pripri_UIL(TXNO
)

### MaterialItem — `priprimaterialitem` (UAT ~26 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่า / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลดรายการ / discount_value | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| approve_status | String | varchar(64) | NO |  |  | สถานะการอนุมัติ / approve_status | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | text |  | opt: approve_group |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| receive_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับ / receive_unit | eba_labelNumber2pR |  |  |
| receive_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับ / receive_value | eba_labelNumber2pR |  |  |
| standdard_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคามาตรฐาน / standdard_price | eba_labelNumber2pR |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สั่งซื้อสินค้าขาดได้  / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สั่งซื้อสินค้าขาดได้  / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สั่งซื้อสินค้าเกินได้  / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สั่งซื้อสินค้าเกินได้  / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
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
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRIID
,DETAILORDERNO
) · UNIQUE PRI_UIL(PRIID
,DETAILORDERNO
)

### DeliveryItem — `priprideliveryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plan_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้า / plan_quantity | eba_labelNumber2pR |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่รับสินค้า / plan_delivery_date | textDate |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | สินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการรับสินค้า / delivery_status | select |  | opt: delivery_status |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| delivery_placeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| delivery_placeCode | String | varchar(250) | NO |  |  | สถานที่รับสินค้า / delivery_place | labelText |  |  |
| delivery_placeName | String | varchar(250) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRIID` decimal(10,0), `DELIVERY_PLACE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `DELIVERYPLACECODE` varchar(250), `DELIVERYPLACENAME` varchar(250), `DELIVERYPLACEID` decimal(10,0)

index: UNIQUE PRIMARY(PRIID
,DETAILORDERNO
) · UNIQUE PRI_UIL(PRIID
,DETAILORDERNO
)

### PaymentItem — `pripripaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| colletion_category | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / colletion_category | labelText |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRIID
,DETAILORDERNO
) · UNIQUE PRI_UIL(PRIID
,DETAILORDERNO
)

### ToleranceItem — `pripritoleranceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| over_tolerance | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สูงกว่าได้  / over_tolerance | eba_labelNumber2pR |  |  |
| under_tolerance | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้ต่ำกว่าได้  / under_tolerance | eba_labelNumber2pR |  |  |
| over_tolerance_percentage | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้สูงกว่าได้  / over_tolerance_percentage | eba_labelNumber2pR |  |  |
| under_tolerance_percentage | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้ต่ำกว่าได้  / under_tolerance_percentage | eba_labelNumber2pR |  |  |
| over_tolerance_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้สูงกว่าได้  / over_tolerance_unit | eba_labelNumber2pR |  |  |
| under_tolerance_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้ต่ำกว่าได้  / under_tolerance_unit | eba_labelNumber2pR |  |  |
| over_tolerance_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ยอมให้สูงกว่าได้  / over_tolerance_amount | eba_labelNumber2pR |  |  |
| under_tolerance_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ยอมให้ต่ำกว่าได้ / under_tolerance_amount | eba_labelNumber2pR |  |  |
| receive_unlimit | Double | decimal(21,5) | NO | 0.00000 |  | สามารถรับของเกินไม่จำกัดได้ / receive_unlimit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRIID
,DETAILORDERNO
) · UNIQUE PRI_UIL(PRIID
,DETAILORDERNO
)

### DistributecostcenterItem — `pripridistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRIID
,DETAILORDERNO
) · UNIQUE PRI_UIL(PRIID
,DETAILORDERNO
)

### DistributeinternalorderItem — `pripridistributeinternalorderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRIID
,DETAILORDERNO
) · UNIQUE PRI_UIL(PRIID
,DETAILORDERNO
)

### AttachItem — `pripriattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRIID
,DETAILORDERNO
) · UNIQUE PRI_UIL(PRIID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Priextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pridiscount_value(){_setValue_From_Field('discount_value', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)-((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0)));}

/*calculate*/function Priamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Priexchange_rate(){_setValue_From_Field('exchange_rate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Prishipment_type(){_setValue_From_Field('shipment_type', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Prinetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PriMaterialItemPriMaterialItemamount(){_setValue_From_Field('amount', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function PriMaterialItemPriMaterialItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function PriMaterialItemPriMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function PriMaterialItemPriMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function PriMaterialItemPriMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)))*1.0)-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*calculate*/function PriDistributecostcenterItemPriDistributecostcenterItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*calculate*/function PriDistributeinternalorderItemPriDistributeinternalorderItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Pridiscount_value(); }catch(Exception){}try {Prishipment_type(); }catch(Exception){}try {Prinetamount_before_vat(); }catch(Exception){}try {Priextra_discount_amount(); }catch(Exception){}try {Priamount(); }catch(Exception){}try {PriMaterialItemPriMaterialItemamount(); }catch(Exception){}try {PriMaterialItemPriMaterialItemdiscount_amount(); }catch(Exception){}try {PriMaterialItemPriMaterialItemnetamount_before_vat(); }catch(Exception){}try {PriDistributeinternalorderItemPriDistributeinternalorderItemdistribute_amount(); }catch(Exception){}try {PriMaterialItemPriMaterialItemvat_amount(); }catch(Exception){}try {PriDistributecostcenterItemPriDistributecostcenterItemdistribute_amount(); }catch(Exception){}try {Priexchange_rate(); }catch(Exception){}try {PriMaterialItemPriMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'DeleteItemFormDistributeinternalorderItem.distribute_value'){PriDistributeinternalorderItemPriDistributeinternalorderItemdistribute_amount();}if(field == 'DeleteItemFormMaterialItem.vat_value'){PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemnetamount_after_vat();Priextra_discount_amount();Pridiscount_value();Prinetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){PriMaterialItemPriMaterialItemamount();PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemdiscount_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();Pridiscount_value();Priamount();Prishipment_type();Priextra_discount_amount();Prinetamount_before_vat();}if(field == 'updateMaster.txDate'){Priexchange_rate();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PriMaterialItemPriMaterialItemamount();PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemdiscount_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();Pridiscount_value();Priamount();Prishipment_type();Priextra_discount_amount();Prinetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();Priextra_discount_amount();Pridiscount_value();Prinetamount_before_vat();}if(field == 'updateMaster.credit_term'){Priexchange_rate();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemdiscount_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();Priextra_discount_amount();Pridiscount_value();Prinetamount_before_vat();}if(field == 'updateMaster.extra_discount_value'){Pridiscount_value();Priamount();}if(field == 'DeleteItemFormDistributecostcenterItem.distribute_value'){PriDistributecostcenterItemPriDistributecostcenterItemdistribute_amount();} 
 
 try { flushAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDistributeinternalorderItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributeinternalorderItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PriMaterialItemPriMaterialItemnetamount_after_vat(); }catch(Exception){}try {PriMaterialItemPriMaterialItemamount(); }catch(Exception){}try {PriMaterialItemPriMaterialItemnetamount_before_vat(); }catch(Exception){}try {PriMaterialItemPriMaterialItemdiscount_amount(); }catch(Exception){}try {PriMaterialItemPriMaterialItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemdiscount_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PriMaterialItemPriMaterialItemamount();PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemdiscount_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PriMaterialItemPriMaterialItemamount();PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemdiscount_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){PriMaterialItemPriMaterialItemvat_amount();PriMaterialItemPriMaterialItemnetamount_before_vat();PriMaterialItemPriMaterialItemnetamount_after_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {PriDistributecostcenterItemPriDistributecostcenterItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){PriDistributecostcenterItemPriDistributecostcenterItemdistribute_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PriDistributeinternalorderItemPriDistributeinternalorderItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){PriDistributeinternalorderItemPriDistributeinternalorderItemdistribute_amount();} 
 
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
business-documents type=Pri
  standard
    states
    task-list
  business-document name=Pri type=Pri version=1
    states
    validation enable=true end-date=unbound start-date=12/01/2015 suspend=false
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
  business-document name=PIA type=PIA version=1
    validation enable=true end-date=unbound start-date=12/01/2015 suspend=false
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
      attribute-member data-type=red.inf.pri.pri.PriModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_010
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_011
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pri.pri.PriDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PR data-type=red.inf.pri.pri.PriModel documenttype-from=Pr item-from=Master
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-from=storagelocationCode data-to=storagelocationCode data-type=java.lang.String isGroup=false
        attribute data-from=deliveryplaceCode data-to=deliveryplaceCode data-type=java.lang.String isGroup=false
        attribute data-from=businessentityCode data-to=businessentityCode data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pri.pri.PriMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
  business-document name=PIB type=PIB version=1
    validation enable=true end-date=unbound start-date=12/01/2015 suspend=false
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
      attribute-member data-type=red.inf.pri.pri.PriModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_010
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_011
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pri.pri.PriDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PR data-type=red.inf.pri.pri.PriModel documenttype-from=Pr item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String default-value="66" isGroup=false
        attribute data-to=businesspartner_address data-type=java.lang.String default-value="66" isGroup=false
        attribute data-to=businesspartner_city data-type=java.lang.String default-value="66" isGroup=false
        attribute data-to=businesspartner_zipcode data-type=java.lang.String default-value="66" isGroup=false
        attribute data-to=businesspartner_country data-type=java.lang.String default-value="66" isGroup=false
        attribute data-to=businesspartner_tel data-type=java.lang.String default-value="66" isGroup=false
        attribute data-to=vat_businesspartner_name data-type=java.lang.String default-value="77" isGroup=false
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String default-value="77" isGroup=false
        attribute data-to=vat_businesspartner_address data-type=java.lang.String default-value="77" isGroup=false
        attribute data-to=vat_businesspartner_city data-type=java.lang.String default-value="77" isGroup=false
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String default-value="77" isGroup=false
        attribute data-to=vat_businesspartner_country data-type=java.lang.String default-value="77" isGroup=false
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String default-value="77" isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartnerCode data-type=java.lang.String default-value="99" isGroup=false
        attribute data-to=businesspartnerName data-type=java.lang.String default-value="99" isGroup=false
        attribute data-to=vat_businesspartnerCode data-type=java.lang.String default-value="88" isGroup=false
        attribute data-to=vat_businesspartnerName data-type=java.lang.String default-value="88" isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pri.pri.PriMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
  business-document name=PIC type=PIC version=1
    validation enable=true end-date=unbound start-date=12/01/2015 suspend=false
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
      attribute-member data-type=red.inf.pri.pri.PriModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_010
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_011
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pri.pri.PriDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PR data-type=red.inf.pri.pri.PriModel documenttype-from=Pr item-from=Master
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pri.pri.PriMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
  business-document name=PID type=PID version=1
    validation enable=true end-date=unbound start-date=12/01/2015 suspend=false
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
      attribute-member data-type=red.inf.pri.pri.PriModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_010
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_011
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pri.pri.PriDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PR data-type=red.inf.pri.pri.PriModel documenttype-from=Pr item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pri.pri.PriMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
  business-document name=PIE type=PIE version=1
    validation enable=true end-date=unbound start-date=12/01/2015 suspend=false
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
      attribute-member data-type=red.inf.pri.pri.PriModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pri.pri.PriMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pri.pri.PriDeliveryItemModel name=DeliveryItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_010
        attributes class-name=red.inf.pri.pri.PriPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_011
        attributes class-name=red.inf.pri.pri.PriToleranceItemModel name=ToleranceItem
        attributes class-name=red.inf.pri.pri.PriDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pri.pri.PriDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.pri.pri.PriAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PR data-type=red.inf.pri.pri.PriModel documenttype-from=Pr item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.pri.pri.PriMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=vat_businesspartner_name data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_PC_Create_PIA_BY_PR`, `GEN_PC_Create_PIB_BY_PR`, `GEN_PC_Create_PIC_BY_PR`, `GEN_PC_Create_PID_BY_PR`, `GEN_PC_Create_PID_BY_PR_copy_j`, `GEN_PC_Create_PIE_BY_PR`, `GEN_PC_Create_PIE_BY_PR_copy_j`, `GEN_PC_PRI_AfterCreate`, `GEN_PC_P_Delete_Pri_UnApproveStatus`, `GEN_PC_Update_PRI_Sumvalue`, `GEN_PC_Update_PRI_Sumvalue_copy`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

