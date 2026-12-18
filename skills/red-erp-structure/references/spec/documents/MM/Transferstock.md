# Transferstock — MM-TransferStock / ใบโอนย้ายสินค้า (TSO)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | TransferstockFacade |
| โมดูล | MM |
| ตารางหลัก | `transferstocktransferstock` (UAT ~18 แถว) |
| รุ่นย่อย (businessdocumentextend) | TSO,Transferstock |
| ใช้ใน BP | GEN_GOLDX_002_TransferStock, GEN_MM_001_GR_Colleteral, GEN_MM_001_GR_NEW, GEN_MM_001_GR_loadtest, GEN_MM_006_TransferStock, GEN_MM_006_TransferStock_SKU |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `transferstocktransferstock` (UAT ~18 แถว)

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
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| gi_date | Date | date | NO |  |  | วันที่โอนออก / gi_date | textDate |  |  |
| gr_date | Date | date | NO |  |  | วันที่รับโอน / gr_date | textDate |  |  |
| gi_adjustDate | Date | date | NO |  |  | วันที่ปรับปรุงโอนออก / gi_adjustDate | textDate |  |  |
| gr_adjustDate | Date | date | NO |  |  | วันที่ปรับปรุงรับโอน / gr_adjustDate | textDate |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(20) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| branchCode | String | varchar(50) | NO |  | MUL | รหัสสาขาต้นทาง / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขาต้นทาง / branchName | labelTextL |  |  |
| branch_toID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| branch_toCode | String | varchar(50) | NO |  | MUL | สาขาปลายทาง / branch_to | text |  |  |
| branch_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(25) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| confirmbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| confirmbyCode | String | varchar(50) | NO |  |  | ผู้ยืนยัน / confirmby | text |  |  |
| confirmbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(50) | NO |  |  | รหัสสถานที่ส่งต้นทาง / deliveryplaceCode | labelTextL |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  | ชื่อสถานที่ส่งต้นทาง / deliveryplaceName | labelTextL |  |  |
| deliveryplace_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplace_toCode | String | varchar(50) | NO |  |  | รหัสสถานที่ส่งปลายทาง / deliveryplace_toCode | labelTextL |  |  |
| deliveryplace_toName | String | varchar(64) | NO |  |  | ชื่อสถานที่ส่งปลายทาง / deliveryplace_toName | labelTextL |  |  |
| storagelocation_fromID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocation_fromCode | String | varchar(50) | NO |  | MUL | สถานที่จัดเก็บต้นทาง / storagelocation_from | text |  |  |
| storagelocation_fromName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocation_toID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocation_toCode | String | varchar(50) | NO |  | MUL | สถานที่จัดเก็บปลายทาง / storagelocation_to | text |  |  |
| storagelocation_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทงานเอกสาร / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `STORAGELOCATIONID` decimal(10,0), `STORAGELOCATIONCODE` varchar(50), `STORAGELOCATIONNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · transferstock_flowrefdocno(flow_refdocno
) · transferstock_flowrefdoctype(flow_refdoctype
) · transferstock_flowrefdoctype_flow_refdocno(flow_refdoctype
,flow_refdocno
) · transferstock_index_branch_tocode(BRANCH_TOCODE
) · transferstock_index_branch_toid(BRANCH_TOID
) · transferstock_index_branchcode(BRANCHCODE
) · transferstock_index_branchid(BRANCHID
) · transferstock_index_createbyname(CREATEBYNAME
) · transferstock_index_movementtypeid(MOVEMENTTYPEID
) · transferstock_index_status(STATUS
) · transferstock_index_storagelocation_fromcode(storagelocation_fromcode
) · transferstock_index_storagelocation_fromid(STORAGELOCATION_FROMID
) · transferstock_index_storagelocation_tocode(storagelocation_tocode
) · transferstock_index_storagelocation_toid(STORAGELOCATION_TOID
) · transferstock_index_txdate(TXDATE
) · transferstock_index_txtype(TXTYPE
) · transferstock_movementtype(movementtypecode
) · UNIQUE transferstocktransferstock_UIL(TXNO
)

### MaterialItem — `transferstocktransferstockmaterialitem` (UAT ~14 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสั่งโอน / quantity | eba_labelNumber2pR |  |  |
| issue_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดโอนออก / issue_quantity | eba_labelNumber2pR |  |  |
| receive_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับโอน / receive_quantity | eba_labelNumber2pR |  |  |
| adj_issue_increase_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงโอนออกเพิ่ม / adj_issue_increase_quantity | eba_labelNumber2pR |  |  |
| adj_issue_decrease_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงโอนออกลด / adj_issue_decrease_quantity | eba_labelNumber2pR |  |  |
| adj_receive_increase_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงรับโอนเพิ่ม / adj_receive_increase_quantity | eba_labelNumber2pR |  |  |
| adj_receive_decrease_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงรับโอนลด / adj_receive_decrease_quantity | eba_labelNumber2pR |  |  |
| issue_quantity_gi | Double | decimal(21,5) | NO | 0.00000 |  | กระทบยอดโอนออก / issue_quantity_gi | eba_labelNumber2pR |  |  |
| receive_quantity_gr | Double | decimal(21,5) | NO | 0.00000 |  | กระทบยอดรับโอน / receive_quantity_gr | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสั่งโอน2 / quantity2 | eba_labelNumber2pR |  |  |
| issue_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดโอนออก2 / issue_quantity2 | eba_labelNumber2pR |  |  |
| receive_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับโอน2 / receive_quantity2 | eba_labelNumber2pR |  |  |
| adj_issue_increase_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงโอนออกเพิ่ม2 / adj_issue_increase_quantity2 | eba_labelNumber2pR |  |  |
| adj_issue_decrease_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงโอนออกลด2 / adj_issue_decrease_quantity2 | eba_labelNumber2pR |  |  |
| adj_receive_increase_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงรับโอนเพิ่ม2 / adj_receive_increase_quantity2 | eba_labelNumber2pR |  |  |
| adj_receive_decrease_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงรับโอนลด2 / adj_receive_decrease_quantity2 | eba_labelNumber2pR |  |  |
| issue_quantity_gi2 | Double | decimal(21,5) | NO | 0.00000 |  | กระทบยอดโอนออก2 / issue_quantity_gi2 | eba_labelNumber2pR |  |  |
| receive_quantity_gr2 | Double | decimal(21,5) | NO | 0.00000 |  | กระทบยอดรับโอน2 / receive_quantity_gr2 | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costing_model | String | varchar(64) | NO |  |  | วิธีการคิดต้นทุน / costing_model | labelText |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Standard cost per unit / st_cost_per_unit | eba_labelNumber5pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber5pR |  |  |
| wa_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Weighted Average cost per unit / wa_cost_per_unit | eba_labelNumber5pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber5pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber5pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber5pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| order_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | order_cost_per_unit / order_cost_per_unit | eba_labelNumber5pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| from_stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| from_stockstatusCode | String | varchar(50) | NO |  |  | จากสภาพสินค้า / from_stockstatus | labelText | Y |  |
| from_stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| to_stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| to_stockstatusCode | String | varchar(50) | NO |  |  | เป็นสภาพสินค้า / to_stockstatus | labelText | Y |  |
| to_stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| from_serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| from_serialnumberCode | String | varchar(50) | NO |  |  | จาก Serial Number / from_serialnumber | labelText |  |  |
| from_serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| to_serialnumberCode | String | varchar(50) | NO |  |  | เป็น Serial Number / to_serialnumber | labelText |  |  |
| to_serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| from_storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| from_storagelocationCode | String | varchar(50) | NO |  |  | จากสถานที่จัดเก็บ / from_storagelocation | labelText | Y |  |
| from_storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| to_storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| to_storagelocationCode | String | varchar(50) | NO |  |  | ไปยังสถานที่จัดเก็บ / to_storagelocation | labelText | Y |  |
| to_storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| from_batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| from_batchnumberCode | String | varchar(50) | NO |  |  | จาก Batch Number / from_batchnumber | labelText |  |  |
| from_batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| to_batchnumberCode | String | varchar(50) | NO |  |  | เป็น Batch Number / to_batchnumber | labelText |  |  |
| to_batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรองที่รับ / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(50) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(50) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(50) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(50) | NO |  |  | ประเภทการเคลื่อนไหว / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERSTOCKID` decimal(10,0), `ADJUST_ISSUE_QUANTITY` decimal(21,5), `ADJUST_RECEIVE_QUANTITY` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERSTOCKID
,DETAILORDERNO
) · UNIQUE TRANSFERSTOCK_UIL(TRANSFERSTOCKID
,DETAILORDERNO
) · transferstockmaterialitem_TRANSFERSTOCKID_idx(TRANSFERSTOCKID
) · transferstockmaterialitem_detailorderno_idx(DETAILORDERNO
) · transferstockmaterialitem_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · transferstockmaterialitem_flow_refdocno_idx(flow_refdocno
) · transferstockmaterialitem_flow_refdoctype_flow_refdocno_idx(flow_refdoctype
,flow_refdocno
) · transferstockmaterialitem_flow_refdoctype_idx(flow_refdoctype
) · transferstockmaterialitem_from_stockstatusid_idx(FROM_STOCKSTATUSID
) · transferstockmaterialitem_from_storagelocationid_idx(FROM_STORAGELOCATIONID
) · transferstockmaterialitem_materialcode_idx(MATERIALCODE
) · transferstockmaterialitem_materialid_idx(MATERIALID
) · transferstockmaterialitem_to_stockstatusid_idx(TO_STOCKSTATUSID
) · transferstockmaterialitem_to_storagelocationid_idx(TO_STORAGELOCATIONID
)

### AttachItem — `transferstocktransferstockattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERSTOCKID
,DETAILORDERNO
) · UNIQUE TRANSFERSTOCK_UIL(TRANSFERSTOCKID
,DETAILORDERNO
)

### SerialNumberItem — `transferstocktransferstockserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  | MUL | Serial Number / serialnumber | labelText |  |  |
| issue_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดโอนออก / issue_quantity | eba_labelNumber2pR |  |  |
| receive_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับโอน / receive_quantity | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| adj_issue_increase_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงโอนออกเพิ่ม / adj_issue_increase_quantity | eba_labelNumber2pR |  |  |
| adj_issue_decrease_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงโอนออกลด / adj_issue_decrease_quantity | eba_labelNumber2pR |  |  |
| adj_receive_increase_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงรับโอนเพิ่ม / adj_receive_increase_quantity | eba_labelNumber2pR |  |  |
| adj_receive_decrease_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงรับโอนลด / adj_receive_decrease_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 | MUL | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERSTOCKID` decimal(10,0), `RECEIVE_QUANTITY_GR` decimal(21,5), `ISSUE_QUANTITY_GI` decimal(21,5), `EXT_STR4` varchar(64), `EXT_STR3` varchar(64), `EXT_STR1` varchar(64), `EXT_STR2` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERSTOCKID
,DETAILORDERNO
) · TRANSFERSTOCK_COMPOUND(MATERIALCODE
,SERIALNUMBER
) · TRANSFERSTOCK_COMPOUND1(SERIALNUMBER
,MATERIALID
) · TRANSFERSTOCK_REFORDERKEY(REF_ORDERKEY
) · UNIQUE TRANSFERSTOCK_UIL(TRANSFERSTOCKID
,DETAILORDERNO
)

### SkuItem — `transferstocktransferstockskuitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสั่งโอน / quantity | eba_labelNumber2pR |  |  |
| receive_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับโอน / receive_quantity | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดสั่งโอน2 / quantity2 | eba_labelNumber2pR |  |  |
| receive_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับโอน2 / receive_quantity2 | eba_labelNumber2pR |  |  |
| receive_quantity_gr2 | Double | decimal(21,5) | NO | 0.00000 |  | กระทบยอดรับโอน2 / receive_quantity_gr2 | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| costing_model | String | varchar(64) | NO |  |  | วิธีการคิดต้นทุน / costing_model | labelText |  |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Standard cost per unit / st_cost_per_unit | eba_labelNumber5pR |  |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber5pR |  |  |
| wa_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Weighted Average cost per unit / wa_cost_per_unit | eba_labelNumber5pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber5pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber5pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber5pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน / cost_amount | eba_labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| order_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | order_cost_per_unit / order_cost_per_unit | eba_labelNumber5pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| to_batchnumberCode | String | varchar(64) | NO |  |  | เป็น Batch Number / to_batchnumber | labelText |  |  |
| to_batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| to_serialnumberCode | String | varchar(64) | NO |  |  | เป็น Serial Number / to_serialnumber | labelText |  |  |
| to_serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| to_storagelocationCode | String | varchar(64) | NO |  |  | ไปยังสถานที่จัดเก็บ / to_storagelocation | labelText | Y |  |
| to_storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| to_stockstatusCode | String | varchar(64) | NO |  |  | เป็นสภาพสินค้า / to_stockstatus | labelText | Y |  |
| to_stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรองที่รับ / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทการเคลื่อนไหว / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERSTOCKID` decimal(10,0)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function TransferstockMaterialItemTransferstockMaterialItemissue_quantity_gi2(){_setValue_From_Field('issue_quantity_gi2', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('cost_per_unit')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {TransferstockMaterialItemTransferstockMaterialItemissue_quantity_gi2(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.quantity'){TransferstockMaterialItemTransferstockMaterialItemissue_quantity_gi2();}if(field == 'DeleteItemFormMaterialItem.cost_per_unit'){TransferstockMaterialItemTransferstockMaterialItemissue_quantity_gi2();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {TransferstockMaterialItemTransferstockMaterialItemissue_quantity_gi2(); }catch(Exception){}}if(field == 'updateMaster.quantity'){TransferstockMaterialItemTransferstockMaterialItemissue_quantity_gi2();}if(field == 'updateMaster.cost_per_unit'){TransferstockMaterialItemTransferstockMaterialItemissue_quantity_gi2();} 
 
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
business-documents type=Transferstock
  standard
    states
    task-list
  business-document name=Transferstock type=Transferstock version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
  business-document name=TSO type=TSO version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.transferstock.transferstock.TransferstockModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_TRANSFERSTOCK
    init-value
      init-attribute-member
        attributes class-name=red.inf.transferstock.transferstock.TransferstockMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.transferstock.transferstock.TransferstockAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=TSR data-type=red.inf.transferstock.transferstock.TransferstockModel documenttype-from=Transferstockrequest item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_TRANSFERSTOCK
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.transferstock.transferstock.TransferstockMaterialItemModel
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
        attributes data-from=SerialNumberItem data-to=SerialNumberItem data-type=red.inf.transferstock.transferstock.TransferstockSerialNumberItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
          attribute data-from=serialnumber data-to=serialnumber data-type=java.lang.String isGroup=false
          attribute data-from=materialID data-to=materialID data-type=java.lang.Integer isGroup=false
          attribute data-from=materialCode data-to=materialCode data-type=java.lang.String isGroup=false
          attribute data-from=materialName data-to=materialName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.transferstock.transferstock.TransferstockModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.transferstock.transferstock.TransferstockMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=itemcategoryID
          attribute hiddentype=hide name=itemcategoryCode
          attribute hiddentype=hide name=itemcategoryName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
        attributes class-name=red.inf.transferstock.transferstock.TransferstockAttachItemModel name=AttachItem
        attributes class-name=red.inf.transferstock.transferstock.TransferstockSerialNumberItemModel name=SerialNumberItem
        attributes class-name=red.inf.transferstock.transferstock.TransferstockSkuItemModel name=SkuItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`FT_MM_006_updateTSO_01_GI`, `FT_MM_006_updateTSO_01_GR`, `F_17_07_Update_Handling_Quantity_TransferStock`, `F_17_10_Update_Transfer_Cost`, `F_17_11_Update_Transfer_Stocktype`, `F_19_14_CreateTSO_From_Outbound`, `F_19_15_UpdateTSO_AfterCreate`, `F_19_21_01_Update_TSO_AdjustIssue_From_AJ`, `F_19_21_01_Update_TSO_AdjustIssue_From_AJ_Undo`, `F_19_21_02_Update_TSO_AdjustReceive_From_AJ`, `F_19_21_02_Update_TSO_AdjustReceive_From_AJ_Undo`, `F_65_01_CreateTSO_From_TSR`, `GEN_MM_INITIAL_TRANSFERSTOCK`, `GEN_MM_LOAD_TSO`, `GOLDX_TRADE_P_006_CreateTSO_From_IB`, `GOLDX_TRADE_P_006_CreateTSO_From_OB`, `GOLDX_TRADE_P_006_CreateTSO_From_PV`, `GOLDX_TRADE_P_006_CreateTSO_From_RV`, `Reset_Issue_Receive_Qty_TSO`, `Update_After_Create_Tranferstock`, `Update_TSO_Cost_From_GR_GI`, `Update_TSO_ISSUE_RECEIVE_QTY`, `Update_TSO_Undo_GR_GI`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstock_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, REQUIRE_DATE

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.REQUIRE_DATE FROM  transferstocktransferstock A , employeeemployee D, branchbranch B, employeeemployee F, branchbranch C, employeeemployee E WHERE  A.REQUISITIONERID = D.ID AND  A.RECEIVEBYID = F.ID AND  A.TO_DCID = C.ID AND  A.FROM_DCID = B.ID AND  A.ISSUEBYID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstock_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, REQUIRE_DATE
- query: เหมือน `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstock_L.jrxml`

### `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstockmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.transferstockID  FROM  transferstocktransferstockmaterialitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND TRANSFERSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstockmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstockmaterialitem_L.jrxml`

### `WEB-INF/jsp/transferstock/report/transferstock/transferstock/transferstocktransferstock_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, REQUIRE_DATE
- query: เหมือน `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstock_L.jrxml`

### `WEB-INF/jsp/transferstock/report/transferstock/transferstock/transferstocktransferstock_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, REQUIRE_DATE
- query: เหมือน `WEB-INF/jsp/transferstock/form/transferstock/transferstock/transferstocktransferstock_L.jrxml`

### `WEB-INF/jsp/transferstock/report/transferstock/transferstock/transferstocktransferstockmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.TRANSFERSTOCKID  FROM  transferstocktransferstockmaterialitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND TRANSFERSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/transferstock/report/transferstock/transferstock/transferstocktransferstockmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/transferstock/report/transferstock/transferstock/transferstocktransferstockmaterialitem_L.jrxml`

