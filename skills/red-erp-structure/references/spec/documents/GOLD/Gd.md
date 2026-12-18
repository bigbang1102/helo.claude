# Gd — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GdFacade |
| โมดูล | GOLD |
| ตารางหลัก | `gdgd` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | GD,Gd |
| ใช้ใน BP | TRADE_MM_001_GD |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `gdgd` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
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
| contact_addressbook_name | String | varchar(64) | YES |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text | Y |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสผู้ขายประจำ / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อผู้ขายประจำ / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขาย / vat_businesspartner | text | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | สถานที่รับสินค้า / deliveryplace | text |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทงานเอกสาร / document_categoryCode | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทงานเอกสาร / document_categoryName | labelTextL | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงานขอซื้อ / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp, `EXPORT_TIMESTAMP` timestamp, `EXPORT_STATUS` char(1), `SEND_STATUS` char(1)

index: UNIQUE PRIMARY(ID
) · UNIQUE gdgd_UIL(TXNO
)

### MaterialItem — `gdgdmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่รับ / quantity | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| costing_model | String | varchar(64) | NO |  |  | วิธีการคิดต้นทุน / costing_model | labelText |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Standard cost per unit / st_cost_per_unit | eba_labelNumber5pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber5pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber5pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| ma_cost_storage_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost Stroage per unit / ma_cost_storage_per_unit | eba_labelNumber5pR |  |  |
| cost_storage_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย(Storage) / cost_storage_per_unit | eba_labelNumber5pR |  |  |
| cost_storage_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Storage) / cost_storage_amount | eba_labelNumber2pR |  |  |
| base_cost_storage_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน(Storage) / base_cost_storage_price | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| po_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย PO / po_cost_per_unit | eba_labelNumber2pR |  |  |
| po_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุน PO / po_cost_amount | eba_labelNumber2pR |  |  |
| withdraw_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเบิก / withdraw_unit | eba_labelNumber2pR |  |  |
| sell_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนขาย / sell_unit | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL | Y |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทการเคลื่อนไหว / stocktype | labelText | Y |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText | Y |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GD_UIL(GDID
,DETAILORDERNO
) · UNIQUE PRIMARY(GDID
,DETAILORDERNO
)

### AttachItem — `gdgdattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GDID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GD_UIL(GDID
,DETAILORDERNO
) · UNIQUE PRIMARY(GDID
,DETAILORDERNO
)

### DistributecostcenterItem — `gdgddistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | (ไม่มีคอลัมน์) |  |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| cost_ratio | Double | (ไม่มีคอลัมน์) |  |  |  | Cost Ratio / cost_ratio | eba_labelNumber2pR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterviewID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterviewCode | String | (ไม่มีคอลัมน์) |  |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenterhierarchy1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterCode | String | (ไม่มีคอลัมน์) |  |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GDID` decimal(10,0), `REFITEMDETAILORDERNO` decimal(10,0), `PROFIT_RATIO` decimal(21,5), `PROFITCENTERHIERARCHY1ID` decimal(10,0), `PROFITCENTERHIERARCHY1CODE` varchar(64), `PROFITCENTERHIERARCHY1NAME` varchar(64), `PROFITCENTERVIEWID` decimal(10,0), `PROFITCENTERVIEWCODE` varchar(64), `PROFITCENTERVIEWNAME` varchar(64), `PROFITCENTERID` decimal(10,0), `PROFITCENTERCODE` varchar(64), `PROFITCENTERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GD_UIL(GDID
,DETAILORDERNO
) · UNIQUE PRIMARY(GDID
,DETAILORDERNO
)

### DistributeprofitcenterItem — `gdgddistributeprofitcenteritem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refitemdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refitemdetailorderno | eba_labelNumberR |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ / remark | labelText |  |  |
| profit_ratio | Double | (ไม่มีคอลัมน์) |  |  |  | Profit Ratio / profit_ratio | eba_labelNumber2pR |  |  |
| profitcenterviewID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterviewCode | String | (ไม่มีคอลัมน์) |  |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterCode | String | (ไม่มีคอลัมน์) |  |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| profitcenterhierarchy1Code | String | (ไม่มีคอลัมน์) |  |  |  | profitcenter 1 / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function GdMaterialItemGdMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function GdMaterialItemGdMaterialItemquantityconstrain(){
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {GdMaterialItemGdMaterialItemnetamount_after_vat(); }catch(Exception){}try {Gdextra_discount_amount(); }catch(Exception){}try {Gdnetamount_before_vat(); }catch(Exception){}try {Gdnetamount_after_vat(); }catch(Exception){}try {Gddiscount_amount(); }catch(Exception){}try {Gdamount(); }catch(Exception){}try {Gdvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Gdnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){GdMaterialItemGdMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){GdMaterialItemGdMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Gdvat_amount();Gdnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.amount'){Gdamount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){GdMaterialItemGdMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Gdextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Gddiscount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){GdMaterialItemGdMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Gdnetamount_before_vat();Gdnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.quantity') {
  GdMaterialItemGdMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GdMaterialItemGdMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*calculate*/function Gdextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Gdamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Gdvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Gddiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Gdnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Gdnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GdMaterialItemGdMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){GdMaterialItemGdMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){GdMaterialItemGdMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){GdMaterialItemGdMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){GdMaterialItemGdMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  GdMaterialItemGdMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GdMaterialItemGdMaterialItemquantityconstrain();/*validate*/}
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
business-documents type=Gd
  standard
    states
    task-list
  business-document name=Gd type=Gd version=1
    states
    validation enable=true end-date=unbound start-date=21/07/2020 suspend=false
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
  business-document name=GD type=GD version=1
    validation enable=true end-date=unbound start-date=21/07/2020 suspend=false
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
      init-attribute-member data-type=red.inf.gd.gd.GdModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GD
    init-value
      init-attribute-member
        attributes class-name=red.inf.gd.gd.GdMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.gd.gd.GdAttachItemModel name=AttachItem
        attributes class-name=red.inf.gd.gd.GdDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.gd.gd.GdDistributeprofitcenterItemModel name=DistributeprofitcenterItem
    states
    hidden
      attribute-member data-type=red.inf.gd.gd.GdModel
        attributes class-name=red.inf.gd.gd.GdMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=itemcategoryID
          attribute hiddentype=hide name=itemcategoryCode
          attribute hiddentype=hide name=itemcategoryName
          attribute hiddentype=hide name=serialnumberID
          attribute hiddentype=hide name=serialnumberCode
          attribute hiddentype=hide name=serialnumberName
        attributes class-name=red.inf.gd.gd.GdAttachItemModel name=AttachItem
        attributes class-name=red.inf.gd.gd.GdDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.gd.gd.GdDistributeprofitcenterItemModel name=DistributeprofitcenterItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_GD`, `Undo_Update_GD_By_GI`, `Update_GD_By_GI`, `Update_GD_Header`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

