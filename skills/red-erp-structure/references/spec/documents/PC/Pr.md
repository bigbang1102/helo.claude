# Pr — MM-PR / ใบขออนุมัติซื้อ(PR)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PrFacade |
| โมดูล | PC |
| ตารางหลัก | `prpr` (UAT ~45 แถว) |
| รุ่นย่อย (businessdocumentextend) | PR,PR001,PR001_DRAFT,Pr,QPR |
| ใช้ใน BP | GEN_PC_001, GEN_PC_Purchase4, PR001_DRAFT, QUICK_PC_001_PR |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `prpr` (UAT ~45 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(25) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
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
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล / extra_discount_value | text |  |  |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | textarea |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนศูนย์ต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | varchar(64) | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text | Y |  |
| businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text | Y |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้าตามใบกำกับภาษี / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| shipment_type | String | varchar(64) | NO |  |  | วิธีการรับของ / shipment_type | select |  | opt: shipment_type |
| plan_delivery_date | Date | date | NO |  |  | วันที่รับสินค้า / plan_delivery_date | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษี / netamount_after_vat | labelNumber2pR |  |  |
| cur_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดตามสกุลเงินหลัก / cur_amount | textNumber2p |  |  |
| cur_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามสกุลเงินหลัก / cur_discount_amount | textNumber2p |  |  |
| cur_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี ตามสกุลเงินหลัก / cur_netamount_before_vat | textNumber2p |  |  |
| cur_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่มตามสกุลเงินหลัก / cur_vat_amount | textNumber2p |  |  |
| cur_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่มตามสกุลเงินหลัก / cur_netamount_after_vat | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าฐานภาษีก่อน vat / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าฐานภาษีรวม vat / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(25) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| businesspartner_type | String | varchar(64) | NO |  |  | ประเภทคู่ค้า / businesspartner_type | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสคู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  | MUL | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  | MUL |  |  | Y |  |
| storagelocationID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| storagelocationCode | String | varchar(255) | YES |  |  | คลังสินค้า / storagelocation | text |  |  |
| storagelocationName | String | varchar(255) | YES |  |  |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | จุดรับสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / request_departmentCode | labelTextL |  |  |
| request_departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / request_departmentName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| purchasegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| purchasegroupCode | String | varchar(64) | NO |  |  | กลุ่มจัดซื้อ / purchasegroup | text |  |  |
| purchasegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(25) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  | MUL | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  | MUL | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| request_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_personCode | String | varchar(64) | NO |  |  | รหัสผู้ขอ / request_personCode | labelTextL |  |  |
| request_personName | String | varchar(64) | NO |  |  | ชื่อผู้ขอ / request_personName | labelTextL |  |  |
| present_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| present_toCode | String | varchar(64) | NO |  |  | รหัสเสนอ / present_toCode | labelTextL |  |  |
| present_toName | String | varchar(64) | NO |  |  | ชื่อเสนอ / present_toName | labelTextL |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  | MUL | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| marketlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketlistCode | String | varchar(64) | NO |  |  | รายการสินค้าซื้อประจำ / marketlist | text |  |  |
| marketlistName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DELIVERY_PLACE` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(64), `DEPARTMENTNAME` varchar(64), `COLLETION_CATEGORYID` decimal(10,0), `COLLETION_CATEGORYCODE` varchar(64), `COLLETION_CATEGORYNAME` varchar(64), `COST_ASSIGNMENT` varchar(64), `DOCUMENTTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `WAREHOUSENAME` varchar(64), `EMPLOYEENAME` varchar(64), `EMPLOYEEID` decimal(10,0), `PRESENT_TO` varchar(64), `WAREHOUSEID` decimal(10,0), `WAREHOUSECODE` varchar(64), `EMPLOYEECODE` varchar(64), `MATERIAL_CATEGORYCODE` varchar(64), `MATERIAL_CATEGORYID` decimal(10,0), `MATERIAL_CATEGORYNAME` varchar(64)

index: UNIQUE PRIMARY(id
) · pr_index_createbyname(CREATEBYNAME
) · pr_index_status(STATUS
) · pr_index_txdate(TXDATE
) · pr_index_txtype(TXTYPE
) · UNIQUE prpr_UIL(TXNO
) · prpr_branchcode_idx(BRANCHCODE
) · prpr_branchname_idx(BRANCHNAME
) · prpr_createbycode_idx(CREATEBYCODE
) · prpr_document_categorycode_idx(DOCUMENT_CATEGORYCODE
) · prpr_document_categoryname_idx(DOCUMENT_CATEGORYNAME
) · prpr_flow_refdocno_idx(FLOW_REFDOCNO
) · prpr_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · prpr_movementtypecode_idx(MOVEMENTTYPECODE
) · prpr_movementtypename_idx(MOVEMENTTYPENAME
) · prpr_refdocdate_idx(REFDOCDATE
) · prpr_refdocno_idx(REFDOCNO
)

### MaterialItem — `prprmaterialitem` (UAT ~65 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(255) | YES |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR | Y |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษี / netamount_after_vat | labelNumber2pR |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| approve_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่รับ / approve_quantity | eba_labelNumber2pR |  |  |
| approve_price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / approve_price_per_unit | eba_labelNumber2pR |  |  |
| approve_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / approve_amount | eba_labelNumber2pR |  |  |
| approve_discount_value | String | varchar(64) | NO |  |  | ส่วนลด / approve_discount_value | labelText |  |  |
| approve_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / approve_discount_amount | eba_labelNumber2pR |  |  |
| approve_extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / approve_extra_discount_amount | eba_labelNumber2pR |  |  |
| approve_netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / approve_netamount_before_vat | eba_labelNumber2pR |  |  |
| approve_vat_value | String | varchar(64) | NO |  |  | ภาษี / approve_vat_value | labelText |  |  |
| approve_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / approve_vat_amount | eba_labelNumber2pR |  |  |
| approve_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิรวมภาษี / approve_netamount_after_vat | eba_labelNumber2pR |  |  |
| receive_unit | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับแล้ว / receive_unit | eba_labelNumber2pR |  |  |
| receive_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับ / receive_value | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิง / flow_refdetailorderno | labelText |  |  |
| approve_status | String | varchar(64) | NO |  |  | approve_status / approve_status | labelText |  | opt: approve_status |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| standdard_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคามาตรฐาน / standdard_price | eba_labelNumber2pR |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าขาดได้ / tolerance_quantity_loss_unit | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_percent | eba_labelNumber2pR |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้รับสินค้าเกินได้ / tolerance_quantity_gain_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | รูปแบบสินค้า / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| request_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| request_departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / request_departmentCode | labelTextL |  |  |
| request_departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / request_departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0), `BRANCHID` decimal(10,0), `BRANCHCODE` varchar(64), `BRANCHNAME` varchar(64), `REQUEST_PERSONID` decimal(10,0), `REQUEST_PERSONCODE` varchar(64), `REQUEST_PERSONNAME` varchar(64), `DEPARTMENTCODE` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `PIC` varchar(64), `REQUIRE_DATE` date

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

### SerialNumberItem — `prprserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  |  | SerialNumber / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | select |  | opt: status_SerialNumber |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

### DeliveryItem — `prprdeliveryitem` (UAT ~28 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plan_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้า / plan_quantity | eba_labelNumber2pR |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่รับสินค้า / plan_delivery_date | textDate |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | สินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| delivery_status | String | varchar(64) | NO |  |  | สถานะการส่งสินค้า / delivery_status | select |  | opt: delivery_status |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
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
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0), `DELIVERY_PLACE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

### PaymentItem — `prprpaymentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0), `COLLETION_CATEGORY` varchar(64), `COLLETION_CATEGORYID` decimal(10,0), `COLLETION_CATEGORYCODE` varchar(64), `COLLETION_CATEGORYNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

### PistatusItem — `prprpistatusitem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| approve_group | String | varchar(64) | NO |  |  | กลุ่มอนุมัติ / approve_group | select |  | opt: approve_group |
| approve_status | String | varchar(64) | NO |  |  | approve_status / approve_status | labelText |  | opt: approve_status |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

### DistributecostcenterItem — `prprdistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | text |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

### GLAccountItem — `prprglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(250) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(250) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0)

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

### AttachItem — `prprattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PRID
,DETAILORDERNO
) · UNIQUE PR_UIL(PRID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Prcur_vat_amount(){_setValue_From_Field('cur_vat_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))));}

/*calculate*/function Prextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Prcur_discount_amount(){_setValue_From_Field('cur_discount_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')))));}

/*calculate*/function Prvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Prdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Prprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Prcur_amount(){_setValue_From_Field('cur_amount', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))));}

/*calculate*/function Prcur_netamount_before_vat(){_setValue_From_Field('cur_netamount_before_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))));}

/*calculate*/function Prnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Pramount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Prcur_netamount_after_vat(){_setValue_From_Field('cur_netamount_after_vat', _get_Round_Number(_getValue_From_Field('exchange_rate') * (_get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')))));}

/*calculate*/function Prduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Prnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function PrMaterialItemPrMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function PrMaterialItemPrMaterialItemvat_typeconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('MaterialItem.vat_type','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('MaterialItem.vat_type','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function PrDistributecostcenterItemPrDistributecostcenterItemdistribute_amount(){_setValue_From_Field('distribute_amount', _get_Round_Number((_getValue_From_Field('distribute_value')).indexOf("%")<0?(_getValue_From_Field('distribute_value')):(((_getValue_From_Field('distribute_value')).substr(0,(_getValue_From_Field('distribute_value')).indexOf("%"))*0.01)
*(getValueMAT('updateMaster', 'amount')*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Prcur_netamount_after_vat(); }catch(Exception){}try {Prnetamount_after_vat(); }catch(Exception){}try {PrDistributecostcenterItemPrDistributecostcenterItemdistribute_amount(); }catch(Exception){}try {PrMaterialItemPrMaterialItemnetamount_after_vat(); }catch(Exception){}try {Prcur_amount(); }catch(Exception){}try {Prextra_discount_amount(); }catch(Exception){}try {Prnetamount_before_vat(); }catch(Exception){}try {Prcur_discount_amount(); }catch(Exception){}try {Prduedate(); }catch(Exception){}try {Prdiscount_amount(); }catch(Exception){}try {Prprevoius_discount_amount(); }catch(Exception){}try {Pramount(); }catch(Exception){}try {Prcur_vat_amount(); }catch(Exception){}try {Prcur_netamount_before_vat(); }catch(Exception){}try {Prvat_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.quantity'){PrMaterialItemPrMaterialItemnetamount_after_vat();Prnetamount_after_vat();Prcur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){PrMaterialItemPrMaterialItemnetamount_after_vat();Prnetamount_after_vat();Prcur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Prcur_vat_amount();Prvat_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Prcur_amount();Pramount();}if(field == 'updateMaster.txDate'){Prduedate();}if(field == 'updateMaster.exchange_rate'){Prcur_vat_amount();Prcur_discount_amount();Prcur_amount();Prcur_netamount_before_vat();Prcur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Prcur_discount_amount();Prdiscount_amount();}if(field == 'updateMaster.credit_term'){Prduedate();}if(field == 'DeleteItemFormDistributecostcenterItem.distribute_value'){PrDistributecostcenterItemPrDistributecostcenterItemdistribute_amount();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Prcur_netamount_before_vat();Prnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Prprevoius_discount_amount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){PrMaterialItemPrMaterialItemnetamount_after_vat();Prnetamount_after_vat();Prcur_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Prextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){PrMaterialItemPrMaterialItemnetamount_after_vat();Prnetamount_after_vat();Prcur_netamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDistributecostcenterItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.vat_type') {
  PrMaterialItemPrMaterialItemvat_typeconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PrMaterialItemPrMaterialItemvat_typeconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PrMaterialItemPrMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){PrMaterialItemPrMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){PrMaterialItemPrMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){PrMaterialItemPrMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){PrMaterialItemPrMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.vat_type') {
  PrMaterialItemPrMaterialItemvat_typeconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
PrMaterialItemPrMaterialItemvat_typeconstrain();/*validate*/}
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {PrDistributecostcenterItemPrDistributecostcenterItemdistribute_amount(); }catch(Exception){}}if(field == 'updateMaster.distribute_value'){PrDistributecostcenterItemPrDistributecostcenterItemdistribute_amount();} 
 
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
business-documents type=Pr
  standard
    states
    task-list
  business-document name=Pr type=Pr version=1
    validation enable=true end-date=unbound start-date=21/03/2014 suspend=false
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
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=approve_status process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.pr.pr.PrHistoryItemModel name=HistoryItem
        attributes class-name=red.inf.pr.pr.PrSubContractGRItemModel name=SubContractGRItem
        attributes class-name=red.inf.pr.pr.PrSubContractGIItemModel name=SubContractGIItem
    states
    hidden
      attribute-member data-type=red.inf.pr.pr.PrModel
        attribute hiddentype=hide name=internal_refdoctype
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pr.pr.PrDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pr.pr.PrPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pr.pr.PrPistatusItemModel name=PistatusItem
        attributes class-name=red.inf.pr.pr.PrDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pr.pr.PrDistributeinternalorderItemModel name=DistributeinternalorderItem
        attributes class-name=red.inf.pr.pr.PrAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.pr.pr.PrModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=businesspartnerCode data-type=java.lang.String default-value=000 isGroup=false
  business-document name=PR type=PR version=1
    validation enable=true end-date=unbound start-date=21/03/2014 suspend=false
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
      init-attribute-member data-type=red.inf.pr.pr.PrModel
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_PR
    init-value
      init-attribute-member
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.pr.pr.PrSerialNumberItemModel name=SerialNumberItem
          attribute data-type=java.lang.String name=status_SerialNumber process-expression=1
        attributes class-name=red.inf.pr.pr.PrDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pr.pr.PrPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pr.pr.PrPistatusItemModel name=PistatusItem
        attributes class-name=red.inf.pr.pr.PrDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pr.pr.PrAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.pr.pr.PrModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pr.pr.PrSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.pr.pr.PrDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pr.pr.PrPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pr.pr.PrPistatusItemModel name=PistatusItem
        attributes class-name=red.inf.pr.pr.PrDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pr.pr.PrGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.pr.pr.PrAttachItemModel name=AttachItem
  business-document name=PR001 type=PR001 version=1
    validation enable=true end-date=unbound start-date=21/03/2014 suspend=false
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
      attribute-member data-type=red.inf.pr.pr.PrModel
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=status
        attributes class-name=red.inf.pr.pr.PrApproveItemModel name=ApproveItem
    init-attribute
      init-attribute-member data-type=red.inf.pr.pr.PrModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchcode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchname")
        attribute data-to=employeeCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=employeeName data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
  business-document name=PR001_DRAFT type=PR001_DRAFT version=1
    validation enable=true end-date=unbound start-date=21/03/2014 suspend=false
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
      attribute-member data-type=red.inf.pr.pr.PrModel
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=status
        attributes class-name=red.inf.pr.pr.PrApproveItemModel name=ApproveItem
    init-attribute
      init-attribute-member data-type=red.inf.pr.pr.PrModel
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchcode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchname")
        attribute data-to=employeeCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=employeeName data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
  business-document name=QPR type=QPR version=1
    validation enable=true end-date=unbound start-date=21/03/2014 suspend=false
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
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.pr.pr.PrSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.pr.pr.PrDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pr.pr.PrPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pr.pr.PrPistatusItemModel name=PistatusItem
        attributes class-name=red.inf.pr.pr.PrDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pr.pr.PrGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.pr.pr.PrAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.pr.pr.PrModel
        attribute data-to=user_define_status data-type=java.lang.String isGroup=false process-expression="n"
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QPR-01"
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QPR-01"
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        predefine-mappings
          predefine-mapping ⇒ QPR_P_001_InitialPr
    states
    hidden
      attribute-member data-type=red.inf.pr.pr.PrModel
        attributes class-name=red.inf.pr.pr.PrMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.pr.pr.PrSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.pr.pr.PrDeliveryItemModel name=DeliveryItem
        attributes class-name=red.inf.pr.pr.PrPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.pr.pr.PrPistatusItemModel name=PistatusItem
        attributes class-name=red.inf.pr.pr.PrDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.pr.pr.PrGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.pr.pr.PrAttachItemModel name=AttachItem
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Pr_Exchangerate.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attribute data-type=java.sql.Date name=txDate process-expression=  value-type=formula
      attribute data-type=java.lang.String name=currencyCode value-type=formula
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pr.pr.PrSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.pr.pr.PrHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.pr.pr.PrSubContractGRItemModel fill-type=append name=SubContractGRItem
  get
    attribute-member data-type=red.inf.pr.pr.PrModel lookup=$F.{"ExchangerateFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format(LASTWORKINGDATE($F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("holidayItem"),"holiday",DATE_SUB(TODATE($P.{"txDate"}),1),$F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("saturday"),$F.{"HolidaycalendarFacade",((TODATE($P.{"txDate"}).getYear()+1900)+"")}.getProperty("sunday")))}
      attribute data-type=java.lang.Double name=exchangerate process-expression=$RESULT.getProperty("ExchangeRateItem[currencyCode="+$P.{"currencyCode"}+"]")==null?-1:$RESULT.getProperty("ExchangeRateItem[currencyCode="+$P.{"currencyCode"}+"]").getProperty("sellingrate") value-type=formula
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pr.pr.PrSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.pr.pr.PrHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.pr.pr.PrSubContractGRItemModel fill-type=append name=SubContractGRItem
```

### Pr_MaterialInitial.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pr.pr.PrSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.pr.pr.PrHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
        attribute data-type=java.lang.String name=materialCode process-expression=  value-type=formula
      attributes class-name=red.inf.pr.pr.PrSubContractGRItemModel fill-type=append name=SubContractGRItem
  get
    attribute-member data-type=red.inf.pr.pr.PrModel lookup=lookup(MaterialFacade,$P.{"materialCode"})
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pr.pr.PrSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.pr.pr.PrHistoryItemModel fill-type=append name=HistoryItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=replace name=MaterialItem
        attribute data-type=java.lang.String name=info_record process-expression=$RESULT.getProperty("do_purchaseinforecord") value-type=formula
        attribute data-type=java.lang.Double default-value=1 name=exchangerate value-type=const
        attribute data-type=java.lang.String default-value=Y name=fixrate value-type=const
        attribute data-type=java.lang.String name=materialtypeCode process-expression=$RESULT.getProperty("materialtypeCode") value-type=formula
        attribute data-type=java.lang.String name=materialtypeName process-expression=$RESULT.getProperty("materialtypeName") value-type=formula
        attribute data-type=java.lang.String name=handling_unitCode process-expression=$RESULT.getProperty("baseunitCode") value-type=formula
        attribute data-type=java.lang.String name=handling_unitName process-expression=$RESULT.getProperty("baseunitName") value-type=formula
      attributes class-name=red.inf.pr.pr.PrSubContractGRItemModel fill-type=append name=SubContractGRItem
```

### Pr_Projectno.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attributes class-name=red.inf.pr.pr.PrPistatusItemModel fill-type=append name=PistatusItem
      attributes class-name=red.inf.pr.pr.PrAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
  get
    attribute-member data-type=red.inf.pr.pr.PrModel lookup=QUERYDATA("select txno from jobformjobform where status= 'active' order by txno","")
      attribute data-type=java.lang.String name=projectno process-expression=$RESULT.{"txno"} value-type=formula
      attributes class-name=red.inf.pr.pr.PrPistatusItemModel fill-type=append name=PistatusItem
      attributes class-name=red.inf.pr.pr.PrAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
```

### Pr_VendorList.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attributes class-name=red.inf.pr.pr.PrServiceItemModel fill-type=append name=ServiceItem
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pr.pr.PrSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.pr.pr.PrShippingItemModel fill-type=append name=ShippingItem
      attributes class-name=red.inf.pr.pr.PrVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
        attribute data-type=java.lang.String name=materialtypeCode process-expression= 
      attributes class-name=red.inf.pr.pr.PrSubContractGRItemModel fill-type=append name=SubContractGRItem
      attributes class-name=red.inf.pr.pr.PrUsedQuantityHistoryItemModel fill-type=append name=UsedQuantityHistoryItem
  get
    attribute-member data-type=red.inf.pr.pr.PrModel
      attributes class-name=red.inf.pr.pr.PrServiceItemModel fill-type=append name=ServiceItem
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrPrintItemModel fill-type=append name=PrintItem
      attributes class-name=red.inf.pr.pr.PrSubContractGIItemModel fill-type=append name=SubContractGIItem
      attributes class-name=red.inf.pr.pr.PrShippingItemModel fill-type=append name=ShippingItem
      attributes class-name=red.inf.pr.pr.PrVatItemModel fill-type=append name=VatItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
      attributes class-name=red.inf.pr.pr.PrSubContractGRItemModel fill-type=append name=SubContractGRItem
      attributes class-name=red.inf.pr.pr.PrUsedQuantityHistoryItemModel fill-type=append name=UsedQuantityHistoryItem
```

### Pr_init_Branch.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
  get
    attribute-member data-type=red.inf.pr.pr.PrModel
      attribute data-type=java.lang.String default-value=555 name=remark value-type=const
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
```

### Pr_init_Marketlist.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attribute data-type=java.lang.String name=warehouseCode value-type=const
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
  get
    attribute-member data-type=red.inf.pr.pr.PrModel lookup=QUERYDATA("select code , name from marketlistmarketlist where warehousecode = '"+$P.{"warehouseCode"}+"' ","")
      attribute data-type=java.lang.String name=marketlistCode process-expression=$RESULT.getProperty("code") value-type=formula
      attribute data-type=java.lang.String name=marketlistName process-expression=$RESULT.getProperty("name") value-type=formula
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
```

### Pr_init_Warehouse.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attribute data-type=java.lang.String name=branchCode value-type=const
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
  get
    attribute-member data-type=red.inf.pr.pr.PrModel lookup=QUERYDATA("select code , name from warehousewarehouse where branchcode = '"+$P.{"branchCode"}+"' ","")
      attribute data-type=java.lang.String name=warehouseCode process-expression=$RESULT.getProperty("code") value-type=formula
      attribute data-type=java.lang.String name=warehouseName process-expression=$RESULT.getProperty("name") value-type=formula
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
```

### Pr_unitofmeasure.xml

```
lookup name=Pr
  sent
    attribute-member data-type=red.inf.pr.pr.PrModel
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
        attribute data-type=java.lang.String name=materialCode value-type=const
  get
    attribute-member data-type=red.inf.pr.pr.PrModel lookup=QUERYDATA("select distinct uomcode, uomname from ( (select if(e.code is null,f.code,e.code) as uomcode, if(e.name is null,f.name,e.name) as uomname from materialmaterial a left join unitofmeasureunitofmeasure f on a.baseunitid=f.id left join materialmaterialunitofmeasuregroupitem b on a.id=b.materialid left join unitofmeasuregroupunitofmeasuregroup c on b.unitofmeasuregroupid=c.id left join unitofmeasuregroupunitofmeasuregroupunitofmeasureitem d on c.id=d.unitofmeasuregroupid left join unitofmeasureunitofmeasure e on d.unitofmeasureid=e.id where (c.lockstatus is null or c.lockstatus<>'cancel') and a.code='') union (select c.code as uomcode, c.name as uomname from materialmaterial a left join materialmaterialunitofmeasureitem b on a.id=b.materialid left join unitofmeasureunitofmeasure c on b.unitofmeasureid=c.id where (c.lockstatus is null or c.lockstatus<>'cancel') and a.code='"+$P.{"materialCode"}+"') union (select b.code as uomcode, b.name as uomname from materialmaterial a left join unitofmeasureunitofmeasure b on a.base_cost_unitid=b.id where (b.lockstatus is null or b.lockstatus<>'cancel') and a.code='"+$P.{"materialCode"}+"') ) material_uom where uomcode is not null order by uomcode, uomname", "")
      attributes class-name=red.inf.pr.pr.PrApproveItemModel fill-type=append name=ApproveItem
      attributes class-name=red.inf.pr.pr.PrMaterialItemModel fill-type=append name=MaterialItem
        attribute data-type=java.lang.String name=order_unitCode process-expression=$RESULT.getProperty("uomcode") value-type=formula
        attribute data-type=java.lang.String name=order_unitName process-expression=$RESULT.getProperty("uomname") value-type=formula
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_65_08_Update_AdjustVat_PR`, `GEN_PC_FTP_001_UpdatePr_By_AllPi`, `GEN_PC_INITIAL_PR`, `GEN_PC_M_PR_Approve_Role`, `GEN_PC_PR_UPDATE_AFTER_CREATE`, `GEN_PC_P_Delete_Pr_UnApproveStatus`, `GEN_PC_P_PR_001_SET_INITIAL_STATUS_ITEM_PR`, `GEN_PC_P_PR_003_APPROVE_TIME_PR`, `GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR`, `GEN_PC_P_PR_005_SET_STATUS_3_ITEM_PR`, `GEN_PC_P_PR_011_SET_STATUS_1_ITEM_PR`, `GEN_PC_P_Recal_Pr_Standard`, `GEN_PC_P_Update_PrMatchItem_ApproveStatus`, `GEN_PC_Pr_Init_PistatusItem`, `GEN_PC_Pr_Update_MaterialItem_reference`, `GEN_PC_Pr_Update_PistatusItem`, `GEN_PC_Pr_Update_approveAmount`, `GEN_PC_UPDATE_PR_CANCEL_PR`, `GEN_PC_UPDATE_PR_Sumvalue`, `GEN_PC_Update_PR_materialItem_approve_status`, `QPO_P_003_Update_Outstanding_PR`, `QPO_P_004_Revert_Outstanding_PR`, `QPR_P_001_InitialPr`, `Update_PR_After_deleteUnapprove`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/pr/form/pr/pr/prpr_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  prpr A , employeeemployee C, purchasegrouppurchasegroup B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.PURCHASE_PERSONID = C.ID AND  A.PURCHASEGROUPID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/pr/form/pr/pr/prpr_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prpr_L.jrxml`

### `WEB-INF/jsp/pr/form/pr/pr/prprapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.prID  FROM  prprapproveitem A , employeeemployee B WHERE  A.APPROVE_BYID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/form/pr/pr/prprapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prprapproveitem_L.jrxml`

### `WEB-INF/jsp/pr/form/pr/pr/prprhistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.prID  FROM  prprhistoryitem A  WHERE PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/form/pr/pr/prprhistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prprhistoryitem_L.jrxml`

### `WEB-INF/jsp/pr/form/pr/pr/prprmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.prID  FROM  prprmaterialitem A , businesspartnerbusinesspartner M, warehousewarehouse D, batchprofilebatchprofile I, materialmaterial B, purchasegrouppurchasegroup F, currencycurrency L, unitofmeasureunitofmeasure C, materialtypematerialtype E, departmentdepartment G, serialprofileserialprofile H, unitofmeasureunitofmeasure K, serialprofileserialprofile J, businesspartnerbusinesspartner N WHERE  A.WAREHOUSEID = D.ID AND  A.HANDLING_UNITID = K.ID AND  A.REQUISITIONERID = H.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.CURRENCYID = L.ID AND  A.REQUISITION_DEPARTMENTID = G.ID AND  A.BATCHPROFILEID = I.ID AND  A.VENDORID = M.ID AND  A.PURCHASEGROUPID = F.ID AND  A.SERIALPROFILEID = J.ID AND  A.PAYEEID = N.ID AND  A.MATERIALTYPEID = E.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/form/pr/pr/prprmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prprmaterialitem_L.jrxml`

### `WEB-INF/jsp/pr/form/pr/pr/prprprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.prID  FROM  prprprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/form/pr/pr/prprprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prprprintitem_L.jrxml`

### `WEB-INF/jsp/pr/form/pr/pr/prprsubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.prID  FROM  prprsubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/form/pr/pr/prprsubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prprsubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/pr/form/pr/pr/prprsubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.prID  FROM  prprsubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/form/pr/pr/prprsubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prprsubcontractgritem_L.jrxml`

### `WEB-INF/jsp/pr/report/pr/pr/prpr_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prpr_L.jrxml`

### `WEB-INF/jsp/pr/report/pr/pr/prpr_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/pr/form/pr/pr/prpr_L.jrxml`

### `WEB-INF/jsp/pr/report/pr/pr/prprapproveitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PRID  FROM  prprapproveitem A , employeeemployee B WHERE  A.APPROVE_BYID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/report/pr/pr/prprapproveitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/report/pr/pr/prprapproveitem_L.jrxml`

### `WEB-INF/jsp/pr/report/pr/pr/prprhistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PRID  FROM  prprhistoryitem A  WHERE PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/report/pr/pr/prprhistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/report/pr/pr/prprhistoryitem_L.jrxml`

### `WEB-INF/jsp/pr/report/pr/pr/prprprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PRID  FROM  prprprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/report/pr/pr/prprprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/report/pr/pr/prprprintitem_L.jrxml`

### `WEB-INF/jsp/pr/report/pr/pr/prprsubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PRID  FROM  prprsubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/report/pr/pr/prprsubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/report/pr/pr/prprsubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/pr/report/pr/pr/prprsubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PRID  FROM  prprsubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND PRID=$P{masterid}
```

### `WEB-INF/jsp/pr/report/pr/pr/prprsubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/pr/report/pr/pr/prprsubcontractgritem_L.jrxml`

