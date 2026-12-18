# Quotation — quotation / ใบเสนอราคา (QT)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | QuotationFacade |
| โมดูล | SD |
| ตารางหลัก | `quotationquotation` (UAT ~2 แถว) |
| รุ่นย่อย (businessdocumentextend) | QT,Quotation |
| ใช้ใน BP | GEN_GGW_001_QUOTATION |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `quotationquotation` (UAT ~2 แถว)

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
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| prospect_name | String | varchar(64) | YES |  |  | ชื่อคู่ค้า / prospect_name | text |  |  |
| contract_number | String | varchar(64) | NO |  |  | เลขที่สัญญา / contract_number | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| exchange_rate | Double | decimal(21,5) | YES | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| collection_type | String | varchar(250) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล / extra_discount_value | labelTextL |  |  |
| approve_remark | String | text | NO |  |  | หมายเหตุการอนุมัติ / approve_remark | textarea |  |  |
| projectno | String | varchar(250) | NO |  |  | ProjectNo / projectno | text |  |  |
| distribute_profit | String | varchar(250) | NO |  |  | ปันส่วนรายได้ / distribute_profit | select |  | opt: distribute_profit |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| prospect_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / prospect_taxid | text |  |  |
| prospect_address | String | text | NO |  |  | ที่อยู่ลูกค้า / prospect_address | textarea |  |  |
| prospect_city | String | varchar(64) | NO |  |  | จังหวัด / prospect_city | text |  |  |
| prospect_country | String | varchar(64) | NO |  |  | ประเทศ / prospect_country | text |  |  |
| prospect_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / prospect_zipcode | text |  |  |
| prospect_tel | String | varchar(64) | YES |  |  | เบอร์โทร / prospect_tel | text |  |  |
| prospect_fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / prospect_fax | text |  |  |
| prospect_email | String | varchar(64) | NO |  |  | Email / prospect_email | text |  |  |
| taxinvoice_name | String | varchar(64) | NO |  |  | ชื่อตามใบกำกับภาษี / taxinvoice_name | text |  |  |
| taxinvoice_branch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / taxinvoice_branch | text |  |  |
| taxinvoice | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxinvoice | text |  |  |
| contractor_tel | String | varchar(64) | NO |  |  | เบอร์โทร / contractor_tel | text |  |  |
| contractor_address | String | varchar(64) | NO |  |  | ที่อยู่ผู้ทำสัญญา / contractor_address | textarea |  |  |
| contractor_province | String | varchar(64) | NO |  |  | จังหวัด / contractor_province | text |  |  |
| contractor_country | String | varchar(64) | NO |  |  | ประเทศ / contractor_country | text |  |  |
| contractor_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / contractor_zipcode | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| pos_variablegroupsave | String | varchar(250) | NO |  |  | หน้าPOSสร้างเอกสาร / pos_variablegroupsave | text |  |  |
| pos_timestamp | String | varchar(250) | NO |  |  | เวลาPOSที่สร้างเอกสาร / pos_timestamp | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(250) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(64) | NO |  |  | คู่ค้า / prospect | text |  |  |
| prospectName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(250) | NO |  |  | ProfitCenter / costcenter | text |  |  |
| profitcenterName | String | varchar(250) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(250) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(250) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `SALEGROUPID` decimal(10,0), `SALEGROUPCODE` varchar(64), `SALEGROUPNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `CUR_AMOUNT` decimal(21,5), `CUR_DISCOUNT_AMOUNT` decimal(21,5), `CUR_NETAMOUNT_BEFORE_VAT` decimal(21,5), `CUR_VAT_AMOUNT` decimal(21,5), `CUR_NETAMOUNT_AFTER_VAT` decimal(21,5), `PROSPECT_BRANCH` varchar(250), `PROSPECT_PROVINCE` varchar(250), `BUSINESSPARTNER_TEL` varchar(250), `TAXINVOICENAME` varchar(250), `IS_VAT` varchar(250), `TAXINVOICE_TAXID` varchar(250), `CREATE_BYID` decimal(10,0), `CREATE_BYCODE` varchar(250), `CREATE_BYNAME` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE quotationquotation_UIL(TXNO
)

### MaterialItem — `quotationquotationmaterialitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR | Y |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด / discount_amount | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| material_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_categoryCode | String | varchar(64) | NO |  |  | หมวด / material_category | labelText |  |  |
| material_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QUOTATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `NETAMOUNT_EXTRA_DISCOUNT_PER_UNIT` decimal(21,5), `TEMCATEGORYID` decimal(10,0), `TEMCATEGORYCODE` varchar(250), `TEMCATEGORYNAME` varchar(250)

index: UNIQUE PRIMARY(QUOTATIONID
,DETAILORDERNO
) · UNIQUE QUOTATION_UIL(QUOTATIONID
,DETAILORDERNO
)

### AttachItem — `quotationquotationattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QUOTATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(QUOTATIONID
,DETAILORDERNO
) · UNIQUE QUOTATION_UIL(QUOTATIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Quotationextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Quotationdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Quotationnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function QuotationMaterialItemQuotationMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Quotationnetamount_after_vat(); }catch(Exception){}try {Quotationvat_amount(); }catch(Exception){}try {Quotationamount(); }catch(Exception){}try {Quotationextra_discount_amount(); }catch(Exception){}try {Quotationnetamount_before_vat(); }catch(Exception){}try {Quotationdiscount_amount(); }catch(Exception){}try {Quotationduedate(); }catch(Exception){}try {QuotationMaterialItemQuotationMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_value'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();Quotationnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();Quotationnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Quotationvat_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Quotationamount();}if(field == 'updateMaster.txDate'){Quotationduedate();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();Quotationnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Quotationextra_discount_amount();}if(field == 'updateMaster.credit_term'){Quotationduedate();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Quotationdiscount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();Quotationnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Quotationnetamount_before_vat();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {QuotationMaterialItemQuotationMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){QuotationMaterialItemQuotationMaterialItemnetamount_after_vat();} 
 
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
business-documents type=Quotation
  standard
    states
    task-list
  business-document name=Quotation type=Quotation version=1
    states
    validation enable=true end-date=unbound start-date=19/05/2022 suspend=false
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
  business-document name=QT type=QT version=1
    states
    validation enable=true end-date=unbound start-date=19/05/2022 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.quotation.quotation.QuotationMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.quotation.quotation.QuotationAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.quotation.quotation.QuotationModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer isGroup=false process-expression=2
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QT-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QT-01"
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_QT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotation_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  quotationquotation A , employeeemployee C, businesspartnerbusinesspartner E, purchansegrouppurchansegroup B, warehousewarehouse D, currencycurrency G, businesspartnerbusinesspartner F WHERE  A.WAREHOUSEID = D.ID AND  A.PAYEEID = F.ID AND  A.PURCHASE_PERSONID = C.ID AND  A.PURCHASEGROUPID = B.ID AND  A.CURRENCYID = G.ID AND  A.VENDORID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotation_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotation_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationchangestateitem_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationcollectionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationcollectionitem A  WHERE QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationcollectionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationcollectionitem_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationhistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationhistoryitem A  WHERE QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationhistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationhistoryitem_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationmaterialitem A , employeeemployee I, purchansegrouppurchansegroup G, purchansedivisionpurchansedivision F, batchprofilebatchprofile J, purchaseorgranizationpurchaseorgranization E, materialmaterial B, currencycurrency O, unitofmeasureunitofmeasure C, materialtypematerialtype D, departmentdepartment H, serialprofileserialprofile K, unitofmeasureunitofmeasure L, unitofmeasureunitofmeasure M, unitofmeasureunitofmeasure N WHERE  A.MATERIALTYPEID = D.ID AND  A.CURRENCYID = O.ID AND  A.SERIALPROFILEID = K.ID AND  A.REQUISITION_DEPARTMENTID = H.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.WEIGHT_UNITID = L.ID AND  A.PURCHASEGROUPID = G.ID AND  A.REQUISITIONERID = I.ID AND  A.HANDLING_UNITID = M.ID AND  A.PURCHANSEDIVISIONID = F.ID AND  A.BATCHPROFILEID = J.ID AND  A.UNITOFMEASUREID = N.ID AND  A.PURCHASEORGRANIZATIONID = E.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationmaterialitem_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationprintitem_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationshippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationshippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationshippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationshippingitem_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationsubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationsubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationsubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationsubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationsubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.quotationID  FROM  quotationquotationsubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationsubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotationsubcontractgritem_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotation_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotation_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotation_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/quotation/form/quotation/quotation/quotationquotation_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.QUOTATIONID  FROM  quotationquotationchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationchangestateitem_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationcollectionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.QUOTATIONID  FROM  quotationquotationcollectionitem A  WHERE QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationcollectionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationcollectionitem_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationhistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.QUOTATIONID  FROM  quotationquotationhistoryitem A  WHERE QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationhistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationhistoryitem_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.QUOTATIONID  FROM  quotationquotationprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationprintitem_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationshippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.QUOTATIONID  FROM  quotationquotationshippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationshippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationshippingitem_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationsubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.QUOTATIONID  FROM  quotationquotationsubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationsubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationsubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationsubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.QUOTATIONID  FROM  quotationquotationsubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND QUOTATIONID=$P{masterid}
```

### `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationsubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/quotation/report/quotation/quotation/quotationquotationsubcontractgritem_L.jrxml`

