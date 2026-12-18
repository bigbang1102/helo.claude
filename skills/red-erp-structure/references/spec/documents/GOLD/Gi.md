# Gi — gi / ใบเบิกสินค้าออกจากคลัง (GI)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GiFacade |
| โมดูล | GOLD |
| ตารางหลัก | `gigi` (UAT ~35 แถว) |
| รุ่นย่อย (businessdocumentextend) | GI,Gi,QGI |
| ใช้ใน BP | API_SD_007_Forfeit, API_SD_007_Forfeit_NEW, CANCEL_GI, GEN_MM_002_GI, GEN_MM_002_GI_2LEVEL, GEN_MM_002_GI_Colleteral, GEN_MM_002_GI_NEW, GEN_MM_002_GI_loadtest, GEN_MM_006_TransferStock, GEN_MM_008_ReserveGI, QUICK_SD_006_GI, Special_Create_GL, TRADE_MM_001_GI |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `gigi` (UAT ~35 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | int unsigned | YES |  |  |  |  |  |  |
| status | String | varchar(25) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | YES |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | YES |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | NO |  | MUL | วันที่เอกสาร | labelDate |  |  |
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
| distribute_cost | String | varchar(64) | NO |  |  | ปันส่วนรายได้ / distribute_cost | select |  | opt: distribute_cost |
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
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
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
| init_type | String | varchar(64) | YES |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| businessentityID | Integer | varchar(255) | YES |  |  |  |  |  |  |
| businessentityCode | String | varchar(255) | YES |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(255) | YES |  |  |  |  |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text |  |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| branchCode | String | varchar(50) | YES |  | MUL | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(50) | YES |  | MUL | ประเภทรายการ / movementtype | text | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| employeeID | Integer | int unsigned | YES |  |  |  |  |  |  |
| employeeCode | String | varchar(50) | YES |  |  | ผู้ขอเบิก / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | int unsigned | YES |  | MUL |  |  |  |  |
| createbyCode | String | varchar(50) | YES |  | MUL | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| currencyID | Integer | int unsigned | YES |  |  |  |  |  |  |
| currencyCode | String | varchar(50) | YES |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | YES |  | MUL | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | int unsigned | YES |  |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | YES |  |  | คู่ค้าตามใบกำกับภาษี / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| memberID | Integer | int unsigned | YES |  |  |  |  |  |  |
| memberCode | String | varchar(50) | YES |  |  | สมาชิก / member | text |  |  |
| memberName | String | varchar(50) | YES |  |  |  |  |  |  |
| storagelocationID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| storagelocationCode | String | varchar(50) | YES |  | MUL | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL | Y |  |
| document_categoryID | Integer | int unsigned | YES |  |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | YES |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | int unsigned | YES |  |  |  |  |  |  |
| departmentCode | String | varchar(50) | YES |  |  | แผนก / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` int unsigned, `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` int unsigned, `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COLLECTION_TYPE` varchar(64), `CREDIT_TERM` int, `DUEDATE` date, `COST_ASSIGNMENT` varchar(64), `INTERNALORDER` varchar(64), `CONTACT_ADDRESSBOOK_NAME` varchar(64), `CONTACT_POSITION` varchar(64), `CONTACT_ADDRESSBOOK_ADDRESS` text, `CONTACT_ADDRESSBOOK_TEL` varchar(64), `COSTCENTERID` int unsigned, `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `PROFIT_ASSIGNMENT` varchar(64), `PROFITCENTERNAME` varchar(64), `PROFITCENTERCODE` varchar(50), `PROFITCENTERID` int unsigned, `DISTRIBUTE_PROFIT` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `SEND_STATUS` char(1), `POSTDATE` date

index: UNIQUE PRIMARY(id
) · gi_index_branchcode(BRANCHCODE
) · gi_index_branchid(BRANCHID
) · gi_index_businesspartnercode(BUSINESSPARTNERCODE
) · gi_index_businesspartnerid(BUSINESSPARTNERID
) · gi_index_createbycode(CREATEBYCODE
) · gi_index_createbyid(CREATEBYID
) · gi_index_createbyname(CREATEBYNAME
) · gi_index_flow_refdocno(FLOW_REFDOCNO
) · gi_index_flow_refdoctype(FLOW_REFDOCTYPE
) · gi_index_flowrefdocno(FLOW_REFDOCNO
) · gi_index_flowrefdoctype(FLOW_REFDOCTYPE
) · gi_index_movementtypecode(MOVEMENTTYPECODE
) · gi_index_movementtypeid(MOVEMENTTYPEID
) · gi_index_parent_refdocno(PARENT_REFDOCNO
) · gi_index_parent_refdoctype(PARENT_REFDOCTYPE
) · gi_index_status(STATUS
) · gi_index_storagelocationcode(STORAGELOCATIONCODE
) · gi_index_storagelocationid(STORAGELOCATIONID
) · gi_index_txdate(TXDATE
) · gi_index_txtype(TXTYPE
) · UNIQUE gigi_UIL(TXNO
)

### MaterialItem — `gigimaterialitem` (UAT ~44 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | int unsigned | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(255) | YES |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO | 0.00000 |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| discount_value | String | varchar(50) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดท้ายบิล / extra_discount_amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรายการ / discount_amount | textNumber2p |  |  |
| discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วย / discount_value_per_unit | eba_labelNumber2pR |  |  |
| previous_discount_value_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดต่อหน่วยเอกสารต้นทาง / previous_discount_value_per_unit | eba_labelNumber2pR |  |  |
| total_discount_per_unit | Double | decimal(21,5) | YES | 0.00000 |  | ผลรวมส่วนลดต่อหน่วย / total_discount_per_unit | eba_labelNumber2pR |  |  |
| extra_discount_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมต่อnetamount / extra_discount_per_unit | eba_labelNumber2pR |  |  |
| netamount_before_extra_discount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลดพิเศษ / netamount_before_extra_discount | eba_labelNumber2pR |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติมเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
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
| so_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุน SO / so_cost_amount | eba_labelNumber2pR |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย SO / so_cost_per_unit | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| status | String | varchar(50) | YES |  |  | สถานะ / status | labelTextL |  |  |
| ref_orderkey | Integer | int unsigned | YES |  |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| adjust_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินก่อนภาษีมูลค่าเพิ่ม / adjust_before_vat | eba_labelNumber2pR |  |  |
| adjust_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดภาษีมูลค่าเพิ่ม / adjust_vat | eba_labelNumber2pR |  |  |
| adjust_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ปรับปรุงยอดเงินรวมภาษีมูลค่าเพิ่ม / adjust_after_vat | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | int unsigned | YES |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | int unsigned | YES |  | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | YES |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | int unsigned | YES |  |  |  |  | Y |  |
| order_unitCode | String | varchar(50) | YES |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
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
| storagelocationCode | String | varchar(50) | YES |  | MUL | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIID` decimal(10,0), `MOVEMENTTYPEID` int unsigned, `MOVEMENTTYPECODE` varchar(50), `MOVEMENTTYPENAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GI_UIL(GIID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIID
,DETAILORDERNO
) · gigimaterialitem_giid_flow_refdetailorderno(GIID
,FLOW_REFDETAILORDERNO
) · gimaterialitem_flow_refdocno_idx(FLOW_REFDOCNO
) · gimaterialitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · gimaterialitem_materialcode_idx(MATERIALCODE
) · gimaterialitem_materialid_idx(MATERIALID
) · gimaterialitem_stockstatuscode_idx(STOCKSTATUSCODE
) · gimaterialitem_stockstatusid_idx(STOCKSTATUSID
) · gimaterialitem_storagelocationcode_idx(STORAGELOCATIONCODE
) · gimaterialitem_storagelocationid_idx(STORAGELOCATIONID
) · idx_gigimaterialitem_giid_material(GIID
,MATERIALID
,STORAGELOCATIONID
,STOCKSTATUSID
)

### DistributecostcenterItem — `gigidistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GI_UIL(GIID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIID
,DETAILORDERNO
)

### SerialNumberItem — `gigiserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  | MUL | SerialNumber / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | select |  | opt: status_SerialNumber |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(50) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: GI_COMPOUND(SERIALNUMBER
,MATERIALID
) · GI_COMPOUND2(SERIALNUMBER
,MATERIALCODE
) · GI_COMPOUND3(FLOW_REFDOCNO
,FLOW_REFDOCTYPE
) · UNIQUE GI_UIL(GIID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIID
,DETAILORDERNO
)

### DistributeprofitcenterItem — `gigidistributeprofitcenteritem` (UAT ~38 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GI_UIL(GIID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIID
,DETAILORDERNO
)

### AttachItem — `gigiattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GI_UIL(GIID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIID
,DETAILORDERNO
)

### GLAccountItem — `gigiglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(250) | NO |  |  | รายละเอียด / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(250) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIID` decimal(10,0)

index: UNIQUE GI_UIL(GIID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Giextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Giamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Givat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Gidiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Ginetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Ginetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0))));}

/*calculate*/function GiMaterialItemGiMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', CALCULATE_STANDARD_FIELD_ITEM( "MaterialItem", _getValue_From_Field('quantity'), _getValue_From_Field('price_per_unit'), _getValue_From_Field('discount_value'), _getValue_From_Field('vat_value') ));}

/*constrain*/function GiMaterialItemGiMaterialItemquantityconstrain(){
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {Ginetamount_after_vat(); }catch(Exception){}try {Givat_amount(); }catch(Exception){}try {Giextra_discount_amount(); }catch(Exception){}try {Ginetamount_before_vat(); }catch(Exception){}try {GiMaterialItemGiMaterialItemnetamount_after_vat(); }catch(Exception){}try {Giamount(); }catch(Exception){}try {Gidiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Ginetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_value'){GiMaterialItemGiMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){GiMaterialItemGiMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Givat_amount();Ginetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.amount'){Giextra_discount_amount();Giamount();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){GiMaterialItemGiMaterialItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Gidiscount_amount();}if(field == 'DeleteItemFormMaterialItem.discount_value'){GiMaterialItemGiMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_value'){Giextra_discount_amount();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Ginetamount_before_vat();Ginetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'DeleteItemFormMaterialItem.quantity') {
  GiMaterialItemGiMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GiMaterialItemGiMaterialItemquantityconstrain();/*validate*/}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GiMaterialItemGiMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){GiMaterialItemGiMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){GiMaterialItemGiMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){GiMaterialItemGiMaterialItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){GiMaterialItemGiMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.quantity') {
  GiMaterialItemGiMaterialItemquantityconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
GiMaterialItemGiMaterialItemquantityconstrain();/*validate*/}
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
business-documents type=Gi
  standard
    states
    task-list
  business-document name=Gi type=Gi version=1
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
    states
    hidden
      attribute-member data-type=red.inf.gi.gi.GiModel
        attributes class-name=red.inf.gi.gi.GiMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
        attributes class-name=red.inf.gi.gi.GiAttachItemModel name=AttachItem
        attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel name=DistributecostcenterItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gi.gi.GiMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.gi.gi.GiAttachItemModel name=AttachItem
        attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel name=DistributecostcenterItem
  business-document name=GI type=GI version=1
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
      init-attribute-member businessdocument-from=RGI data-type=red.inf.gi.gi.GiModel documenttype-from=Reservestock item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GI
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gi.gi.GiMaterialItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.gi.gi.GiModel
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_GI
    init-value
      init-attribute-member
        attributes class-name=red.inf.gi.gi.GiMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.gi.gi.GiAttachItemModel name=AttachItem
        attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.gi.gi.GiSerialNumberItemModel name=SerialNumberItem
          attribute data-type=java.lang.String name=status_SerialNumber process-expression=1
    init-attribute
      init-attribute-member businessdocument-from=WIP data-type=red.inf.gi.gi.GiModel documenttype-from=Workinprocess item-from=Master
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
        attribute data-to=employeeCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-from=storagelocation_fromCode data-to=storagelocationCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})}.getProperty("name")
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ F_69_04_Initial_GI_From_WIP
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attribute caption=แผนก fieldname=departmentName
          attribute caption=คลัง fieldname=storagelocation_fromCode
          attributes filter-field=status filter-value=1 name=IssueItem
            attribute caption=รหัสวัตถุดิบ fieldname=materialCode
            attribute caption=ชื่อวัตถุดิบ fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=หน่วยนับ fieldname=order_unitName
        attributes data-from=IssueItem data-to=MaterialItem data-type=red.inf.gi.gi.GiMaterialItemModel
          attribute data-to=quantity data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=standard_cost_per_unit data-to=price_per_unit data-type=java.lang.Double isGroup=false
          attribute data-to=amount data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"standard_cost_per_unit"}
          attribute data-to=netamount_before_vat data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"standard_cost_per_unit"}
          attribute data-to=netamount_after_vat data-type=java.lang.Double isGroup=false process-expression=($ITEM.{"quantity"}-$ITEM.{"delivery_unit"})*$ITEM.{"standard_cost_per_unit"}
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=order_unitCode data-to=order_unitCode data-type=java.lang.String isGroup=false
          attribute data-to=storagelocationCode data-type=java.lang.String isGroup=false process-expression=$M.{"storagelocation_fromCode"}
          attribute data-to=stocktypeCode data-type=java.lang.String isGroup=false process-expression=$ITEM.{"stocktypeCode"}
          attribute data-to=stockstatusCode data-type=java.lang.String isGroup=false process-expression=$ITEM.{"stockstatusCode"}
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression=$ITEM.{"itemcategoryCode"}
          attribute data-from=weight_unitCode data-to=weight_unitCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=GR data-type=red.inf.gi.gi.GiModel documenttype-from=Gr item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gi.gi.GiMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=GD data-type=red.inf.gi.gi.GiModel documenttype-from=Gd item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "GI" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "GI" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "GI" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "GI" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_PC_INITIAL_GI
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes filter-field=status filter-value=1 name=MaterialItem
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=จำนวน fieldname=quantity
            attribute caption=หน่วย fieldname=order_unitName
            attribute caption=ถอนไปแล้ว fieldname=withdraw_unit
            attribute caption=ขายไปแล้ว fieldname=sell_unit
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gi.gi.GiMaterialItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-to=quantity data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"quantity"}-$ITEM.{"withdraw_unit"}-$ITEM.{"sell_unit"}
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gi.gi.GiModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gi.gi.GiMaterialItemModel name=MaterialItem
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
        attributes class-name=red.inf.gi.gi.GiAttachItemModel name=AttachItem
        attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.gi.gi.GiSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.gi.gi.GiDistributeprofitcenterItemModel name=DistributeprofitcenterItem
  business-document name=QGI type=QGI version=1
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.gi.gi.GiMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.gi.gi.GiAttachItemModel name=AttachItem
        attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel name=DistributecostcenterItem
    states
    hidden
      attribute-member data-type=red.inf.gi.gi.GiModel
        attributes class-name=red.inf.gi.gi.GiMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
        attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel name=DistributecostcenterItem
        attributes class-name=red.inf.gi.gi.GiSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.gi.gi.GiDistributeprofitcenterItemModel name=DistributeprofitcenterItem
        attributes class-name=red.inf.gi.gi.GiAttachItemModel name=AttachItem
        attributes class-name=red.inf.gi.gi.GiGLAccountItemModel name=GLAccountItem
    init-attribute
      init-attribute-member data-type=red.inf.gi.gi.GiModel
        attribute data-to=user_define_status data-type=java.lang.String default-value=n isGroup=false
        attribute data-to=tracking_status data-type=java.lang.String default-value=create isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=QGI-01 isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String default-value=DT-QGI-01 isGroup=false
        predefine-mappings
          predefine-mapping ⇒ QGI_P_001_InitialGI
    init-attribute
      init-attribute-member businessdocument-from=QSO data-type=red.inf.gi.gi.GiModel documenttype-from=Saleorder inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String isGroup=false process-expression="QGI"
        attribute data-to=extra_discount_value data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=extra_discount_amount data-type=java.lang.Double default-value=0 isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="QGI-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-QGI-01"
        attribute data-from=departmentCode data-to=departmentCode data-type=java.lang.String isGroup=false
        attribute data-from=departmentName data-to=departmentName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ QGI_P_002_InitialGIMaterialItem
          predefine-mapping ⇒ QGI_P_003_InitialCalMatItem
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
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.gi.gi.GiMaterialItemModel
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
          attribute data-to=storagelocationCode data-type=java.lang.String isGroup=false process-expression=$M.{"storagelocationCode"}==null?"":$M.{"storagelocationCode"}
          attribute data-from=stocktypeCode data-to=stocktypeCode data-type=java.lang.String isGroup=false
          attribute data-from=stockstatusCode data-to=stockstatusCode data-type=java.lang.String isGroup=false
          attribute data-from=itemcategoryCode data-to=itemcategoryCode data-type=java.lang.String isGroup=false
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Gi_Lookup_material.xml

```
lookup name=Gi
  get
    attribute-member data-type=red.inf.gi.gi.GiModel
      attributes class-name=red.inf.gi.gi.GiDistributeprofitcenterItemModel fill-type=append name=DistributeprofitcenterItem
      attributes class-name=red.inf.gi.gi.GiSerialNumberItemModel fill-type=append name=SerialNumberItem
      attributes class-name=red.inf.gi.gi.GiAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel fill-type=append name=DistributecostcenterItem
      attributes class-name=red.inf.gi.gi.GiMaterialItemModel fill-type=replace name=MaterialItem
        attribute data-type=java.lang.Double name=price_per_unit order=12 process-expression=$P.{"init_type"}.equals("Y")?$P.{"price_per_unit"}:(red.plugin.core.CoreFunction.getCostingModel($P.getString("materialCode")).equals("MA")?(($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.{"materialCode"} , $P.{"stockstatusCode"} ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.{"materialCode"} , $P.{"stockstatusCode"} ,"", "" , $P.{"storagelocationCode"})):red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice(red.kernel.util.MyDate.toDate($P.{"txDate"}),$P.getString("materialCode"),$F.getModel("MaterialFacade", $P.getString("materialCode")).getString("baseunitCode"))) show=Y value-type=formula
        attribute data-type=java.lang.String name=costing_model order=7 process-expression=red.plugin.core.CoreFunction.getCostingModel($P.getString("materialCode"))  show=Y value-type=formula
        attribute data-type=java.lang.Double name=st_cost_per_unit order=8 process-expression=red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice(red.kernel.util.MyDate.toDate($P.{"txDate"}),$P.getString("materialCode"),$F.getModel("MaterialFacade", $P.getString("materialCode")).getString("baseunitCode")) show=Y value-type=formula
        attribute data-type=java.lang.Double name=ma_cost_per_unit order=9 process-expression=(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($P.{"movementtypeCode"},$P.getString("itemcategoryCode"),(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($P.{"materialCode"})!=null?((Model)red.plugin.core.CoreFunction.F02_02_getMaterialInfo($P.{"materialCode"})).getString("stocktypecode"):""))?(($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.getString("materialCode") , $P.getString("stockstatusCode") ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.getString("materialCode") , $P.getString("stockstatusCode") ,"", "" , $P.getString("storagelocationCode") )):0) show=Y value-type=formula
        attribute data-type=java.lang.Double name=cost_per_unit order=10 process-expression=(red.plugin.core.CoreFunction.getCostingModel($P.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($P.{"movementtypeCode"},$P.{"itemcategoryCode"},( red.plugin.core.CoreFunction.F02_02_getMaterialInfo($P.{"materialCode"})!=null?((Model) red.plugin.core.CoreFunction.F02_02_getMaterialInfo($P.{"materialCode"})).getString("stocktypecode"):""))?($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.{"materialCode"} , $P.{"stockstatusCode"} ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.{"materialCode"} , $P.{"stockstatusCode"} ,"", "" , $P.{"storagelocationCode"}):0):red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice(red.kernel.util.MyDate.toDate($P.{"txDate"}),$P.getString("materialCode"),$F.getModel("MaterialFacade", $P.getString("materialCode")).getString("baseunitCode"))) show=Y value-type=formula
        attribute data-type=java.lang.Double name=cost_amount order=11 process-expression=(red.plugin.core.CoreFunction.getCostingModel($P.getString("materialCode")).equals("MA")?(red.plugin.core.CoreFunction.F17_02_CheckConfigMACostUnitUpdate($P.{"movementtypeCode"},$P.{"itemcategoryCode"},( red.plugin.core.CoreFunction.F02_02_getMaterialInfo($P.{"materialCode"})!=null?((Model) red.plugin.core.CoreFunction.F02_02_getMaterialInfo($P.{"materialCode"})).getString("stocktypecode"):""))?($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))?red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostCompany(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.{"materialCode"} , $P.{"stockstatusCode"} ,"", ""):red.plugin.core.CoreFunction.F17_06_GetMovingAverageCostStoragelocation(red.kernel.util.MyDate.toDate($P.{"txDate"}), $P.{"materialCode"} , $P.{"stockstatusCode"} ,"", "" , $P.{"storagelocationCode"}):0):red.plugin.core.CoreFunction.F18_07_GetMaterialStandardCostPrice(red.kernel.util.MyDate.toDate($P.{"txDate"}),$P.getString("materialCode"),$F.getModel("MaterialFacade", $P.getString("materialCode")).getString("baseunitCode")))*(red.plugin.core.CoreFunction.F15_01_convertUnit( $P.getProperty("materialCode"), $P.getDouble("quantity"), $P.getProperty("order_unitCode"),$F.getModel("MaterialFacade", $P.getProperty("materialCode")).getProperty("baseunitCode"))) show=Y value-type=formula
        attribute caption=สต๊อก data-type=java.lang.String name=storagelocationCode order=1 process-expression=$P.getString("storagelocationCode") show=Y value-type=formula
        attribute caption=สต๊อก data-type=java.lang.String name=storagelocationName order=2 process-expression=$P.getString("storagelocationName") show=Y value-type=formula
        attribute caption=type data-type=java.lang.String name=stocktypeCode order=3 process-expression=QUERYDATA("select c.stocktypeCode as stocktypeCode from materialmaterial a left join materialgroupmaterialgroup b on a.materialgroupid = b.id left join materialtypematerialtype c on b.materialtypeid = c.id where a.code = " + red.kernel.dao.SQLTools.SQLString($P.getString("materialCode")),"").size()==1?((Model)QUERYDATA("select c.stocktypeCode as stocktypeCode from materialmaterial a left join materialgroupmaterialgroup b on a.materialgroupid = b.id left join materialtypematerialtype c on b.materialtypeid = c.id where a.code = " + red.kernel.dao.SQLTools.SQLString($P.getString("materialCode")),"").get(0)).getProperty("stocktypeCode"):"" show=Y value-type=formula
        attribute caption=type data-type=java.lang.String name=stocktypeName order=4 process-expression=QUERYDATA("select c.stocktypeName as stocktypeName from materialmaterial a left join materialgroupmaterialgroup b on a.materialgroupid = b.id left join materialtypematerialtype c on b.materialtypeid = c.id where a.code = " + red.kernel.dao.SQLTools.SQLString($P.getString("materialCode")),"").size()==1?((Model)QUERYDATA("select c.stocktypeName as stocktypeName from materialmaterial a left join materialgroupmaterialgroup b on a.materialgroupid = b.id left join materialtypematerialtype c on b.materialtypeid = c.id where a.code = " + red.kernel.dao.SQLTools.SQLString($P.getString("materialCode")),"").get(0)).getProperty("stocktypeName"):"" show=Y value-type=formula
        attribute caption=สภานะ data-type=java.lang.String name=stockstatusCode order=5 process-expression=$P.getString("MovementtypeCode").equals("GI-05")?("QI"):($P.getString("MovementtypeCode").equals("GI-06")?("QI"):("Good")) show=Y value-type=formula
        attribute caption=สภานะ data-type=java.lang.String name=stockstatusName order=6 process-expression=$P.getString("MovementtypeCode").equals("GI-05")?("QI"):($P.getString("MovementtypeCode").equals("GI-06")?("QI"):("Good")) show=Y value-type=formula
  sent
    attribute-member data-type=red.inf.gi.gi.GiModel
      attribute data-type=java.sql.Date name=txDate process-expression=  value-type=use
      attribute data-type=java.lang.String name=init_type process-expression=  value-type=use
      attribute data-type=java.lang.String name=movementtypeCode process-expression=  value-type=use
      attribute data-type=java.lang.String name=storagelocationCode process-expression=  value-type=use
      attribute data-type=java.lang.String name=storagelocationName process-expression=  value-type=use
      attributes class-name=red.inf.gi.gi.GiDistributeprofitcenterItemModel fill-type=append name=DistributeprofitcenterItem
      attributes class-name=red.inf.gi.gi.GiSerialNumberItemModel fill-type=append name=SerialNumberItem
      attributes class-name=red.inf.gi.gi.GiAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.gi.gi.GiDistributecostcenterItemModel fill-type=append name=DistributecostcenterItem
      attributes class-name=red.inf.gi.gi.GiMaterialItemModel fill-type=append name=MaterialItem
        attribute data-type=java.lang.Double name=quantity process-expression=  value-type=use
        attribute data-type=java.lang.Double name=price_per_unit process-expression=  value-type=use
        attribute data-type=java.lang.String name=materialCode process-expression=  value-type=use
        attribute data-type=java.lang.String name=order_unitCode process-expression=  value-type=use
        attribute data-type=java.lang.String name=stockstatusCode process-expression=  value-type=use
        attribute data-type=java.lang.String name=itemcategoryCode process-expression=  value-type=use
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_17_07_Update_Handling_Quantity_GI`, `F_19_06_CreateGI_From_INC`, `F_19_06_CreateGI_From_Outbound`, `F_19_06_CreateGI_From_Outbound_(Nonstock)`, `F_19_06_CreateGI_From_Outbound_SKU`, `F_19_10_CreateGI_From_Transfer`, `F_19_12_Update_GI_AfterCreate`, `F_19_12_Update_GI_AfterCreate_TSO`, `F_58_06_03_AssignDistributeprofitcenterGI`, `F_69_04_Initial_GI_From_WIP`, `GEN_GGW_Margin_006_CreateGI`, `GEN_GGW_Margin_012_UnApprove_GI`, `GEN_GGW_P_GI_Webhook_UpdatePortGoldAvailible`, `GEN_GGW_SellStock_P_002_createGIAVA`, `GEN_GGW_SellStock_P_002_createGIAVA_afterCreate`, `GEN_GGW_WEBHOOK_GI`, `GEN_MM_CREATE_GI2_By_WIP_IBItem`, `GEN_MM_CREATE_GI_By_GR_WIP`, `GEN_MM_CREATE_GI_By_WIP`, `GEN_MM_CREATE_GI_By_WIP_standard`, `GEN_MM_CREATE_GI_WIP2`, `GEN_MM_CREATE_GI_WIP2_standard1`, `GEN_MM_Create_GI_BY_TSO`, `GEN_MM_INITIAL_GI`, `GEN_MM_LOAD_GI_API`, `GEN_MM_UPDATE_GI_MATERIALITEM_PRICE`, `GEN_PC_Create_GI_BY_IB`, `GEN_PC_Create_GI_BY_IB_(Nonstock)`, `GEN_PC_Create_GI_BY_OB`, `GEN_PC_INITIAL_GI`, `GEN_PC_SD_LOAD_GI`, `GOLDX_TRADE_P_001_CREATE_GI_C`, `GOLDX_TRADE_P_004_GI_Webhook_UpdatePortGoldPaid`, `Gen_MM_P_Update_status_forCheck_createAPI`, `GoldTrade_API_Create_GI_From_PO_Deposit`, `MM_Load_Gi`, `MM_Update_Gi_UnitConvert`, `QGI_P_001_InitialGI`, `QGI_P_002_InitialGIMaterialItem`, `QGI_P_003_InitialCalMatItem`, `SS_AutoCreate_Gi_From_Ingredientissue`, `SS_AutoCreate_Gi_From_Saleorder`, `Update_Macost_from_GI`, `Update_Macost_from_GI_25`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/gi/form/gi/gi/gigi_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  gigi A , businesspartnerbusinesspartner B, currencycurrency D, businesspartnerbusinesspartner C WHERE  A.CURRENCYID = D.ID AND  A.PAYERID = C.ID AND  A.CUSTOMERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/gi/form/gi/gi/gigi_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/gi/form/gi/gi/gigi_L.jrxml`

### `WEB-INF/jsp/gi/form/gi/gi/gigichangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giID  FROM  gigichangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GIID=$P{masterid}
```

### `WEB-INF/jsp/gi/form/gi/gi/gigichangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gi/form/gi/gi/gigichangestateitem_L.jrxml`

### `WEB-INF/jsp/gi/form/gi/gi/gigimaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giID  FROM  gigimaterialitem A , employeeemployee H, warehousewarehouse N, materialmaterial B, batchprofilebatchprofile I, valuationareavaluationarea F, materialtypematerialtype D, stocktypestocktype O, serialprofileserialprofile J, currencycurrency M, unitofmeasureunitofmeasure C, valuationclassvaluationclass E, movementtypemovementtype P, departmentdepartment G, unitofmeasureunitofmeasure K, unitofmeasureunitofmeasure L WHERE  A.MATERIALTYPEID = D.ID AND  A.STOCKTYPEID = O.ID AND  A.WEIGHT_UNITID = K.ID AND  A.REQUISITIONERID = H.ID AND  A.ORDER_UNITID = C.ID AND  A.MOVEMENTTYPEID = P.ID AND  A.MATERIALID = B.ID AND  A.HANDLING_UNITID = L.ID AND  A.REQUISITION_DEPARTMENTID = G.ID AND  A.BATCHPROFILEID = I.ID AND  A.CURRENCYID = M.ID AND  A.VALUATIONAREAID = F.ID AND  A.SERIALPROFILEID = J.ID AND  A.WAREHOUSEID = N.ID AND  A.VALUATIONCLASSID = E.ID AND GIID=$P{masterid}
```

### `WEB-INF/jsp/gi/form/gi/gi/gigimaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gi/form/gi/gi/gigimaterialitem_L.jrxml`

### `WEB-INF/jsp/gi/form/gi/gi/gigiprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giID  FROM  gigiprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GIID=$P{masterid}
```

### `WEB-INF/jsp/gi/form/gi/gi/gigiprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gi/form/gi/gi/gigiprintitem_L.jrxml`

### `WEB-INF/jsp/gi/report/gi/gi/gigi_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/gi/form/gi/gi/gigi_L.jrxml`

### `WEB-INF/jsp/gi/report/gi/gi/gigi_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/gi/form/gi/gi/gigi_L.jrxml`

### `WEB-INF/jsp/gi/report/gi/gi/gigichangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GIID  FROM  gigichangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GIID=$P{masterid}
```

### `WEB-INF/jsp/gi/report/gi/gi/gigichangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gi/report/gi/gi/gigichangestateitem_L.jrxml`

### `WEB-INF/jsp/gi/report/gi/gi/gigiprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GIID  FROM  gigiprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GIID=$P{masterid}
```

### `WEB-INF/jsp/gi/report/gi/gi/gigiprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gi/report/gi/gi/gigiprintitem_L.jrxml`

