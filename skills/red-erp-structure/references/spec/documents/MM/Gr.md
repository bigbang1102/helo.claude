# Gr — gr / ใบรับสินค้าเข้าคลัง (GR)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GrFacade |
| โมดูล | MM |
| ตารางหลัก | `grgr` (UAT ~46 แถว) |
| รุ่นย่อย (businessdocumentextend) | GR,Gr,QGR |
| ใช้ใน BP | API_PC_001_INB, API_SD_002_SaleOrder, CANCEL_GR, GEN_MM_001_GR_Colleteral, GEN_MM_001_GR_NEW, GEN_MM_001_GR_loadtest, GEN_MM_006_TransferStock, GEN_MM_007_ReserveGR, GEN_MM_017_ActualCountStock, QUICK_PC_009_GR, Special_Create_GL |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `grgr` (UAT ~46 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | int unsigned | YES |  |  |  |  |  |  |
| status | String | varchar(25) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | YES |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | YES |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | int unsigned | YES |  |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | int unsigned | YES |  |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | select |  | opt: user_define_status |
| tracking_status | String | varchar(250) | NO |  |  | สถานะติดตามเอกสาร / tracking_status | select |  | opt: tracking_status |
| postgltype | String | varchar(250) | NO |  |  | ลงบัญชีมือ / postgltype | select |  | opt: postgltype |
| vat_type | Integer | int | YES |  |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดท้ายบิล / extra_discount_value | text |  |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | textNumber2p |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนต้นทุน / distribute_cost | select |  | opt: distribute_cost |
| internal_refdoctype | String | varchar(20) | YES |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(50) | YES |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | textarea |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้าตามใบกำกับภาษี / vat_businesspartner_name | text |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_vatbranch | String | text | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | textarea |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่คู่ค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | textNumber2p |  |  |
| vat_base_amount_exclude | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_exclude / vat_base_amount_exclude | textNumber2p |  |  |
| vat_base_amount_include | Double | decimal(21,5) | NO | 0.00000 |  | vat_base_amount_include / vat_base_amount_include | textNumber2p |  |  |
| user_owner | String | varchar(50) | YES |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(50) | YES |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| branchID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| branchCode | String | varchar(50) | YES |  | MUL | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(50) | YES |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | int unsigned | YES |  |  |  |  |  |  |
| createbyCode | String | varchar(50) | YES |  | MUL | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| currencyID | Integer | int unsigned | YES |  |  |  |  |  |  |
| currencyCode | String | varchar(50) | YES |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | YES |  | MUL | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | int unsigned | YES |  |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | YES |  |  | คู่ค้าตามใบกำกับภาษี / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | int unsigned | YES |  | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | YES |  | MUL | รหัสคลังสินค้า / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| document_categoryID | Integer | int unsigned | YES |  |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | YES |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | int unsigned | YES |  |  |  |  | Y |  |
| departmentCode | String | varchar(50) | YES |  |  | แผนก / department | text | Y |  |
| departmentName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` int unsigned, `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` int unsigned, `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `INTERNALORDER` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `SEND_STATUS` char(1)

index: UNIQUE PRIMARY(id
) · gr_index_branchcode(BRANCHCODE
) · gr_index_branchid(BRANCHID
) · gr_index_businesspartnercode(BUSINESSPARTNERCODE
) · gr_index_businesspartnerid(BUSINESSPARTNERID
) · gr_index_createbycode(CREATEBYCODE
) · gr_index_createbyname(CREATEBYNAME
) · gr_index_flow_refdocno(FLOW_REFDOCNO
) · gr_index_flow_refdoctype(FLOW_REFDOCTYPE
) · gr_index_flowrefdocno(FLOW_REFDOCNO
) · gr_index_flowrefdoctype(FLOW_REFDOCTYPE
) · gr_index_movementtypecode(MOVEMENTTYPECODE
) · gr_index_movementtypeid(MOVEMENTTYPEID
) · gr_index_parent_refdocno(PARENT_REFDOCNO
) · gr_index_parent_refdoctype(PARENT_REFDOCTYPE
) · gr_index_status(STATUS
) · gr_index_storagelocationcode(STORAGELOCATIONCODE
) · gr_index_storagelocationid(STORAGELOCATIONID
) · gr_index_txdate(TXDATE
) · gr_index_txtype(TXTYPE
) · UNIQUE grgr_UIL(TXNO
)

### MaterialItem — `grgrmaterialitem` (UAT ~60 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | int unsigned | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(255) | YES |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO | 0.00000 |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| discount_value | String | varchar(50) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| discount_value_per_unit | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | YES | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | YES | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | YES | 0.00000 |  | ส่วนลดเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| vat_base | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าคำนวณภาษี / vat_base | eba_labelNumber2pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber5pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | textNumber2p |  |  |
| order_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Order cost per unit / order_cost_per_unit | eba_labelNumber5pR |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Standard cost per unit / st_cost_per_unit | eba_labelNumber5pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber5pR |  |  |
| wa_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Weighted Average cost per unit / wa_cost_per_unit | eba_labelNumber5pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber5pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber5pR |  |  |
| costing_model | String | varchar(50) | YES |  |  | วิธีการคิดต้นทุน / costing_model | labelText |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| ma_cost_storage_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost Stroage per unit / ma_cost_storage_per_unit | eba_labelNumber5pR |  |  |
| cost_storage_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย(Storage) / cost_storage_per_unit | eba_labelNumber5pR |  |  |
| cost_storage_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Storage) / cost_storage_amount | eba_labelNumber2pR |  |  |
| base_cost_storage_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน(Storage) / base_cost_storage_price | eba_labelNumber2pR |  |  |
| po_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย PO / po_cost_per_unit | eba_labelNumber2pR |  |  |
| po_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุน PO / po_cost_amount | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(50) | YES |  |  | สถานะ / status | labelTextL |  |  |
| ref_orderkey | Integer | int unsigned | YES |  |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | int unsigned | YES |  | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | YES |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | int unsigned | YES |  |  |  |  | Y |  |
| order_unitCode | String | varchar(50) | YES |  |  | หน่วยนับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | int unsigned | YES |  |  |  |  |  |  |
| batchnumberCode | String | varchar(50) | YES |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(50) | YES |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | int unsigned | YES |  |  |  |  |  |  |
| base_cost_unitCode | String | varchar(50) | YES |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | int unsigned | YES |  |  |  |  |  |  |
| handling_unitCode | String | varchar(50) | YES |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | int unsigned | YES |  |  |  |  |  |  |
| order_unit2Code | String | varchar(50) | YES |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | int unsigned | YES |  | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | YES |  | MUL | รหัสคลังสินค้า / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL |  |  |
| stocktypeID | Integer | int unsigned | YES |  |  |  |  |  |  |
| stocktypeCode | String | varchar(50) | YES |  |  | ประเภทรายการสินค้าในคลัง / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | int unsigned | YES |  | MUL |  |  |  |  |
| stockstatusCode | String | varchar(50) | YES |  | MUL | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | int unsigned | YES |  |  |  |  |  |  |
| weight_unitCode | String | varchar(50) | YES |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | int unsigned | YES |  |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | YES |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GR_UIL(GRID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRID
,DETAILORDERNO
) · grgrmaterialitem_grid_flow_refdetailorderno(GRID
,FLOW_REFDETAILORDERNO
) · grmaterialitem_detailorderno_idx(DETAILORDERNO
) · grmaterialitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · grmaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · grmaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · grmaterialitem_materialcode_idx(MATERIALCODE
) · grmaterialitem_materialid_idx(MATERIALID
) · grmaterialitem_stockstatuscode_idx(STOCKSTATUSCODE
) · grmaterialitem_stockstatusid_idx(STOCKSTATUSID
) · grmaterialitem_storagelocationcode_idx(STORAGELOCATIONCODE
) · grmaterialitem_storagelocationid_idx(STORAGELOCATIONID
)

### SerialNumberItem — `grgrserialnumberitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  | MUL | SerialNumber / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | select |  | opt: status_SerialNumber |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: GR_COMPOUND(SERIALNUMBER
,MATERIALID
) · GR_COMPOUND2(SERIALNUMBER
,MATERIALCODE
) · GR_COMPOUND3(FLOW_REFDOCNO
,FLOW_REFDOCTYPE
) · UNIQUE GR_UIL(GRID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRID
,DETAILORDERNO
)

### DistributecostcenterItem — `grgrdistributecostcenteritem` (UAT ~87 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cost_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Cost Ratio / cost_ratio | eba_labelNumber2pR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(64) | NO |  |  | costcenterhierarchy1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GR_UIL(GRID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRID
,DETAILORDERNO
)

### DistributeprofitcenterItem — `grgrdistributeprofitcenteritem` (UAT ~68 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refitemdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refitemdetailorderno | eba_labelNumberR |  |  |
| profit_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Profit Ratio / profit_ratio | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(50) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(50) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(50) | NO |  |  | profitcenter 1 / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GR_UIL(GRID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRID
,DETAILORDERNO
)

### AttachItem — `grgrattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GR_UIL(GRID
,DETAILORDERNO
) · UNIQUE PRIMARY(GRID
,DETAILORDERNO
)

### GLAccountItem — `grgrglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(250) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(250) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GRID` decimal(10,0)

index: UNIQUE GI_UIL(DETAILORDERNO
) · UNIQUE PRIMARY(GRID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Grextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(_get_Summation_Field('extra_discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Gramount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Grvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Grdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Grnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Grnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0))));}

/*calculate*/function GrMaterialItemGrMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function GrMaterialItemGrMaterialItemmaterial_descriptionconstrain(){
try {
 if((_getValue_From_Field('quantity')*1.0)>0.0*1.0){
  removeConstrainError('MaterialItem.material_description','($quantity$*1.0)>0.0*1.0');
 }else{
  addConstrainError('MaterialItem.material_description','($quantity$*1.0)>0.0*1.0');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Grextra_discount_amount(); }catch(Exception){}try {Grnetamount_before_vat(); }catch(Exception){}try {Gramount(); }catch(Exception){}try {GrMaterialItemGrMaterialItemnetamount_after_vat(); }catch(Exception){}try {Grdiscount_amount(); }catch(Exception){}try {Grvat_amount(); }catch(Exception){}try {Grnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Grnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){GrMaterialItemGrMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){GrMaterialItemGrMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Grvat_amount();Grnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.amount'){Gramount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){GrMaterialItemGrMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){Grextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Grdiscount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){GrMaterialItemGrMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Grnetamount_before_vat();Grnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.material_description') {
  GrMaterialItemGrMaterialItemmaterial_descriptionconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GrMaterialItemGrMaterialItemmaterial_descriptionconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GrMaterialItemGrMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){GrMaterialItemGrMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){GrMaterialItemGrMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){GrMaterialItemGrMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){GrMaterialItemGrMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.material_description') {
  GrMaterialItemGrMaterialItemmaterial_descriptionconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GrMaterialItemGrMaterialItemmaterial_descriptionconstrain();/*validate*/}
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
business-documents type=Gr
  standard
    states
    task-list
  business-document name=Gr type=Gr version=1
    validation enable=true end-date=unbound start-date=17/03/2009 suspend=false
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
      init-attribute-member businessdocument-from=Gr data-type=red.inf.gr.gr.GrModel documenttype-from=Gr inittype=many2one item-from=Master
        attribute data-to=flow_refdoctype555 data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-to=stocktypeCode data-type=java.lang.String default-value=001 isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        init-attribute-display
          attribute caption=c1 expression=e1 fieldname=n1
          attribute caption=c2 expression=e2 fieldname=n2
          attributes filter-field=fffffffff1 filter-value=vvvvvvv1 name=item1
            attribute caption=ci1 expression=ei1 fieldname=ni1
    states
    hidden
      attribute-member data-type=red.inf.gr.gr.GrModel
        attribute hiddentype=hide name=fixrate
        attribute hiddentype=hide name=after_exchange_amount
        attribute hiddentype=hide name=after_exchange_extra_discount
        attribute hiddentype=hide name=after_exchange_netamount_before_vat
        attribute hiddentype=hide name=after_exchange_vat_amount
        attribute hiddentype=hide name=after_exchange_netamount_after_vat
        attributes class-name=red.inf.gr.gr.GrMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=fixrate
          attribute hiddentype=hide name=after_exchange_amount
          attribute hiddentype=hide name=after_exchange_discount
          attribute hiddentype=hide name=after_exchange_discount_value
          attribute hiddentype=hide name=after_exchange_netamount_before_vat
          attribute hiddentype=hide name=after_exchange_vat_amount
          attribute hiddentype=hide name=after_exchange_netamount_after_vat
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=currencyID
          attribute hiddentype=hide name=currencyCode
          attribute hiddentype=hide name=currencyName
        attributes class-name=red.inf.gr.gr.GrChangeStateItemModel name=ChangeStateItem
        attributes class-name=red.inf.gr.gr.GrPrintItemModel name=PrintItem
        attributes class-name=red.inf.gr.gr.GrTransportItemModel name=TransportItem
    init-attribute
      init-attribute-member businessdocument-from=Po data-type=red.inf.gr.gr.GrModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GR
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
    init-value
      init-attribute-member
        attributes class-name=red.inf.gr.gr.GrMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.gr.gr.GrAttachItemModel name=AttachItem
        attributes class-name=red.inf.gr.gr.GrDistributecostcenterItemModel name=DistributecostcenterItem
  business-document name=GR type=GR version=1
    validation enable=true end-date=unbound start-date=17/03/2009 suspend=false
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
      init-attribute-member businessdocument-from=Gr data-type=red.inf.gr.gr.GrModel documenttype-from=Gr inittype=many2one item-from=Master
        attribute data-to=flow_refdoctype555 data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-to=stocktypeCode data-type=java.lang.String default-value=001 isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        init-attribute-display
          attribute caption=c1 expression=e1 fieldname=n1
          attribute caption=c2 expression=e2 fieldname=n2
          attributes filter-field=fffffffff1 filter-value=vvvvvvv1 name=item1
            attribute caption=ci1 expression=ei1 fieldname=ni1
    init-attribute
      init-attribute-member businessdocument-from=Po data-type=red.inf.gr.gr.GrModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.gr.gr.GrModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GR
    init-attribute
      init-attribute-member businessdocument-from=RGR data-type=red.inf.gr.gr.GrModel documenttype-from=Reservestock item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GR
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gr.gr.GrModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gr.gr.GrMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=vat_amount
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=itemcategoryID
          attribute hiddentype=hide name=itemcategoryCode
          attribute hiddentype=hide name=itemcategoryName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
        attributes class-name=red.inf.gr.gr.GrAttachItemModel name=AttachItem
        attributes class-name=red.inf.gr.gr.GrDistributecostcenterItemModel name=DistributecostcenterItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gr.gr.GrMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.gr.gr.GrAttachItemModel name=AttachItem
        attributes class-name=red.inf.gr.gr.GrSerialNumberItemModel name=SerialNumberItem
          attribute data-type=java.lang.String name=status_SerialNumber process-expression=1
        attributes class-name=red.inf.gr.gr.GrDistributecostcenterItemModel name=DistributecostcenterItem
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.gr.gr.GrModel documenttype-from=Inbounddelivery item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GR
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=SerialNumberItem data-to=SerialNumberItem data-type=red.inf.gr.gr.GrSerialNumberItemModel
          attribute data-from=serialnumber data-to=serialnumber data-type=java.lang.String isGroup=false
          attribute data-to=status_SerialNumber data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.String isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=WIP data-type=red.inf.gr.gr.GrModel documenttype-from=Workinprocess item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=branchCode data-to=branchCode data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "GI" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "GI" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "GI" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=storagelocation_toCode data-to=storagelocationCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ F_69_01_INITIAL_GR_From_WIP
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=แผนก fieldname=departmentName
          attribute caption=คลัง fieldname=storagelocation_toCode
          attributes filter-field=status filter-value=1 name=ReceiveItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
        attributes data-from=ReceiveItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-to=quantity data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"quantity"}-$ITEM.{"delivery_unit"}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=weight data-to=weight data-type=java.lang.Double isGroup=false
          attribute data-from=standard_cost_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"standard_cost_per_unit"}
          attribute data-to=netamount_before_vat data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"standard_cost_per_unit"}
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"standard_cost_per_unit"}
          attribute data-to=cost_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"standard_cost_per_unit"}
          attribute data-to=cost_amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"standard_cost_per_unit"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-to=storagelocationCode data-type=java.lang.String isGroup=false process-expression=$M.{"storagelocation_toCode"}
          attribute data-from=weight_unitCode data-to=weight_unitCode data-type=java.lang.String isGroup=false
  business-document name=QGR type=QGR version=1
    validation enable=true end-date=unbound start-date=17/03/2009 suspend=false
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
      init-attribute-member businessdocument-from=Gr data-type=red.inf.gr.gr.GrModel documenttype-from=Gr inittype=many2one item-from=Master
        attribute data-to=flow_refdoctype555 data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=flow_refdocdate data-type=java.sql.Date isGroup=false process-expression=$M.{"txDate"}
        attribute data-to=stocktypeCode data-type=java.lang.String default-value=001 isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
        init-attribute-display
          attribute caption=c1 expression=e1 fieldname=n1
          attribute caption=c2 expression=e2 fieldname=n2
          attributes filter-field=fffffffff1 filter-value=vvvvvvv1 name=item1
            attribute caption=ci1 expression=ei1 fieldname=ni1
    init-attribute
      init-attribute-member businessdocument-from=Po data-type=red.inf.gr.gr.GrModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GR
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
    states
    hidden
      attribute-member data-type=red.inf.gr.gr.GrModel
        attributes class-name=red.inf.gr.gr.GrMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
        attributes class-name=red.inf.gr.gr.GrSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.gr.gr.GrDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.gr.gr.GrDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.gr.gr.GrAttachItemModel name=AttachItem
        attributes class-name=red.inf.gr.gr.GrGLAccountItemModel name=GLAccountItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gr.gr.GrMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.Double name=quantity process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7.00%
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.gr.gr.GrSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.gr.gr.GrDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.gr.gr.GrDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.gr.gr.GrAttachItemModel name=AttachItem
        attributes class-name=red.inf.gr.gr.GrGLAccountItemModel name=GLAccountItem
    init-attribute
      init-attribute-member businessdocument-from=QPO data-type=red.inf.gr.gr.GrModel documenttype-from=Po inittype=many2one item-from=Master
        attribute data-to=user_define_status data-type=java.lang.String isGroup=false process-expression="n"
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QGR" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QGR" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "QGR" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QGR" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QGR" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "QGR" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=request_departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=request_departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ QGR_P_002_Initial_GR_MaterialItem
          predefine-mapping ⇒ QGR_P_003_Initial_GR_Cal_MatItem
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartnerName
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=เลขที่อ้างอิง fieldname=refDocNo
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attributes name=MaterialItem
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gr.gr.GrMaterialItemModel
          attribute data-from=quantity data-to=quantity data-type=java.lang.Double isGroup=false
          attribute data-from=price_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value data-to=discount_value data-type=java.lang.String isGroup=false
          attribute data-from=extra_discount_amount data-to=extra_discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_amount data-to=discount_amount data-type=java.lang.Double isGroup=false
          attribute data-from=discount_value_per_unit data-to=discount_value_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=previous_discount_value_per_unit data-type=java.lang.Double isGroup=false process-expression=$ITEM.getDouble("previous_discount_value_per_unit")+$ITEM.getDouble("extra_discount_per_unit")
          attribute data-to=extra_discount_per_unit data-type=java.lang.Double default-value=0 isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.gr.gr.GrModel
        attribute data-to=user_define_status data-type=java.lang.String isGroup=false process-expression="n"
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QGR-01"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QGR-01"
        predefine-mappings
          predefine-mapping ⇒ QGR_P_001_Initial_GR
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_17_07_Update_Handling_Quantity`, `F_19_07_CreateGR_From_Outbound`, `F_19_07_CreateGR_From_Outbound_(Nonstock)`, `F_19_11_CreateGR_From_Transfer`, `F_19_11_CreateGR_From_Transfer_SKU`, `F_19_12_01_GX_CREATE_GAS`, `F_19_12_01_GX_CREATE_GAS_GI`, `F_19_12_01_GX_CREATE_GAS_GI_Revert`, `F_19_12_01_GX_CREATE_GAS_Revert`, `F_19_12_01_GX_CREATE_GDS`, `F_19_12_01_GX_CREATE_GDS_GI`, `F_19_13_Update_GR_AfterCreate`, `F_19_13_Update_GR_AfterCreate_OB5`, `F_19_14_Update_Sum_GR_AfterCreate_OB5`, `F_58_06_04_AssignDistributeprofitcenterGR`, `F_69_01_INITIAL_GR_From_WIP`, `GEN_GGW_Margin_004_CreateGR`, `GEN_GGW_WEBHOOK_GR`, `GEN_MM_CREATE_GR2_By_WIP`, `GEN_MM_CREATE_GR2_By_WIP_ActualReceiveItem`, `GEN_MM_CREATE_GR_By_FORFEIT_API`, `GEN_MM_CREATE_GR_By_WIP`, `GEN_MM_CREATE_GR_By_WIP_standard`, `GEN_MM_Create_GR_BY_TSO`, `GEN_MM_INITIAL_GR`, `GEN_MM_Load_GR1_By_WIP`, `GEN_PC_Create_GR_BY_IB`, `GEN_PC_Create_GR_BY_IB_(NonStock)`, `GEN_PC_Create_GR_BY_IB_SKU`, `GEN_PC_SD_LOAD_GR`, `GEN_PC_Update_GR_Sumvalue`, `GEN_SD_Create_GR_BY_OB`, `GOLDX_TRADE_P_002_CREATE_GR_C`, `MM_Create_Gr_By_Inbounddelivery`, `MM_Load_Gr`, `MM_Update_Gr_UnitConvert`, `QGR_P_001_Initial_GR`, `QGR_P_002_Initial_GR_MaterialItem`, `QGR_P_003_Initial_GR_Cal_MatItem`, `Update_GR_Header`, `Update_Macost_from_GR`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/gr/form/gr/gr/grgr_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  grgr A , businesspartnerbusinesspartner C, currencycurrency E, branchbranch B, businesspartnerbusinesspartner D WHERE  A.PAYEEID = D.ID AND  A.VENDORID = C.ID AND  A.BRANCHID = B.ID AND  A.CURRENCYID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/gr/form/gr/gr/grgr_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/gr/form/gr/gr/grgr_L.jrxml`

### `WEB-INF/jsp/gr/form/gr/gr/grgrchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grID  FROM  grgrchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GRID=$P{masterid}
```

### `WEB-INF/jsp/gr/form/gr/gr/grgrchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gr/form/gr/gr/grgrchangestateitem_L.jrxml`

### `WEB-INF/jsp/gr/form/gr/gr/grgrmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grID  FROM  grgrmaterialitem A , employeeemployee H, warehousewarehouse N, materialmaterial B, batchprofilebatchprofile I, valuationareavaluationarea F, materialtypematerialtype D, stocktypestocktype O, serialprofileserialprofile J, currencycurrency M, unitofmeasureunitofmeasure C, valuationclassvaluationclass E, movementtypemovementtype P, departmentdepartment G, unitofmeasureunitofmeasure K, unitofmeasureunitofmeasure Q, unitofmeasureunitofmeasure L WHERE  A.MATERIALTYPEID = D.ID AND  A.STOCKTYPEID = O.ID AND  A.WEIGHT_UNITID = K.ID AND  A.REQUISITIONERID = H.ID AND  A.ORDER_UNITID = C.ID AND  A.MOVEMENTTYPEID = P.ID AND  A.MATERIALID = B.ID AND  A.BASE_COST_UNITID = Q.ID AND  A.HANDLING_UNITID = L.ID AND  A.REQUISITION_DEPARTMENTID = G.ID AND  A.BATCHPROFILEID = I.ID AND  A.CURRENCYID = M.ID AND  A.VALUATIONAREAID = F.ID AND  A.SERIALPROFILEID = J.ID AND  A.WAREHOUSEID = N.ID AND  A.VALUATIONCLASSID = E.ID AND GRID=$P{masterid}
```

### `WEB-INF/jsp/gr/form/gr/gr/grgrmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gr/form/gr/gr/grgrmaterialitem_L.jrxml`

### `WEB-INF/jsp/gr/form/gr/gr/grgrprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grID  FROM  grgrprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GRID=$P{masterid}
```

### `WEB-INF/jsp/gr/form/gr/gr/grgrprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gr/form/gr/gr/grgrprintitem_L.jrxml`

### `WEB-INF/jsp/gr/form/gr/gr/grgrtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.grID  FROM  grgrtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND GRID=$P{masterid}
```

### `WEB-INF/jsp/gr/form/gr/gr/grgrtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gr/form/gr/gr/grgrtransportitem_L.jrxml`

### `WEB-INF/jsp/gr/report/gr/gr/grgr_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/gr/form/gr/gr/grgr_L.jrxml`

### `WEB-INF/jsp/gr/report/gr/gr/grgr_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/gr/form/gr/gr/grgr_L.jrxml`

### `WEB-INF/jsp/gr/report/gr/gr/grgrchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRID  FROM  grgrchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GRID=$P{masterid}
```

### `WEB-INF/jsp/gr/report/gr/gr/grgrchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gr/report/gr/gr/grgrchangestateitem_L.jrxml`

### `WEB-INF/jsp/gr/report/gr/gr/grgrprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRID  FROM  grgrprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GRID=$P{masterid}
```

### `WEB-INF/jsp/gr/report/gr/gr/grgrprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gr/report/gr/gr/grgrprintitem_L.jrxml`

### `WEB-INF/jsp/gr/report/gr/gr/grgrtransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GRID  FROM  grgrtransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND GRID=$P{masterid}
```

### `WEB-INF/jsp/gr/report/gr/gr/grgrtransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gr/report/gr/gr/grgrtransportitem_L.jrxml`

