# Transferstockrequest — MM-TransferRequest / ใบขอโอนย้ายสินค้า (TSR)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | TransferstockrequestFacade |
| โมดูล | MM |
| ตารางหลัก | `transferstockrequesttransferstockrequest` (UAT ~12 แถว) |
| รุ่นย่อย (businessdocumentextend) | TSR,TSR2,Transferstockrequest |
| ใช้ใน BP | GEN_MM_005_TransferStockRequest, GEN_MM_013_MovingRequest |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `transferstockrequesttransferstockrequest` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | NO | 0000-00-00 | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | NO | 0000-00-00 |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | NO | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | NO | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| user_define_status | String | varchar(250) | NO |  |  | สถานะส่งอนุมัติ / user_define_status | text | Y |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | labelTextL |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | labelTextL |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | labelTextL |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO | 0000-00-00 |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(20) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| doc_control_no | String | varchar(250) | NO |  |  | หมายเลขคุมเอกสาร / doc_control_no | text |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(50) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL | Y |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | รหัสนิติบุคคล / businessentityCode | labelTextL |  |  |
| businessentityName | String | varchar(250) | NO |  |  | ชื่อนิติบุคคล / businessentityName | labelTextL |  |  |
| acc_formularID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| acc_formularCode | String | varchar(250) | NO |  |  | คู่บัญชี / acc_formular | text | Y |  |
| acc_formularName | String | varchar(250) | NO |  |  |  |  | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  | MUL | รหัสสาขาต้นทาง / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขาต้นทาง / branchName | labelTextL | Y |  |
| branch_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branch_toCode | String | varchar(64) | NO |  |  | รหัสสาขาปลายทาง / branch_toCode | labelTextL | Y |  |
| branch_toName | String | varchar(64) | NO |  |  | ชื่อสาขาปลายทาง / branch_toName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  | MUL | ประเภทรายการ / movementtype | text | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| deliveryplaceCode | String | varchar(50) | NO |  |  | สถานที่ส่งต้นทาง / deliveryplace | text | Y |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  | Y |  |
| deliveryplace_toID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplace_toCode | String | varchar(50) | NO |  |  | สถานที่ส่งปลายทาง / deliveryplace_to | text |  |  |
| deliveryplace_toName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocation_fromID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocation_fromCode | String | varchar(50) | NO |  | MUL | รหัสสถานที่จัดเก็บต้นทาง / storagelocation_fromCode | labelTextL |  |  |
| storagelocation_fromName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บต้นทาง / storagelocation_fromName | labelTextL |  |  |
| storagelocation_toID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocation_toCode | String | varchar(50) | NO |  | MUL | รหัสสถานที่จัดเก็บปลายทาง / storagelocation_toCode | labelTextL | Y |  |
| storagelocation_toName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บปลายทาง / storagelocation_toName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `STORAGELOCATIONID` decimal(10,0), `STORAGELOCATIONCODE` varchar(50), `STORAGELOCATIONNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · transferstockrequest_index_branchcode(branchcode
) · transferstockrequest_index_branchid(BRANCHID
) · transferstockrequest_index_createbyname(CREATEBYNAME
) · transferstockrequest_index_flow_refdocno(flow_refdocno
) · transferstockrequest_index_flow_refdoctype(flow_refdoctype
) · transferstockrequest_index_flow_refdoctype_flow_refdocno(flow_refdoctype
,flow_refdocno
) · transferstockrequest_index_movementtypecode(movementtypecode
) · transferstockrequest_index_movementtypeid(MOVEMENTTYPEID
) · transferstockrequest_index_status(STATUS
) · transferstockrequest_index_storagelocation_fromcode(storagelocation_fromcode
) · transferstockrequest_index_storagelocation_fromid(STORAGELOCATION_FROMID
) · transferstockrequest_index_storagelocation_tocode(storagelocation_tocode
) · transferstockrequest_index_storagelocation_toid(STORAGELOCATION_TOID
) · transferstockrequest_index_txdate(TXDATE
) · transferstockrequest_index_txtype(TXTYPE
) · UNIQUE transferstockrequesttransferstockrequest_UIL(TXNO
)

### MaterialItem — `transferstockrequesttransferstockrequestmaterialitem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขอโอนย้าย / quantity | eba_labelNumber2pR | Y |  |
| transfered_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดที่โอนย้ายแล้ว / transfered_quantity | eba_labelNumber2pR |  |  |
| quantity_receive | Double | decimal(21,5) | NO | 0.00000 |  | รับจริง / quantity_receive | eba_labelNumber2pR |  |  |
| quantity_issue | Double | decimal(21,5) | NO | 0.00000 |  | ออกจริง / quantity_issue | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount | labelText |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขอโอนย้ายหน่วยรอง / quantity2 | eba_labelNumber2pR |  |  |
| transfered_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดที่โอนย้ายแล้วหน่วยรอง / transfered_quantity2 | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุง stock เพิ่ม / handling_quantity | eba_labelNumber2pR |  |  |
| transfer_handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock โอน / transfer_handling_quantity | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(50) | NO |  |  | หน่วยนับที่โอนย้าย / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| from_batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| from_batchnumberCode | String | varchar(50) | NO |  |  | จาก Batch Number / from_batchnumber | labelText |  |  |
| from_batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| to_batchnumberCode | String | varchar(50) | NO |  |  | เป็น Batch Number / to_batchnumber | labelText |  |  |
| to_batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| from_serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| from_serialnumberCode | String | varchar(50) | NO |  |  | จาก Serial Number / from_serialnumber | labelText |  |  |
| from_serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| to_serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| to_serialnumberCode | String | varchar(64) | NO |  |  | เป็น Serial Number / to_serialnumber | labelText | Y |  |
| to_serialnumberName | String | varchar(64) | NO |  |  |  |  | Y |  |
| from_stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| from_stockstatusCode | String | varchar(50) | NO |  |  | จากสภาพสินค้า / from_stockstatus | labelText | Y |  |
| from_stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| to_stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| to_stockstatusCode | String | varchar(50) | NO |  |  | เป็นสภาพสินค้า / to_stockstatus | labelText | Y |  |
| to_stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| from_storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| from_storagelocationCode | String | varchar(50) | NO |  |  | จากสถานที่จัดเก็บ / from_storagelocation | labelText | Y |  |
| from_storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| to_storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| to_storagelocationCode | String | varchar(50) | NO |  |  | ไปยังสถานที่จัดเก็บ / to_storagelocation | labelText | Y |  |
| to_storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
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
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(50) | NO |  |  | ประเภทการเคลื่อนไหว / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERSTOCKREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERSTOCKREQUESTID
,DETAILORDERNO
) · UNIQUE TRANSFERSTOCKREQUEST_UIL(TRANSFERSTOCKREQUESTID
,DETAILORDERNO
) · transferstockrequestmaterialitem_TRANSFERSTOCKREQUESTID_idx(TRANSFERSTOCKREQUESTID
) · transferstockrequestmaterialitem_detailorderno_idx(DETAILORDERNO
) · transferstockrequestmaterialitem_flow_refdocno_idx(flow_refdocno
) · transferstockrequestmaterialitem_flow_refdoctype_idx(flow_refdoctype
) · transferstockrequestmaterialitem_from_flow_refdoctype_docno_idx(flow_refdoctype
,flow_refdocno
) · transferstockrequestmaterialitem_from_stockstatusid_idx(FROM_STOCKSTATUSID
) · transferstockrequestmaterialitem_from_storagelocationid_idx(FROM_STORAGELOCATIONID
) · transferstockrequestmaterialitem_materialcode_idx(MATERIALCODE
) · transferstockrequestmaterialitem_materialid_idx(MATERIALID
) · transferstockrequestmaterialitem_to_stockstatusid_idx(TO_STOCKSTATUSID
) · transferstockrequestmaterialitem_to_storagelocationid_idx(TO_STORAGELOCATIONID
)

### AttachItem — `transferstockrequesttransferstockrequestattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERSTOCKREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERSTOCKREQUESTID
,DETAILORDERNO
) · UNIQUE TRANSFERSTOCKREQUEST_UIL(TRANSFERSTOCKREQUESTID
,DETAILORDERNO
)

### SerialNumberItem — `transferstockrequesttransferstockrequestserialnumberitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  |  | Serial Number / serialnumber | labelText | Y |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weightunit | labelText |  |  |
| weightunitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERSTOCKREQUESTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERSTOCKREQUESTID
,DETAILORDERNO
) · TRANSFERSTOCKREQUEST_COMPOUND(MATERIALCODE
,SERIALNUMBER
) · TRANSFERSTOCKREQUEST_COMPOUND2(MATERIALID
,SERIALNUMBER
) · UNIQUE TRANSFERSTOCKREQUEST_UIL(TRANSFERSTOCKREQUESTID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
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
business-documents type=Transferstockrequest
  standard
    states
    task-list
  business-document name=Transferstockrequest type=Transferstockrequest version=1
    validation enable=true end-date=unbound start-date=24/08/2015 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestModel
        attribute hiddentype=hide name=remark
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_value
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestAttachItemModel name=AttachItem
  business-document name=TSR type=TSR version=1
    validation enable=true end-date=unbound start-date=24/08/2015 suspend=false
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
      init-attribute-member data-type=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_TRANSFERSTOCKREQUEST
    init-value
      init-attribute-member
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=remark
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=itemcategoryID
          attribute hiddentype=hide name=itemcategoryCode
          attribute hiddentype=hide name=itemcategoryName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestAttachItemModel name=AttachItem
  business-document name=TSR2 type=TSR2 version=1
    validation enable=true end-date=unbound start-date=24/08/2015 suspend=false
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
      init-attribute-member data-type=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_TRANSFERSTOCKREQUEST
    init-value
      init-attribute-member
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=user_define_status
        attribute hiddentype=hide name=doc_control_no
        attribute hiddentype=hide name=acc_formularID
        attribute hiddentype=hide name=acc_formularCode
        attribute hiddentype=hide name=acc_formularName
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=discount_value
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=itemcategoryID
          attribute hiddentype=hide name=itemcategoryCode
          attribute hiddentype=hide name=itemcategoryName
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestAttachItemModel name=AttachItem
        attributes class-name=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestSerialNumberItemModel name=SerialNumberItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_06_01_TSR_Update_Issue_unit`, `F_06_02TSR_Update_Receive_unit`, `F_Undo_06_01_TSR_Update_Issue_unit`, `F_Undo_06_02TSR_Update_Receive_unit`, `GEN_MM_INITIAL_TRANSFERSTOCKREQUEST`, `GEN_MM_TSR_AfterCreate`, `GEN_MM_TSR_AfterCreate_01_Price_per_unit`, `GEN_MM_TSR_AfterCreate_02_discountvalue`, `Update_TSR_By_TSO_transfered_quantity`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

