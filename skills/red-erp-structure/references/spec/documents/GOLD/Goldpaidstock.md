# Goldpaidstock — Gold Paid Stock / Gold Paid Stock

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GoldpaidstockFacade |
| โมดูล | GOLD |
| ตารางหลัก | `goldpaidstockgoldpaidstock` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | GPS,Goldpaidstock |
| ใช้ใน BP | GEN_GOLDX_001_GPS |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `goldpaidstockgoldpaidstock` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| pos_variablegroupsave | String | varchar(64) | NO |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(64) | NO |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | textNumber2p |  |  |
| cost_company | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนบริษัท / cost_company | textNumber2p |  |  |
| diff_cost | Double | decimal(21,5) | NO | 0.00000 |  | กำไรขาดทุน / diff_cost | textNumber2p |  |  |
| policy_price_customer | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อจากลูกค้า / policy_price_customer | textNumber2p |  |  |
| policy_price_company | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนบริษัท / policy_price_company | textNumber2p |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสมาคม / policy_price | textNumber2p |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทงานเอกสาร / document_categoryCode | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทงานเอกสาร / document_categoryName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE goldpaidstockgoldpaidstock_UIL(TXNO
)

### GoldpaidstockItem — `goldpaidstockgoldpaidstockgoldpaidstockitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาสินค้า / price_per_unit | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | textNumber2p |  |  |
| cost_company | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนบริษัท / cost_company | textNumber2p |  |  |
| diff_cost | Double | decimal(21,5) | NO | 0.00000 |  | กำไรขาดทุน / diff_cost | textNumber2p |  |  |
| policy_price_customer | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อจากลูกค้า / policy_price_customer | textNumber2p |  |  |
| policy_price_company | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนบริษัท / policy_price_company | textNumber2p |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสมาคม / policy_price | textNumber2p |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| memberCode | String | varchar(64) | NO |  |  | สมาชิก / member | labelText |  |  |
| memberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GOLDPAIDSTOCKID` decimal(10,0)

index: UNIQUE GOLDPAIDSTOCK_UIL(GOLDPAIDSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(GOLDPAIDSTOCKID
,DETAILORDERNO
)

### AttachItem — `goldpaidstockgoldpaidstockattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GOLDPAIDSTOCKID` decimal(10,0)

index: UNIQUE GOLDPAIDSTOCK_UIL(GOLDPAIDSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(GOLDPAIDSTOCKID
,DETAILORDERNO
)

### MaterialItem — `goldpaidstockgoldpaidstockmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่ส่ง / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาสินค้า / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิรวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| promotion_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดโปรโมชั่น / promotion_discount | eba_labelNumber2pR |  |  |
| promotion_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดโปรโมชั่นท้ายบิล / promotion_extra_discount | eba_labelNumber2pR |  |  |
| policy_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสมาคม / policy_price | textNumber2p |  |  |
| policy_discount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดตามนโยบาย / policy_discount | eba_labelNumber2pR |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา Reference / reference_price | eba_labelNumber2pR |  |  |
| price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคามาตรฐาน / price_reference | labelText |  |  |
| discount_reference | String | varchar(64) | NO |  |  | อ้างอิงส่วนลดมาตรฐาน / discount_reference | labelText |  |  |
| reference_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาอ้างอิง / reference_price_reference | labelText |  |  |
| tag_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาป้าย / tag_price | eba_labelNumber2pR |  |  |
| tag_price_reference | String | varchar(64) | NO |  |  | อ้างอิงราคาป้าย / tag_price_reference | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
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
| cn_status | Integer | decimal(10,0) | NO | 0 |  | สถานะออกลดหนี้ / cn_status | eba_labelNumberR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| selling_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายสำหรับคำนวณภาษี / selling_base_price | eba_labelNumber2pR |  |  |
| redemption_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคารับซื้อคืนสำหรับคำนวณภาษี / purchase_base_price | eba_labelNumber2pR |  |  |
| reference_base_price | String | varchar(64) | NO |  |  | เลขที่อ้างอิงราคาสำหรับคำนวณภาษี / reference_base_price | labelText |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | labelText |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| ref_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ref_materialCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / ref_material | labelText |  |  |
| ref_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | Promotion / promotion | labelText |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialconditionCode | String | varchar(64) | NO |  |  | รายการ special condition / specialcondition | labelText |  |  |
| specialconditionName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GOLDPAIDSTOCKID` decimal(10,0)

index: UNIQUE GOLDPAIDSTOCK_UIL(GOLDPAIDSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(GOLDPAIDSTOCKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Goldpaidstockdiff_cost(){_setValue_From_Field('diff_cost', _get_Round_Number(_get_Summation_Field('diff_cost','DeleteItemFormGoldsavingItem')));}

/*calculate*/function Goldpaidstockamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormGoldsavingItem')));}

/*calculate*/function Goldpaidstockpolicy_price_company(){_setValue_From_Field('policy_price_company', _get_Round_Number(_get_Summation_Field('policy_price_company','DeleteItemFormGoldsavingItem')));}

/*calculate*/function Goldpaidstockcost_amount(){_setValue_From_Field('cost_amount', _get_Round_Number(_get_Summation_Field('cost_amount','DeleteItemFormGoldsavingItem')));}

/*calculate*/function Goldpaidstockpolicy_price(){_setValue_From_Field('policy_price', _get_Round_Number(_get_Summation_Field('policy_price','DeleteItemFormGoldsavingItem')));}

/*calculate*/function Goldpaidstockcost_company(){_setValue_From_Field('cost_company', _get_Round_Number(_get_Summation_Field('cost_company','DeleteItemFormGoldsavingItem')));}

/*calculate*/function Goldpaidstockpolicy_price_customer(){_setValue_From_Field('policy_price_customer', _get_Round_Number(_get_Summation_Field('policy_price_customer','DeleteItemFormGoldsavingItem')));}

/*constrain*/function GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemamountconstrain(){
try {
 if((_getValue_From_Field('amount')*1.0)>0){
  removeConstrainError('GoldpaidstockItem.amount','($amount$*1.0)>0');
 }else{
  addConstrainError('GoldpaidstockItem.amount','($amount$*1.0)>0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*constrain*/function GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemweightconstrain(){
try {
 if((_getValue_From_Field('weight')*1.0)>0){
  removeConstrainError('GoldpaidstockItem.weight','($weight$*1.0)>0');
 }else{
  addConstrainError('GoldpaidstockItem.weight','($weight$*1.0)>0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*calculate*/function GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Goldpaidstockpolicy_price_customer(); }catch(Exception){}try {Goldpaidstockdiff_cost(); }catch(Exception){}try {Goldpaidstockcost_company(); }catch(Exception){}try {Goldpaidstockpolicy_price(); }catch(Exception){}try {Goldpaidstockcost_amount(); }catch(Exception){}try {Goldpaidstockamount(); }catch(Exception){}try {GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat(); }catch(Exception){}try {Goldpaidstockpolicy_price_company(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormGoldsavingItem.policy_price_company'){Goldpaidstockpolicy_price_company();}if(field == 'DeleteItemFormGoldsavingItem.policy_price'){Goldpaidstockpolicy_price();}if(field == 'DeleteItemFormGoldsavingItem.diff_cost'){Goldpaidstockdiff_cost();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormGoldsavingItem.policy_price_customer'){Goldpaidstockpolicy_price_customer();}if(field == 'DeleteItemFormMaterialItem.discount_value'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormGoldsavingItem.cost_company'){Goldpaidstockcost_company();}if(field == 'DeleteItemFormGoldsavingItem.amount'){Goldpaidstockamount();}if(field == 'DeleteItemFormGoldsavingItem.cost_amount'){Goldpaidstockcost_amount();} 
 
 try { flushAllField('DeleteItemFormGoldsavingItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGoldsavingItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormGoldpaidstockItem.amount') {
  GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemamountconstrain();
}if(field == 'DeleteItemFormGoldpaidstockItem.weight') {
  GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemweightconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemamountconstrain();/*validate*/GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemweightconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('DeleteItemFormGoldsavingItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGoldsavingItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.amount') {
  GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemamountconstrain();
}if(field == 'updateMaster.weight') {
  GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemweightconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemamountconstrain();/*validate*/GoldpaidstockGoldpaidstockItemGoldpaidstockGoldpaidstockItemweightconstrain();/*validate*/}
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){GoldpaidstockMaterialItemGoldpaidstockMaterialItemnetamount_after_vat();} 
 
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
business-documents type=Goldpaidstock
  standard
    states
    task-list
  business-document name=Goldpaidstock type=Goldpaidstock version=1
    states
    validation enable=true end-date=unbound start-date=15/02/2024 suspend=false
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
  business-document name=GPS type=GPS version=1
    states
    validation enable=true end-date=unbound start-date=15/02/2024 suspend=false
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
  business-document name=GPS type=GPS version=1
    states
    validation enable=true end-date=unbound start-date=15/02/2024 suspend=false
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

`F_19_12_01_GX_OB_CREATE_GPS`, `F_19_12_01_GX_OB_CREATE_GPS_Revert`, `F_19_12_01_GX_OB_Update_GPS_AfterCreate`, `F_19_12_01_GX_RV_CREATE_GPS_Revert`, `F_19_12_01_GX_Update_GPS_AfterCreate`, `GEN_GGW_WEBHOOK_GPS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

