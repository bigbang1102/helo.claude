# Materialrequisition — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | MaterialrequisitionFacade |
| โมดูล | MM |
| ตารางหลัก | `materialrequisitionmaterialrequisition` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | MR,Materialrequisition |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `materialrequisitionmaterialrequisition` (UAT ~0 แถว)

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
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| businesspartner_taxid | String | varchar(64) | YES |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text | Y |  |
| businesspartner_vatbranch | String | varchar(64) | YES |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text | Y |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_type | String | varchar(64) | YES |  |  | ประเภทลูกค้า / businesspartner_type | text | Y |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้าตามใบกำกับภาษี / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้าตามใบกำกับภาษี / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text | Y |  |
| outletName | String | varchar(64) | NO |  |  |  |  | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| present_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| present_toCode | String | varchar(64) | NO |  |  | เสนอ / present_to | text |  |  |
| present_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | text | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสลูกค้าตามใบกำกับภาษี / vat_businesspartnerCode | labelTextL |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อลูกค้าตามใบกำกับภาษี / vat_businesspartnerName | labelTextL |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE materialrequisitionmaterialrequisition_UIL(TXNO
)

### MaterialItem — `materialrequisitionmaterialrequisitionmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่ส่ง / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| delivery_unit_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่รับตามหน่วยstock / delivery_unit_amount | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่ส่ง / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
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
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้า / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALREQUISITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIALREQUISITION_UIL(MATERIALREQUISITIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALREQUISITIONID
,DETAILORDERNO
)

### AttachItem — `materialrequisitionmaterialrequisitionattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALREQUISITIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIALREQUISITION_UIL(MATERIALREQUISITIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALREQUISITIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Materialrequisitionextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Materialrequisitionamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Materialrequisitionvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Materialrequisitionduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Materialrequisitiondiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Materialrequisitionnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Materialrequisitionprevoius_discount_amount(){_setValue_From_Field('prevoius_discount_amount', _get_Round_Number(_get_Summation_Field('prevoius_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Materialrequisitionnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Materialrequisitiondiscount_amount(); }catch(Exception){}try {Materialrequisitionprevoius_discount_amount(); }catch(Exception){}try {Materialrequisitionamount(); }catch(Exception){}try {Materialrequisitionnetamount_before_vat(); }catch(Exception){}try {MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat(); }catch(Exception){}try {Materialrequisitionvat_amount(); }catch(Exception){}try {Materialrequisitionextra_discount_amount(); }catch(Exception){}try {Materialrequisitionduedate(); }catch(Exception){}try {Materialrequisitionnetamount_after_vat(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();Materialrequisitionnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();Materialrequisitionnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Materialrequisitionvat_amount();}if(field == 'DeleteItemFormMaterialItem.prevoius_discount_amount'){Materialrequisitionprevoius_discount_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Materialrequisitionamount();}if(field == 'updateMaster.txDate'){Materialrequisitionduedate();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();Materialrequisitionnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Materialrequisitionextra_discount_amount();}if(field == 'updateMaster.credit_term'){Materialrequisitionduedate();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Materialrequisitiondiscount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();Materialrequisitionnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Materialrequisitionnetamount_before_vat();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){MaterialrequisitionMaterialItemMaterialrequisitionMaterialItemnetamount_after_vat();} 
 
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
business-documents type=Materialrequisition
  standard
    states
    task-list
  business-document name=Materialrequisition type=Materialrequisition version=1
    states
    validation enable=true end-date=unbound start-date=29/11/2021 suspend=false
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
  business-document name=MR type=MR version=1
    states
    validation enable=true end-date=unbound start-date=29/11/2021 suspend=false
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
      init-attribute-member data-type=red.inf.materialrequisition.materialrequisition.MaterialrequisitionModel
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="Y"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
    init-attribute
      init-attribute-member businessdocument-from=WR data-type=red.inf.materialrequisition.materialrequisition.MaterialrequisitionModel documenttype-from=Workrequest inittype=one2one item-from=Master
        attribute data-from=refDocNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "MR" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "MR" , $M.{"document_categoryCode"})
        init-attribute-display
          attribute caption=เลขที่ใบซ่อม fieldname=txNo
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=ชื่อจุดขาย fieldname=outletName
          attributes name=MaterialItem
            attribute caption=รายการ fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=จำนวนเงินสุทธิ fieldname=netamount_after_vat
    init-value
      init-attribute-member
        attributes class-name=red.inf.materialrequisition.materialrequisition.MaterialrequisitionMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=stocktypeCode process-expression=Non stock Item
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.materialrequisition.materialrequisition.MaterialrequisitionAttachItemModel name=AttachItem
```

