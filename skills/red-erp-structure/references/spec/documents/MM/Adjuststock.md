# Adjuststock — Adjuststock / ใบปรับปรุงจำนวนสินค้า (AJ)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | AdjuststockFacade |
| โมดูล | MM |
| ตารางหลัก | `adjuststockadjuststock` (UAT ~13 แถว) |
| รุ่นย่อย (businessdocumentextend) | AJ,Adjuststock |
| ใช้ใน BP | GEN_MM_003_AdjustStock, GEN_MM_003_AdjustStock_NEW |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `adjuststockadjuststock` (UAT ~13 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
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
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | labelTextL |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | labelTextL |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(20) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  | MUL | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | คู่ค้า / businesspartner | text | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| storagelocationCode | String | varchar(50) | NO |  | MUL | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  | MUL | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `INTERNALORDER` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · adjuststock_index_branchcode(branchcode
) · adjuststock_index_branchname(BRANCHNAME
) · adjuststock_index_createbyname(CREATEBYNAME
) · adjuststock_index_flow_refdocno(flow_refdocno
) · adjuststock_index_flow_refdoctype(flow_refdoctype
) · adjuststock_index_flow_refdoctype_flow_refdocno(flow_refdoctype
,flow_refdocno
) · adjuststock_index_movementtypecode(movementtypecode
) · adjuststock_index_movementtypeid(MOVEMENTTYPEID
) · adjuststock_index_status(STATUS
) · adjuststock_index_storagelocationcode(storagelocationcode
) · adjuststock_index_storagelocationid(STORAGELOCATIONID
) · adjuststock_index_storagelocationname(STORAGELOCATIONNAME
) · adjuststock_index_txdate(TXDATE
) · adjuststock_index_txtype(TXTYPE
) · UNIQUE adjuststockadjuststock_UIL(TXNO
)

### MaterialItem — `adjuststockadjuststockmaterialitem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| material_description | String | varchar(250) | NO |  |  | ระบุชื่อสินค้า / material_description | labelText |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุง / quantity | eba_labelNumber2pR |  |  |
| positive_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงเพิ่ม / positive_quantity | eba_labelNumber2pR |  |  |
| negative_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงลด / negative_quantity | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุง stock / handling_quantity | eba_labelNumber2pR |  |  |
| positive_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงเพิ่ม2 / positive_quantity2 | eba_labelNumber2pR |  |  |
| negative_quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงลด2 / negative_quantity2 | eba_labelNumber2pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุง2 / quantity2 | eba_labelNumber2pR |  |  |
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
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(50) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(50) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| stockstatusCode | String | varchar(50) | NO |  | MUL | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  | MUL | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(50) | NO |  |  | ประเภทการเคลื่อนไหว / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADJUSTSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADJUSTSTOCK_UIL(ADJUSTSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADJUSTSTOCKID
,DETAILORDERNO
) · adjuststockmaterialitem_flow_refdocno_idx(flow_refdocno
) · adjuststockmaterialitem_flow_refdoctype_flow_refdocno_idx(flow_refdoctype
,flow_refdocno
) · adjuststockmaterialitem_flow_refdoctype_idx(flow_refdoctype
) · adjuststockmaterialitem_materialcode_idx(MATERIALCODE
) · adjuststockmaterialitem_materialid_idx(MATERIALID
) · adjuststockmaterialitem_stockstatuscode_idx(stockstatuscode
) · adjuststockmaterialitem_stockstatusid_idx(STOCKSTATUSID
) · adjuststockmaterialitem_storagelocationcode_idx(storagelocationcode
) · adjuststockmaterialitem_storagelocationid_idx(STORAGELOCATIONID
)

### AttachItem — `adjuststockadjuststockattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADJUSTSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADJUSTSTOCK_UIL(ADJUSTSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADJUSTSTOCKID
,DETAILORDERNO
)

### SerialNumberAddItem — `adjuststockadjuststockserialnumberadditem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  |  | SerialNumber / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | select |  | opt: status_SerialNumber |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADJUSTSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADJUSTSTOCK_UIL(ADJUSTSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADJUSTSTOCKID
,DETAILORDERNO
)

### SerialNumberDeleteItem — `adjuststockadjuststockserialnumberdeleteitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| serialnumber | String | varchar(64) | NO |  |  | SerialNumber / serialnumber | labelText |  |  |
| status_SerialNumber | String | varchar(64) | NO |  |  | สถานะSerialNumber / status_SerialNumber | select |  | opt: status_SerialNumber |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| ref_orderkey | Integer | decimal(10,0) | NO | 0 |  | คีย์อ้างอิง / ref_orderkey | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADJUSTSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADJUSTSTOCK_UIL(ADJUSTSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADJUSTSTOCKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function AdjuststockMaterialItemAdjuststockMaterialItemquantity(){_setValue_From_Field('quantity', _get_Round_Number((_getValue_From_Field('positive_quantity')*1.0)-(_getValue_From_Field('negative_quantity')*1.0)));}

/*calculate*/function AdjuststockMaterialItemAdjuststockMaterialItemquantity2(){_setValue_From_Field('quantity2', _get_Round_Number((_getValue_From_Field('positive_quantity2')*1.0)-(_getValue_From_Field('negative_quantity2')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {AdjuststockMaterialItemAdjuststockMaterialItemquantity2(); }catch(Exception){}try {AdjuststockMaterialItemAdjuststockMaterialItemquantity(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.negative_quantity'){AdjuststockMaterialItemAdjuststockMaterialItemquantity();}if(field == 'DeleteItemFormMaterialItem.negative_quantity2'){AdjuststockMaterialItemAdjuststockMaterialItemquantity2();}if(field == 'DeleteItemFormMaterialItem.positive_quantity2'){AdjuststockMaterialItemAdjuststockMaterialItemquantity2();}if(field == 'DeleteItemFormMaterialItem.positive_quantity'){AdjuststockMaterialItemAdjuststockMaterialItemquantity();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {AdjuststockMaterialItemAdjuststockMaterialItemquantity2(); }catch(Exception){}try {AdjuststockMaterialItemAdjuststockMaterialItemquantity(); }catch(Exception){}}if(field == 'updateMaster.positive_quantity'){AdjuststockMaterialItemAdjuststockMaterialItemquantity();}if(field == 'updateMaster.positive_quantity2'){AdjuststockMaterialItemAdjuststockMaterialItemquantity2();}if(field == 'updateMaster.negative_quantity2'){AdjuststockMaterialItemAdjuststockMaterialItemquantity2();}if(field == 'updateMaster.negative_quantity'){AdjuststockMaterialItemAdjuststockMaterialItemquantity();} 
 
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
business-documents type=Adjuststock
  standard
    states
    task-list
  business-document name=Adjuststock type=Adjuststock version=1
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=stockstatusName process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockAttachItemModel name=AttachItem
  business-document name=AJ type=AJ version=1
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
    states
    hidden
      attribute-member data-type=red.inf.adjuststock.adjuststock.AdjuststockModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=itemcategoryID
          attribute hiddentype=hide name=itemcategoryCode
          attribute hiddentype=hide name=itemcategoryName
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=stockstatusName process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockAttachItemModel name=AttachItem
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockSerialNumberAddItemModel name=SerialNumberAddItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_036
        attributes class-name=red.inf.adjuststock.adjuststock.AdjuststockSerialNumberDeleteItemModel name=SerialNumberDeleteItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_037
    init-attribute
      init-attribute-member data-type=red.inf.adjuststock.adjuststock.AdjuststockModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_ADJUSTSTOCK
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_17_07_Update_Handling_Quantity_AdjustStock`, `F_19_01_Update_AdjustStock_Tag_Price`, `GEN_MM_INITIAL_ADJUSTSTOCK`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststock_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  adjuststockadjuststock A , employeeemployee C, businesspartnerbusinesspartner B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.REQUISITIONERID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststock_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststock_L.jrxml`

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.adjuststockID  FROM  adjuststockadjuststockchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND ADJUSTSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockchangestateitem_L.jrxml`

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockexpenseitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.adjuststockID  FROM  adjuststockadjuststockexpenseitem A , businesspartnerbusinesspartner B, materialmaterial C, currencycurrency E, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.SERVICEID = C.ID AND  A.DEALERID = B.ID AND  A.CURRENCYID = E.ID AND ADJUSTSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockexpenseitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockexpenseitem_L.jrxml`

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.adjuststockID  FROM  adjuststockadjuststockmaterialitem A , warehousewarehouse I, batchprofilebatchprofile L, materialmaterial B, currencycurrency N, valuationclassvaluationclass J, unitofmeasureunitofmeasure D, valuationareavaluationarea K, materialtypematerialtype H, movementtypemovementtype C, stocktypestocktype G, serialprofileserialprofile M, unitofmeasureunitofmeasure F, unitofmeasureunitofmeasure E WHERE  A.ORDER_UNITID = D.ID AND  A.VALUATIONAREAID = K.ID AND  A.MATERIALTYPEID = H.ID AND  A.MOVEMENTTYPEID = C.ID AND  A.MATERIALID = B.ID AND  A.BATCHPROFILEID = L.ID AND  A.STOCKTYPEID = G.ID AND  A.WAREHOUSEID = I.ID AND  A.SERIALPROFILEID = M.ID AND  A.HANDLING_UNITID = F.ID AND  A.VALUATIONCLASSID = J.ID AND  A.CURRENCYID = N.ID AND  A.WEIGHT_UNITID = E.ID AND ADJUSTSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockmaterialitem_L.jrxml`

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.adjuststockID  FROM  adjuststockadjuststockprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND ADJUSTSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststockprintitem_L.jrxml`

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststock_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststock_L.jrxml`

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststock_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/adjuststock/form/adjuststock/adjuststock/adjuststockadjuststock_L.jrxml`

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ADJUSTSTOCKID  FROM  adjuststockadjuststockchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND ADJUSTSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockchangestateitem_L.jrxml`

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockexpenseitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ADJUSTSTOCKID  FROM  adjuststockadjuststockexpenseitem A , businesspartnerbusinesspartner B, materialmaterial C, currencycurrency E, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.SERVICEID = C.ID AND  A.DEALERID = B.ID AND  A.CURRENCYID = E.ID AND ADJUSTSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockexpenseitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockexpenseitem_L.jrxml`

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ADJUSTSTOCKID  FROM  adjuststockadjuststockprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND ADJUSTSTOCKID=$P{masterid}
```

### `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/adjuststock/report/adjuststock/adjuststock/adjuststockadjuststockprintitem_L.jrxml`

