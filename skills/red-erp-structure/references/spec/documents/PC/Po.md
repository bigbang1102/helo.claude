# Po — MM-PO / ใบสั่งซื้อ(PO)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PoFacade |
| โมดูล | PC |
| ตารางหลัก | `popo` (UAT ~28 แถว) |
| รุ่นย่อย (businessdocumentextend) | PO,PO001,Po,QPO |
| ใช้ใน BP | API_CAPP_VENDOR_PO_AP1_PV, API_CAPP_VENDOR_PO_AP1_PV_NEW, API_GOLDX_CUSTOMER_PO_AP1_NEW, API_GOLDX_CUSTOMER_PO_AP1_PV_NEW, API_GoldTrade_PO_AP1, API_GoldTrade_PO_AP1_Deposit, API_GoldTrade_PO_AP1_Deposit_NEW, API_GoldTrade_PO_AP1_NEW, API_GoldTrade_PO_AP7, API_GoldTrade_PO_AP7_NEW, API_MatchOrder_PO_AP1, API_MatchOrder_PO_AP1_NEW, GEN_PC_003, GEN_PC_Purchase4, QUICK_PC_002_PO |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `popo` (UAT ~28 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(25) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  | MUL | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(250) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select | Y | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  | MUL | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(64) | YES |  |  | ส่วนลดท้ายบิล (ระบุ) / extra_discount_value | text |  |  |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | textarea |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text | Y |  |
| businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text | Y |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea | Y |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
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
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR | Y |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงิน / amount | textNumber2p |  |  |
| cur_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามสกุลเงิน / discount_amount | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษีตามสกุลเงิน / cur_netamount_before_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_vat_amount | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่มตามสกุลเงิน / cur_netamount_after_vat | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทคู่ค้า / businesspartner_type | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| validto | Date | date | NO |  |  | validto / validto | textDate |  |  |
| validfrom | Date | date | NO |  |  | validfrom / validfrom | textDate |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | จุดรับสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / request_departmentCode | labelTextL |  |  |
| request_departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / request_departmentName | labelTextL |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| purchasegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasegroupCode | String | varchar(64) | NO |  |  | กลุ่มจัดซื้อ / purchasegroup | text |  |  |
| purchasegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(25) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  | MUL | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  | MUL | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| request_personCode | String | varchar(64) | NO |  |  | รหัสผู้ขอซื้อ / request_personCode | labelTextL | Y |  |
| request_personName | String | varchar(64) | NO |  |  | ชื่อผู้ขอซื้อ / request_personName | labelTextL | Y |  |
| present_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| present_toCode | String | varchar(64) | NO |  |  | รหัสเสนอ / present_toCode | labelTextL |  |  |
| present_toName | String | varchar(64) | NO |  |  | ชื่อเสนอ / present_toName | labelTextL |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  | MUL | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| marketlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketlistCode | String | varchar(64) | NO |  |  | รายการสินค้าซื้อประจำ / marketlist | text |  |  |
| marketlistName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COST_ASSIGNMENT` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(64), `DEPARTMENTNAME` varchar(64), `DOCUMENTTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `STORAGELOCATION` varchar(64), `SEND_STATUS` char(1), `SELLSTOCK_STATUS` char(1)

index: UNIQUE PRIMARY(id
) · po_index_branchname(BRANCHNAME
) · po_index_createbyname(CREATEBYNAME
) · po_index_duedate(DUEDATE
) · po_index_partner(BUSINESSPARTNERNAME
) · po_index_status(STATUS
) · po_index_txdate(TXDATE
) · po_index_txtype(TXTYPE
) · po_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · UNIQUE popo_UIL(TXNO
) · popo_branchcode_idx(BRANCHCODE
) · popo_createbycode_idx(CREATEBYCODE
) · popo_movementtypecode_idx(MOVEMENTTYPECODE
) · popo_movementtypeid_idx(MOVEMENTTYPEID
) · popo_movementtypename_idx(MOVEMENTTYPENAME
) · popo_refdocdate_idx(REFDOCDATE
)

### MaterialItem — `popomaterialitem` (UAT ~44 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR | Y |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินจ่ายล่วงหน้า/เงินมัดจำ / deposit_amount | eba_labelNumber2pR |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการส่งสินค้า / delivery_status | labelText |  | opt: delivery_status |
| billing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตั้งหนี้ / billing_amount | eba_labelNumber2pR |  |  |
| billing_status | String | varchar(64) | NO |  |  | สถานะตั้งเจ้าหนี้ / billing_status | labelText |  |  |
| deposit_status | String | varchar(64) | NO |  |  | สถานะการจ่ายเงินล่วงหน้า/เงินมัดจำ / deposit_status | labelText |  |  |
| is_asset | String | varchar(64) | NO |  |  | เป็นสินทรัพย์หรือไม่ / is_asset | labelText |  |  |
| status_asset | String | varchar(64) | NO |  |  | สถานะการทำทรัพย์สิน / status_asset | labelText |  |  |
| approve_status | String | varchar(64) | NO |  |  | approve_status / approve_status | labelText |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| return_status | String | varchar(64) | NO |  |  | สถานะการคืนสินค้า / return_status | labelText |  |  |
| flow_refdoctype | String | varchar(50) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(50) | NO |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| parent_date | Date | date | NO |  |  | วันที่ต้นทาง / parent_date | labelDate |  |  |
| delivery_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยstock / delivery_unit | eba_labelNumber2pR |  |  |
| delivery_document_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่รับตามหน่วยเอกสาร / delivery_document_unit | eba_labelNumber2pR |  |  |
| delivery_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับตามหน่วยเอกสาร / delivery_value | eba_labelNumber2pR |  |  |
| delivery_unit_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับตามหน่วยstock / delivery_unit_amount | eba_labelNumber2pR |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามเงื่อนไข / policy_price | eba_labelNumber2pR |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามเงื่อนไข / policy_discount | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| redemption_base_price | Double | decimal(21,5) | NO |  |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / purchase_base_price | eba_labelNumber2pR |  |  |
| po_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย PO / po_cost_per_unit | eba_labelNumber2pR |  |  |
| storagelocation | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | labelText |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| check_tolerance | String | varchar(64) | NO |  |  | ตรวสอบ tolerance / check_tolerance | select |  | opt: check_tolerance |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าขาดได้  / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าขาดได้  / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าเกินได้  / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าเกินได้  / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| order_unitCode | String | varchar(50) | NO |  | MUL | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / request_departmentCode | labelTextL |  |  |
| request_departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / request_departmentName | labelTextL |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | รูปแบบสินค้า / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(64) | NO |  |  | รหัสผู้ขอซื้อ / request_personCode | labelTextL | Y |  |
| request_personName | String | varchar(64) | NO |  |  | ชื่อผู้ขอซื้อ / request_personName | labelTextL |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0), `VAT_BUSINESSPARTNER_NAME` varchar(64), `RECEIVE_UNIT` decimal(21,5), `RECEIVE_VALUE` decimal(21,5), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(64), `BUSINESSPARTNERNAME` varchar(64), `DEPARTMENTCODE` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTNAME` varchar(64), `PRICE_REFERENCE` varchar(64), `DISCOUNT_REFERENCE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `STORAGELOCATIONID` decimal(10,0), `STORAGELOCATIONCODE` varchar(64), `STORAGELOCATIONNAME` varchar(64)

index: POMATITEM_flow_refdetailorderno(FLOW_REFDETAILORDERNO
) · POMATITEM_flow_refdocno(FLOW_REFDOCNO
) · POMATITEM_flow_refdoctype(FLOW_REFDOCTYPE
) · POMATITEM_materialcode(MATERIALCODE
) · POMATITEM_materialid(MATERIALID
) · POMATITEM_orderunitcode(ORDER_UNITCODE
) · POMATITEM_orderunitid(ORDER_UNITID
) · POMATITEM_storagelocationcode(STORAGELOCATIONCODE
) · POMATITEM_storagelocationid(STORAGELOCATIONID
) · PO_UIL(POID
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

### SerialNumberItem — `poposerialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  |  | SerialNumber / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | select |  | opt: status_SerialNumber |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0), `SERIALNUMBERCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PO_UIL(POID
,DETAILORDERNO
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

### DeliveryItem — `popodeliveryitem` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plan_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้า / plan_quantity | eba_labelNumber2pR |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่รับสินค้า / plan_delivery_date | textDate |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | สินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการส่งสินค้า / delivery_status | labelText |  | opt: delivery_status |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | จุดรับสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PO_UIL(POID
,DETAILORDERNO
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

### PaymentItem — `popopaymentitem` (UAT ~21 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(เปอร์เซนต์) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| is_settlement | String | varchar(64) | NO |  |  | is_settlement / is_settlement | labelText |  |  |
| arap_status | String | varchar(64) | NO |  |  | สถานะ / arap_status | labelText |  |  |
| arap_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตั้งหนี้ / arap_amount | eba_labelNumber2pR |  |  |
| po_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย PO / po_cost_per_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0), `COLLETION_CATEGORY` varchar(64), `VAT_VALUE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PO_UIL(POID
,DETAILORDERNO
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

### DistributecostcenterItem — `popodistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `EXPEND_TYPECODE` varchar(64), `VENDOR` varchar(64), `AMOUNT` decimal(21,5), `EXPEND_TYPENAME` varchar(64), `EXPEND_TYPEID` decimal(10,0), `PERCENTAGE` decimal(21,5)

index: UNIQUE PO_UIL(POID
,DETAILORDERNO
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

### GLAccountItem — `popoglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(250) | NO |  |  | รายละเอียด / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(250) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0)

index: UNIQUE PO_UIL(POID
,DETAILORDERNO
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

### ExpendItem — `popoexpenditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(เปอร์เซนต์) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR | Y |  |
| outstanding_expense | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างตัดค่าใช้จ่าย / outstanding_expense | eba_labelNumber2pR |  |  |
| percentage | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซนต์ / percentage | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0), `VENDOR` varchar(64), `OUTSTANDING_AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PO_UIL(POID
,DETAILORDERNO
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

### AttachItem — `popoattachitem` (UAT ~21 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `POID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PO_UIL(POID
,DETAILORDERNO
) · UNIQUE PRIMARY(POID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Pocur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Poextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pocur_discount_amount(){_setValue_From_Field('cur_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Povat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Podiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Poprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pocur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Pocur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Ponetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Poamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Pocur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))) ) ;}

/*calculate*/function Poduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Ponetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PoMaterialItemPoMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function PoMaterialItemPoMaterialItemquantityconstrain(){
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

/*calculate*/function PoPaymentItemPoPaymentItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number((getValueMAT('updateMaster', 'vat_type')=="0")?0:(((_getValue_From_Field('amount')*1.0)*(_getValue_From_Field('vat_rate')*1.0))/(100+(_getValue_From_Field('vat_rate')*1.0)))));}

/*calculate*/function PoPaymentItemPoPaymentItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((getValueMAT('updateMaster', 'vat_type')=="0")?(_getValue_From_Field('amount')*1.0):(((_getValue_From_Field('amount')*1.0)*(100.0))/(100+(_getValue_From_Field('vat_rate')*1.0)))));}

/*calculate*/function PoDistributecostcenterItemPoDistributecostcenterItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*calculate*/function PoExpendItemPoExpendItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_EXPENDITEM( "ExpendItem", _getValue_From_Field('vat_type'), _getValue_From_Field('amount'), _getValue_From_Field('vat_rate') ));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Ponetamount_after_vat(); }catch(Exception){}try {Pocur_netamount_after_vat(); }catch(Exception){}try {Pocur_amount(); }catch(Exception){}try {Poextra_discount_amount(); }catch(Exception){}try {Pocur_discount_amount(); }catch(Exception){}try {Poduedate(); }catch(Exception){}try {PoPaymentItemPoPaymentItemvat_amount(); }catch(Exception){}try {Poamount(); }catch(Exception){}try {Podiscount_amount(); }catch(Exception){}try {PoMaterialItemPoMaterialItemnetamount_after_vat(); }catch(Exception){}try {PoDistributecostcenterItemPoDistributecostcenterItemdistribute_amount(); }catch(Exception){}try {Pocur_vat_amount(); }catch(Exception){}try {PoExpendItemPoExpendItemnetamount_after_vat(); }catch(Exception){}try {Ponetamount_before_vat(); }catch(Exception){}try {PoPaymentItemPoPaymentItemnetamount_before_vat(); }catch(Exception){}try {Pocur_netamount_before_vat(); }catch(Exception){}try {Poprevoius_discount_amount(); }catch(Exception){}try {Povat_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){PoMaterialItemPoMaterialItemnetamount_after_vat();Ponetamount_after_vat();Pocur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){PoMaterialItemPoMaterialItemnetamount_after_vat();Ponetamount_after_vat();Pocur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Pocur_vat_amount();Povat_amount();}if(field == 'DeleteItemFormExpendItem.vat_type'){PoExpendItemPoExpendItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.amount'){Pocur_amount();Poamount();}if(field == 'updateMaster.txDate'){Poduedate();}if(field == 'DeleteItemFormExpendItem.amount'){PoExpendItemPoExpendItemnetamount_after_vat();}if(field == 'updateMaster.exchange_rate'){Pocur_vat_amount();Pocur_discount_amount();Pocur_amount();Pocur_netamount_before_vat();Pocur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Pocur_discount_amount();Podiscount_amount();}if(field == 'updateMaster.credit_term'){Poduedate();}if(field == 'DeleteItemFormDistributecostcenterItem.distribute_value'){PoDistributecostcenterItemPoDistributecostcenterItemdistribute_amount();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Pocur_netamount_before_vat();Ponetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Poprevoius_discount_amount();}if(field == 'DeleteItemFormPaymentItem.vat_rate'){PoPaymentItemPoPaymentItemvat_amount();PoPaymentItemPoPaymentItemnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PoMaterialItemPoMaterialItemnetamount_after_vat();Ponetamount_after_vat();Pocur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Poextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PoMaterialItemPoMaterialItemnetamount_after_vat();Ponetamount_after_vat();Pocur_netamount_after_vat();}if(field == 'DeleteItemFormExpendItem.vat_rate'){PoExpendItemPoExpendItemnetamount_after_vat();}if(field == 'DeleteItemFormPaymentItem.amount'){PoPaymentItemPoPaymentItemvat_amount();PoPaymentItemPoPaymentItemnetamount_before_vat();} 
 
 try { flushAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormExpendItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPaymentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormExpendItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.quantity') {
  PoMaterialItemPoMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PoMaterialItemPoMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PoMaterialItemPoMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PoMaterialItemPoMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PoMaterialItemPoMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PoMaterialItemPoMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PoMaterialItemPoMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  PoMaterialItemPoMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PoMaterialItemPoMaterialItemquantityconstrain();/*validate*/}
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {PoPaymentItemPoPaymentItemnetamount_before_vat(); }catch(Exception){}try {PoPaymentItemPoPaymentItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){PoPaymentItemPoPaymentItemvat_amount();PoPaymentItemPoPaymentItemnetamount_before_vat();}if(field == 'updateMaster.amount'){PoPaymentItemPoPaymentItemvat_amount();PoPaymentItemPoPaymentItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PoDistributecostcenterItemPoDistributecostcenterItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){PoDistributecostcenterItemPoDistributecostcenterItemdistribute_amount();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PoExpendItemPoExpendItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){PoExpendItemPoExpendItemnetamount_after_vat();}if(field == 'updateMaster.vat_type'){PoExpendItemPoExpendItemnetamount_after_vat();}if(field == 'updateMaster.amount'){PoExpendItemPoExpendItemnetamount_after_vat();} 
 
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
business-documents type=Po
  standard
    states
    task-list
  business-document name=Po type=Po version=1
    validation enable=true end-date=unbound start-date=31/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Contract data-type=red.inf.po.po.PoModel documenttype-from=Contract inittype=one2many item-from=Master
        attribute data-from=txType data-to=contract_txtype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=contract_txno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=contract_txdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Quotation data-type=red.inf.po.po.PoModel documenttype-from=Quotation inittype=one2one item-from=Master
        attribute data-from=txType data-to=external_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=external_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.po.po.PoModel
        attribute hiddentype=hide name=autoclose
        attribute hiddentype=hide name=incoterm
        attribute hiddentype=hide name=keep_in_warehouse
        attribute hiddentype=hide name=before_expire_reminder
        attribute hiddentype=hide name=day_before_remind
        attribute hiddentype=hide name=after_expire_reminder
        attribute hiddentype=hide name=day_after_remind
        attribute hiddentype=hide name=value_reminder
        attribute hiddentype=hide name=available_value_volume
        attribute hiddentype=hide name=contract_txtype
        attribute hiddentype=hide name=contract_txno
        attribute hiddentype=hide name=contract_txdate
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=flow_refdocdate
        attribute hiddentype=hide name=external_refdoctype
        attribute hiddentype=hide name=external_refdocno
        attribute hiddentype=hide name=external_refdocdate
        attribute hiddentype=hide name=payee_name
        attribute hiddentype=hide name=exchangerate
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=purchasegroupID
        attribute hiddentype=hide name=purchasegroupCode
        attribute hiddentype=hide name=purchasegroupName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.po.po.PoMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=quantity
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=price
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=receive_value
          attribute hiddentype=hide name=check_base_cost_price
          attribute hiddentype=hide name=flow_refdoctypecontract
          attribute hiddentype=hide name=flow_refdetailordernocontract
          attribute hiddentype=hide name=order_unitID
          attribute hiddentype=hide name=order_unitCode
          attribute hiddentype=hide name=order_unitName
          attribute hiddentype=hide name=materialtypeID
          attribute hiddentype=hide name=materialtypeCode
          attribute hiddentype=hide name=materialtypeName
          attribute hiddentype=hide name=purchasegroupID
          attribute hiddentype=hide name=purchasegroupCode
          attribute hiddentype=hide name=purchasegroupName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
  business-document name=PO001 type=PO001 version=1
    validation enable=true end-date=unbound start-date=31/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Contract data-type=red.inf.po.po.PoModel documenttype-from=Contract inittype=one2many item-from=Master
        attribute data-from=txType data-to=contract_txtype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=contract_txno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=contract_txdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Quotation data-type=red.inf.po.po.PoModel documenttype-from=Quotation inittype=one2one item-from=Master
        attribute data-from=txType data-to=external_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=external_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pr data-type=red.inf.po.po.PoModel documenttype-from=Pr inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"MaterialItem"}.get(0).getProperty("vendorCode")
        attribute data-to=payeeCode data-type=java.lang.String isGroup=false process-expression=$M.{"MaterialItem"}.get(0).getProperty("payeeCode")
        predefine-mappings
          predefine-mapping ⇒ PC_Initial_Po_From_Pr
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=keep_in_warehouse data-type=java.lang.String isGroup=false process-expression=(($F.getModel("MaterialFacade",$ITEM.getProperty("materialCode")).getProperty("do_gr")).equals("Y"))?"1":"0"
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.po.po.PoModel
        attribute hiddentype=hide name=autoclose
        attribute hiddentype=hide name=incoterm
        attribute hiddentype=hide name=keep_in_warehouse
        attribute hiddentype=hide name=before_expire_reminder
        attribute hiddentype=hide name=day_before_remind
        attribute hiddentype=hide name=after_expire_reminder
        attribute hiddentype=hide name=day_after_remind
        attribute hiddentype=hide name=value_reminder
        attribute hiddentype=hide name=available_value_volume
        attribute hiddentype=hide name=contract_txtype
        attribute hiddentype=hide name=contract_txno
        attribute hiddentype=hide name=contract_txdate
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=flow_refdocdate
        attribute hiddentype=hide name=external_refdoctype
        attribute hiddentype=hide name=external_refdocno
        attribute hiddentype=hide name=external_refdocdate
        attribute hiddentype=hide name=payee_name
        attribute hiddentype=hide name=exchangerate
        attribute hiddentype=hide name=over_tolerance_amount
        attribute hiddentype=hide name=under_tolerance_amount
        attribute hiddentype=hide name=purchasegroupID
        attribute hiddentype=hide name=purchasegroupCode
        attribute hiddentype=hide name=purchasegroupName
        attribute hiddentype=hide name=payeeID
        attribute hiddentype=hide name=payeeCode
        attribute hiddentype=hide name=payeeName
        attributes class-name=red.inf.po.po.PoMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=flow_refdocdate
          attribute hiddentype=hide name=quantity
          attribute hiddentype=hide name=refdetailorderno
          attribute hiddentype=hide name=keep_in_warehouse
          attribute hiddentype=hide name=info_record
          attribute hiddentype=hide name=barcode
          attribute hiddentype=hide name=serialno
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=price
          attribute hiddentype=hide name=exchangerate
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=over_tolerance
          attribute hiddentype=hide name=over_tolerance_percentage
          attribute hiddentype=hide name=over_tolerance_amount
          attribute hiddentype=hide name=under_tolerance
          attribute hiddentype=hide name=under_tolerance_percentage
          attribute hiddentype=hide name=under_tolerance_amount
          attribute hiddentype=hide name=receive_unlimit
          attribute hiddentype=hide name=receive_value
          attribute hiddentype=hide name=check_base_cost_price
          attribute hiddentype=hide name=flow_refdoctypecontract
          attribute hiddentype=hide name=flow_refdetailordernocontract
          attribute hiddentype=hide name=order_unitID
          attribute hiddentype=hide name=order_unitCode
          attribute hiddentype=hide name=order_unitName
          attribute hiddentype=hide name=materialtypeID
          attribute hiddentype=hide name=materialtypeCode
          attribute hiddentype=hide name=materialtypeName
          attribute hiddentype=hide name=purchasegroupID
          attribute hiddentype=hide name=purchasegroupCode
          attribute hiddentype=hide name=purchasegroupName
          attribute hiddentype=hide name=requisition_departmentID
          attribute hiddentype=hide name=requisition_departmentCode
          attribute hiddentype=hide name=requisition_departmentName
          attribute hiddentype=hide name=requisitionerID
          attribute hiddentype=hide name=requisitionerCode
          attribute hiddentype=hide name=requisitionerName
          attribute hiddentype=hide name=batchprofileID
          attribute hiddentype=hide name=batchprofileCode
          attribute hiddentype=hide name=batchprofileName
          attribute hiddentype=hide name=serialprofileID
          attribute hiddentype=hide name=serialprofileCode
          attribute hiddentype=hide name=serialprofileName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
  business-document name=PO type=PO version=1
    validation enable=true end-date=unbound start-date=31/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Contract data-type=red.inf.po.po.PoModel documenttype-from=Contract inittype=one2many item-from=Master
        attribute data-from=txType data-to=contract_txtype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=contract_txno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=contract_txdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Quotation data-type=red.inf.po.po.PoModel documenttype-from=Quotation inittype=one2one item-from=Master
        attribute data-from=txType data-to=external_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=external_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pr data-type=red.inf.po.po.PoModel documenttype-from=Pr inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=vendorCode data-type=java.lang.String isGroup=false process-expression=$M.{"MaterialItem"}.get(0).getProperty("vendorCode")
        attribute data-to=payeeCode data-type=java.lang.String isGroup=false process-expression=$M.{"MaterialItem"}.get(0).getProperty("vendorCode")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INIT_PO_BY_PR
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=CO data-type=red.inf.po.po.PoModel documenttype-from=Contract inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PO" , $M.{"movementtypeCode"})
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_PO
        init-attribute-display
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ปริมาณ fieldname=quantity
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.po.po.PoModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_PO
    states
    hidden
      attribute-member data-type=red.inf.po.po.PoModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.po.po.PoMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=storagelocationID
          attribute hiddentype=hide name=storagelocationCode
          attribute hiddentype=hide name=storagelocationName
        attributes class-name=red.inf.po.po.PoDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.po.po.PoPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.po.po.PoDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.po.po.PoAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.po.po.PoMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=delivery_status process-expression=1
          attribute data-type=java.lang.String name=billing_status process-expression=1
          attribute data-type=java.lang.String name=deposit_status process-expression=1
          attribute data-type=java.lang.String name=return_status process-expression=0
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.po.po.PoSerialNumberItemModel name=SerialNumberItem
          attribute data-type=java.lang.String name=serialnumber process-expression=yyy
          attribute data-type=java.lang.String name=status_SerialNumber process-expression=1
        attributes class-name=red.inf.po.po.PoDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.po.po.PoPaymentItemModel name=PaymentItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_011
        attributes class-name=red.inf.po.po.PoDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.po.po.PoExpendItemModel name=ExpendItem
          attribute data-type=java.lang.Double name=vat_rate process-expression=7
        attributes class-name=red.inf.po.po.PoAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PR data-type=red.inf.po.po.PoModel documenttype-from=Pr inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("vat_type"):""
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("branchno")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")):$M.getString(" vat_businesspartner_name ")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")):$M.getString(" vat_businesspartner_taxid ")
        attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("branchno")
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")):$M.getString(" vat_businesspartner_address ")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")):$M.getString(" vat_businesspartner_city ")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")):$M.getString(" vat_businesspartner_zipcode ")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")):$M.getString("vat_businesspartner_country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")):$M.getString("vat_businesspartner_tel")
        attribute data-to=extra_discount_value data-type=java.lang.String default-value=0 isGroup=false
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_PO_FROMPR
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=3 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=ประเภทภาษี fieldname=vat_type
            attribute caption=ปริมาณ fieldname=quantity
            attribute caption=ราคา/หน่วย fieldname=price_per_unit
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
            attribute caption=ผู้ขาย fieldname=businesspartnerName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=delivery_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=billing_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=deposit_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-to=parent_date data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=return_status data-type=java.lang.String default-value=0 isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=request_departmentCode data-type=java.lang.String isGroup=false process-expression=$M.{"request_departmentCode"}
          attribute data-to=request_personCode data-type=java.lang.String isGroup=false process-expression=$M.{"request_personCode"}
        attributes data-from=SerialNumberItem data-to=SerialNumberItem data-type=red.inf.po.po.PoSerialNumberItemModel
          attribute data-from=serialnumber data-to=serialnumber data-type=java.lang.String isGroup=false
          attribute data-to=status_SerialNumber data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
        attributes data-from=DeliveryItem data-to=DeliveryItem data-type=red.inf.po.po.PoDeliveryItemModel
        attributes data-from=MaterialItem data-to=AttachItem data-type=red.inf.po.po.PoAttachItemModel
  business-document name=QPO type=QPO version=1
    validation enable=true end-date=unbound start-date=31/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Contract data-type=red.inf.po.po.PoModel documenttype-from=Contract inittype=one2many item-from=Master
        attribute data-from=txType data-to=contract_txtype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=contract_txno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=contract_txdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Quotation data-type=red.inf.po.po.PoModel documenttype-from=Quotation inittype=one2one item-from=Master
        attribute data-from=txType data-to=external_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=external_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=external_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=QPR data-type=red.inf.po.po.PoModel documenttype-from=Pr inittype=many2one item-from=Master
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("vat_type"):""
        attribute data-to=extra_discount_value data-type=java.lang.String default-value=0 isGroup=false
        attribute data-to=businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")
        attribute data-to=businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("branchno")
        attribute data-to=businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")
        attribute data-to=businesspartner_address data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")
        attribute data-to=businesspartner_city data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")
        attribute data-to=businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")
        attribute data-to=businesspartner_country data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")
        attribute data-to=vat_businesspartner_name data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")):$M.getString(" vat_businesspartner_name ")
        attribute data-to=vat_businesspartner_taxid data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("taxid")):$M.getString(" vat_businesspartner_taxid ")
        attribute data-to=vat_businesspartner_vatbranch data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("branchno")
        attribute data-to=vat_businesspartner_address data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("address")):$M.getString(" vat_businesspartner_address ")
        attribute data-to=vat_businesspartner_city data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("city")):$M.getString(" vat_businesspartner_city ")
        attribute data-to=vat_businesspartner_zipcode data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("zipcode")):$M.getString(" vat_businesspartner_zipcode ")
        attribute data-to=vat_businesspartner_country data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("country")):$M.getString("vat_businesspartner_country")
        attribute data-to=vat_businesspartner_tel data-type=java.lang.String isGroup=false process-expression=$M.getString("vat_businesspartnerCode").equals("000-2")?($F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("mobile")):$M.getString("vat_businesspartner_tel")
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false process-expression=$M.getProperty("MaterialItem").size()>0?$M.getProperty("MaterialItem").get(0).getString("businesspartnercode"):""
        attribute data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false process-expression=$F.getModel("BusinesspartnerFacade",$M.getProperty("MaterialItem").get(0).getString("businesspartnercode")).getString("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QPO" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPO" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPO" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QPO" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ QPO_P_002_Initial_QPO_FROM_QPR
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=ประเภทภาษี fieldname=vat_type
            attribute caption=ปริมาณ fieldname=quantity
            attribute caption=ราคา/หน่วย fieldname=price_per_unit
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
            attribute caption=ผู้ขาย fieldname=businesspartnerName
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.po.po.PoMaterialItemModel
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-to=prevoius_discount_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("prevoius_discount_amount")+$ITEM.getDouble("extra_discount_amount")
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=delivery_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=billing_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=deposit_status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=return_status data-type=java.lang.String default-value=0 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-to=parent_date data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=request_departmentCode data-type=java.lang.String isGroup=false process-expression=$M.{"request_departmentCode"}
          attribute data-to=request_personCode data-type=java.lang.String isGroup=false process-expression=$M.{"request_personCode"}
        attributes data-from=SerialNumberItem data-to=SerialNumberItem data-type=red.inf.po.po.PoSerialNumberItemModel
          attribute data-from=serialnumber data-to=serialnumber data-type=java.lang.String isGroup=false
          attribute data-to=status_SerialNumber data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
        attributes data-from=DeliveryItem data-to=DeliveryItem data-type=red.inf.po.po.PoDeliveryItemModel
        attributes data-from=AttachItem data-to=AttachItem data-type=red.inf.po.po.PoAttachItemModel
    states
    hidden
      attribute-member data-type=red.inf.po.po.PoModel
        attributes class-name=red.inf.po.po.PoMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=discount_amount
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=flow_refdoctype
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=order_unitID
          attribute hiddentype=hide name=order_unitCode
          attribute hiddentype=hide name=order_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
        attributes class-name=red.inf.po.po.PoSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.po.po.PoDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.po.po.PoPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.po.po.PoDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.po.po.PoGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.po.po.PoExpendItemModel name=ExpendItem
        attributes class-name=red.inf.po.po.PoAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.po.po.PoMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=billing_status process-expression=1
          attribute data-type=java.lang.String name=return_status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.po.po.PoSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.po.po.PoDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.po.po.PoPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.po.po.PoDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.po.po.PoGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.po.po.PoExpendItemModel name=ExpendItem
        attributes class-name=red.inf.po.po.PoAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.po.po.PoModel
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QPO-01"
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QPO-01"
        predefine-mappings
          predefine-mapping ⇒ QPO_P_001_InitialQpo
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Po_BaseCostQuantity.xml

```
lookup name=Po
  sent
    attribute-member data-type=red.inf.po.po.PoModel
      attribute data-type=java.sql.Date name=txDate value-type=formula
      attribute data-type=java.lang.String name=vendorCode value-type=formula
      attributes class-name=red.inf.po.po.PoChangeStateItemModel fill-type=append name=ChangeStateItem
      attributes class-name=red.inf.po.po.PoPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.po.po.PoCollectionItemModel fill-type=append name=CollectionItem
      attributes class-name=red.inf.po.po.PoSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.po.po.PoShippingItemModel fill-type=append name=ShippingItem
      attributes class-name=red.inf.po.po.PoHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.po.po.PoMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.po.po.PoSubContractGRItemModel fill-type=append name=SubContractGRItem
  get
    attribute-member data-type=red.inf.po.po.PoModel lookup=QUERYDATA("select a.code , b.price1 from sourcelistsourcelist a left join sourcelistsourcelistpricelistitem b on a.id = b.sourcelistid left join businesspartnerbusinesspartner c on b.vendorid = c.id where a.code = (select code from sourcelistsourcelist where effectivedate <= '"+red.kernel.util.MyDate.format(TODATE($P.{"txDate"}))+"' order by effectivedate desc limit 1) and c.code = '"+$P.{"vendorCode"}+"'","")
      attributes class-name=red.inf.po.po.PoChangeStateItemModel fill-type=append name=ChangeStateItem
      attributes class-name=red.inf.po.po.PoPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.po.po.PoCollectionItemModel fill-type=append name=CollectionItem
      attributes class-name=red.inf.po.po.PoSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.po.po.PoShippingItemModel fill-type=append name=ShippingItem
      attributes class-name=red.inf.po.po.PoHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.po.po.PoMaterialItemModel fill-type=replace name=MaterialItem
      attributes class-name=red.inf.po.po.PoSubContractGRItemModel fill-type=append name=SubContractGRItem
```

### Po_Unitofmeasure.xml

```
lookup name=Po
  sent
    attribute-member data-type=red.inf.po.po.PoModel
      attributes class-name=red.inf.po.po.PoChangeStateItemModel fill-type=append name=ChangeStateItem
      attributes class-name=red.inf.po.po.PoPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.po.po.PoCollectionItemModel fill-type=append name=CollectionItem
      attributes class-name=red.inf.po.po.PoSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.po.po.PoShippingItemModel fill-type=append name=ShippingItem
      attributes class-name=red.inf.po.po.PoHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.po.po.PoMaterialItemModel fill-type=append name=MaterialItem
        attribute data-type=java.lang.String name=materialCode value-type=const
  get
    attribute-member data-type=red.inf.po.po.PoModel lookup=QUERYDATA("select distinct uomcode, uomname from ( (select if(e.code is null,f.code,e.code) as uomcode, if(e.name is null,f.name,e.name) as uomname from materialmaterial a left join unitofmeasureunitofmeasure f on a.baseunitid=f.id left join materialmaterialunitofmeasuregroupitem b on a.id=b.materialid left join unitofmeasuregroupunitofmeasuregroup c on b.unitofmeasuregroupid=c.id left join unitofmeasuregroupunitofmeasuregroupunitofmeasureitem d on c.id=d.unitofmeasuregroupid left join unitofmeasureunitofmeasure e on d.unitofmeasureid=e.id where (c.lockstatus is null or c.lockstatus<>'cancel') and a.code='"+$P.{"materialCode"}+"') union (select c.code as uomcode, c.name as uomname from materialmaterial a left join materialmaterialunitofmeasureitem b on a.id=b.materialid left join unitofmeasureunitofmeasure c on b.unitofmeasureid=c.id where (c.lockstatus is null or c.lockstatus<>'cancel') and a.code='"+$P.{"materialCode"}+"') ) material_uom where uomcode is not null order by uomcode, uomname","")
      attributes class-name=red.inf.po.po.PoChangeStateItemModel fill-type=append name=ChangeStateItem
      attributes class-name=red.inf.po.po.PoPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.po.po.PoCollectionItemModel fill-type=append name=CollectionItem
      attributes class-name=red.inf.po.po.PoSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.po.po.PoShippingItemModel fill-type=append name=ShippingItem
      attributes class-name=red.inf.po.po.PoHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.po.po.PoMaterialItemModel fill-type=replace name=MaterialItem
        attribute data-type=java.lang.String name=order_unitCode process-expression=$RESULT.getProperty("uomcode") value-type=formula
        attribute data-type=java.lang.String name=order_unitName process-expression=$RESULT.getProperty("uomname") value-type=formula
      attributes class-name=red.inf.po.po.PoSubContractGRItemModel fill-type=append name=SubContractGRItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`API_MatchOrder_LOAD_PO_UNDO`, `F_09_01_Po_Update_Expend_value`, `F_09_01_Po_Update_Receive_unit`, `F_09_01_Po_Update_shipment`, `F_09_02_Po_Update_RevertReceive_unit`, `F_09_02_Po_Update_RevertReceive_unit_UNDO`, `F_09_03_PO_Update_Outstanding_ExpendItem`, `F_09_03_PO_Update_Outstanding_ExpendItem_UNDO`, `F_65_08_Update_AdjustVat_PO`, `GEN_CO_FTP_001`, `GEN_FI_M_STATUS2_PO_AP7`, `GEN_FI_M_STATUS2_PO_AP7_UNDO`, `GEN_FI_P_STATUS2_PO_AP2`, `GEN_FI_P_STATUS2_PO_AP2_UNDO`, `GEN_GGW_NETTING_003_CREATEPO`, `GEN_PC_INITIAL_PO`, `GEN_PC_INITIAL_PO_FROMPR`, `GEN_PC_INIT_PO_BY_PR`, `GEN_PC_PO_AfterCreate`, `GEN_PC_P_Delete_Po_UnApproveStatus`, `GEN_PC_P_PO_008_APPROVE_TIME_PO`, `GEN_PC_P_PO_013_SET_STATUS_ITEM_PO`, `GEN_PC_P_PO_014_UNDO_SET_STATUS_1_ITEM_PO`, `GEN_PC_P_PO_777_SET_FORMULA_ITEM_PO`, `GEN_PC_P_Recal_Po_Standard`, `GEN_PC_P_SumHeader_Po_UnApprove`, `GEN_PC_P_Update_PO_MaterialItem_from_AP1`, `GEN_PC_P_Update_PO_MaterialItem_from_AP1_UNDO`, `GEN_PC_P_Update_PO_MaterialItem_from_AP2`, `GEN_PC_P_Update_PO_MaterialItem_from_AP2_UNDO`, `GEN_PC_P_Update_PO_MaterialItem_from_AP2_new`, `GEN_PC_P_Update_PO_MaterialItem_from_AP2_new_undo`, `GEN_PC_P_Update_PO_PaymentItem_from_AP2`, `GEN_PC_P_Update_PO_PaymentItem_from_AP2_UNDO`, `GEN_PC_P_Update_PO_PaymentItem_from_AP2_UNDO_copy`, `GEN_PC_P_Update_PO_PaymentItem_from_AP2_copy`, `GEN_PC_P_Update_PO_deposit_for_UNDO`, `GEN_PC_P_VS_006_INITAL_BASE_COST_PRICE_FROM_TEMPPREPO`, `GEN_PC_Set_arapstatus`, `GEN_PC_UPDATE_PO_Settlement`, `GoldTrade_LOAD_PO_AP7`, `QAP_P_007_Update_QPO_MaterialItem_from_QAP`, `QAP_P_008_Update_QPO_MaterialItem_from_QAP_UNDO`, `QPO_P_001_InitialQpo`, `QPO_P_002_Initial_QPO_FROM_QPR`, `QPTX_P_007_Update_QPO_MaterialItem`, `QPV_P_015_undo_QPO_MaterialItem`, `Update_delivery_status_PO_From_IB`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/po/form/po/po/popo_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  popo A , employeeemployee C, businesspartnerbusinesspartner F, warehousewarehouse D, purchasegrouppurchasegroup B, currencycurrency H, branchbranch E, businesspartnerbusinesspartner G WHERE  A.WAREHOUSEID = D.ID AND  A.VENDORID = F.ID AND  A.CURRENCYID = H.ID AND  A.PURCHASE_PERSONID = C.ID AND  A.PURCHASEGROUPID = B.ID AND  A.PAYEEID = G.ID AND  A.BRANCHID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/po/form/po/po/popo_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popo_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/popochangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  popochangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/popochangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popochangestateitem_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/popocollectionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  popocollectionitem A  WHERE POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/popocollectionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popocollectionitem_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/popohistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  popohistoryitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/popohistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popohistoryitem_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/popomaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  popomaterialitem A , employeeemployee G, batchprofilebatchprofile H, materialmaterial B, purchasegrouppurchasegroup E, currencycurrency L, unitofmeasureunitofmeasure C, materialtypematerialtype D, departmentdepartment F, serialprofileserialprofile I, unitofmeasureunitofmeasure K, unitofmeasureunitofmeasure J WHERE  A.SERIALPROFILEID = I.ID AND  A.MATERIALTYPEID = D.ID AND  A.HANDLING_UNITID = K.ID AND  A.REQUISITION_DEPARTMENTID = F.ID AND  A.BATCHPROFILEID = H.ID AND  A.WEIGHT_UNITID = J.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.CURRENCYID = L.ID AND  A.REQUISITIONERID = G.ID AND  A.PURCHASEGROUPID = E.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/popomaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popomaterialitem_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/popoprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  popoprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/popoprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popoprintitem_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/poposhippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  poposhippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/poposhippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/poposhippingitem_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/poposubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  poposubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/poposubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/poposubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/po/form/po/po/poposubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.poID  FROM  poposubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/form/po/po/poposubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/form/po/po/poposubcontractgritem_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/popo_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popo_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/popo_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/po/form/po/po/popo_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/popochangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.POID  FROM  popochangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/report/po/po/popochangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/report/po/po/popochangestateitem_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/popocollectionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.POID  FROM  popocollectionitem A  WHERE POID=$P{masterid}
```

### `WEB-INF/jsp/po/report/po/po/popocollectionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/report/po/po/popocollectionitem_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/popohistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.POID  FROM  popohistoryitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/report/po/po/popohistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/report/po/po/popohistoryitem_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/popoprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.POID  FROM  popoprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/report/po/po/popoprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/report/po/po/popoprintitem_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/poposhippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.POID  FROM  poposhippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/report/po/po/poposhippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/report/po/po/poposhippingitem_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/poposubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.POID  FROM  poposubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/report/po/po/poposubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/report/po/po/poposubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/po/report/po/po/poposubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.POID  FROM  poposubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND POID=$P{masterid}
```

### `WEB-INF/jsp/po/report/po/po/poposubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/po/report/po/po/poposubcontractgritem_L.jrxml`

