# Quotationquick — สร้างเอกสาร QT / สร้างเอกสาร QT

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | QuotationquickFacade |
| โมดูล | CRM |
| ตารางหลัก | `quotationquickquotationquick` (UAT ~4 แถว) |
| รุ่นย่อย (businessdocumentextend) | QQT,Quotationquick |
| ใช้ใน BP | QUICK_SD_001_QUOTATION_NEW |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `quotationquickquotationquick` (UAT ~4 แถว)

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
| confirmTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| user_define_status | String | varchar(20) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(20) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| businesspartner_name | String | varchar(150) | NO |  |  | ชื่อคู่ค้า / businesspartner_name | text |  |  |
| contract_number | String | varchar(50) | NO |  |  | เลขที่สัญญา / contract_number | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| collection_type | String | varchar(20) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(80) | NO |  |  | ส่วนลดท้ายบิล / extra_discount_value | text |  |  |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | textarea |  |  |
| projectno | String | varchar(80) | NO |  |  | ProjectNo / projectno | text |  |  |
| distribute_profit | String | varchar(20) | NO |  |  | ปันส่วนรายได้ / distribute_profit | select |  | opt: distribute_profit |
| internal_refdoctype | String | varchar(30) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(30) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| expire_date | Date | date | NO |  |  | วันหมดอายุ / expire_date | textDate |  |  |
| delivery_date | Date | date | NO |  |  | วันที่จัดส่ง / delivery_date | textDate |  |  |
| paymentterms_detail | String | text | NO |  |  | เงื่อนไขการชำระเงิน / paymentterms_detail | textarea |  |  |
| warranty_detail | String | text | NO |  |  | ระยะเวลารับประกัน / warranty_detail | textarea |  |  |
| delivery_time_detail | String | text | NO |  |  | วันส่งมอบ / delivery_time_detail | textarea |  |  |
| tocustomer_remark | String | text | NO |  |  | หมายเหตุถึงลูกค้า / tocustomer_remark | textarea |  |  |
| businesspartner_taxid | String | varchar(50) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(80) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_country | String | varchar(80) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_zipcode | String | varchar(80) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_tel | String | varchar(80) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_fax | String | varchar(50) | NO |  |  | เบอร์แฟกซ์ / businesspartner_fax | text |  |  |
| businesspartner_email | String | varchar(80) | NO |  |  | Email / businesspartner_email | text |  |  |
| taxinvoice_name | String | varchar(150) | NO |  |  | ชื่อตามใบกำกับภาษี / taxinvoice_name | text |  |  |
| taxinvoice_branch | String | varchar(80) | NO |  |  | สาขาจดทะเบียน / taxinvoice_branch | text |  |  |
| taxinvoice | String | varchar(50) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxinvoice | text |  |  |
| contractor_tel | String | varchar(80) | NO |  |  | เบอร์โทร / contractor_tel | text |  |  |
| contractor_address | String | text | NO |  |  | ที่อยู่ผู้ทำสัญญา / contractor_address | textarea |  |  |
| contractor_province | String | varchar(80) | NO |  |  | จังหวัด / contractor_province | text |  |  |
| contractor_country | String | varchar(80) | NO |  |  | ประเทศ / contractor_country | text |  |  |
| contractor_zipcode | String | varchar(80) | NO |  |  | รหัสไปรษณีย์ / contractor_zipcode | text |  |  |
| contact_addressbook_name | String | varchar(150) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(80) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_tel | String | varchar(80) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(50) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(80) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(50) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(80) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| pos_variablegroupsave | String | varchar(80) | NO |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(80) | NO |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| init_type | String | varchar(20) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(30) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(30) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(250) | NO |  |  | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(250) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(250) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(250) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(250) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(250) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(250) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(250) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(250) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(250) | NO |  |  | ProfitCenter / profitcenter | text |  |  |
| profitcenterName | String | varchar(250) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(250) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(250) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(250) | NO |  |  | รหัสคู่ค้า / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(250) | NO |  |  | ชื่อคู่ค้า / businesspartnerName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(250) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(ID
) · UNIQUE quotationquickquotationquick_UIL(TXNO
)

### MaterialItem — `quotationquickquotationquickmaterialitem` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | YES | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR | Y |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(80) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(80) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| remark | String | varchar(250) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(80) | NO |  |  | สถานะ / status | labelTextL |  |  |
| used_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ใช้ไป / used_amount | eba_labelNumber2pR |  |  |
| used_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ใช้ไป / used_quantity | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(250) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(80) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(250) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(250) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(250) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(250) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(250) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(250) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(250) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(250) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QUOTATIONQUICKID` decimal(10,0)

index: UNIQUE PRIMARY(QUOTATIONQUICKID
,DETAILORDERNO
) · UNIQUE QUOTATIONQUICK_UIL(QUOTATIONQUICKID
,DETAILORDERNO
)

### AttachItem — `quotationquickquotationquickattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(250) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(250) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(250) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QUOTATIONQUICKID` decimal(10,0)

index: UNIQUE PRIMARY(QUOTATIONQUICKID
,DETAILORDERNO
) · UNIQUE QUOTATIONQUICK_UIL(QUOTATIONQUICKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Quotationquickextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationquickamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationquickvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationquickduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Quotationquickdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationquicknetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationquicknetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Quotationquicknetamount_after_vat(); }catch(Exception){}try {Quotationquickextra_discount_amount(); }catch(Exception){}try {Quotationquickamount(); }catch(Exception){}try {Quotationquickduedate(); }catch(Exception){}try {Quotationquickvat_amount(); }catch(Exception){}try {Quotationquicknetamount_before_vat(); }catch(Exception){}try {QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat(); }catch(Exception){}try {Quotationquickdiscount_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();Quotationquicknetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();Quotationquicknetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Quotationquickvat_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Quotationquickamount();}if(field == 'updateMaster.txDate'){Quotationquickduedate();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();Quotationquicknetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Quotationquickextra_discount_amount();}if(field == 'updateMaster.credit_term'){Quotationquickduedate();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Quotationquickdiscount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();Quotationquicknetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Quotationquicknetamount_before_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){QuotationquickMaterialItemQuotationquickMaterialItemnetamount_after_vat();} 
 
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
business-documents type=Quotationquick
  standard
    states
    task-list
  business-document name=Quotationquick type=Quotationquick version=1
    states
    validation enable=true end-date=unbound start-date=07/08/2026 suspend=false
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
  business-document name=QQT type=QQT version=1
    validation enable=true end-date=unbound start-date=07/08/2026 suspend=false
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
      init-attribute-member data-type=red.inf.quotationquick.quotationquick.QuotationquickModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QQT-01"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QQT-01"
        predefine-mappings
          predefine-mapping ⇒ QQT_P_001_InitialQuotation
    init-value
      init-attribute-member
        attributes class-name=red.inf.quotationquick.quotationquick.QuotationquickMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.quotationquick.quotationquick.QuotationquickAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.quotationquick.quotationquick.QuotationquickModel
        attributes class-name=red.inf.quotationquick.quotationquick.QuotationquickMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.quotationquick.quotationquick.QuotationquickAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`QQT_P_001_InitialQuotation`, `QSO_P_002_UpdateOutstandingQT`, `QSO_P_004_revertOutstandingQT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

